import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-06-20' });
}

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_KEY!
  );
}

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get('stripe-signature');
  if (!sig) {
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 });
  }

  const stripe = getStripe();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  const supabase = getSupabase();

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      const { error } = await supabase.from('subscriptions').upsert(
        {
          customer_email: session.customer_email ?? session.customer_details?.email ?? null,
          stripe_customer_id: typeof session.customer === 'string' ? session.customer : null,
          stripe_subscription_id: typeof session.subscription === 'string' ? session.subscription : null,
          plan_key: session.metadata?.planKey ?? null,
          status: 'active',
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'stripe_subscription_id' }
      );
      if (error) {
        // Non-2xx makes Stripe retry the event instead of silently losing the payment.
        console.error('[stripe webhook] subscriptions upsert failed', error);
        return NextResponse.json({ error: 'Database write failed' }, { status: 500 });
      }
      break;
    }
    case 'customer.subscription.deleted': {
      const sub = event.data.object as Stripe.Subscription;
      const { error } = await supabase
        .from('subscriptions')
        .update({ status: 'canceled', updated_at: new Date().toISOString() })
        .eq('stripe_subscription_id', sub.id);
      if (error) {
        console.error('[stripe webhook] subscription cancel update failed', error);
        return NextResponse.json({ error: 'Database write failed' }, { status: 500 });
      }
      break;
    }
  }

  return NextResponse.json({ received: true });
}
