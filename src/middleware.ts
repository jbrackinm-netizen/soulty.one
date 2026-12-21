import { NextRequest, NextResponse } from 'next/server';

// Lean access gate for the whole council.
// - Turned on by setting COUNCIL_PASSWORD in Vercel (any username works).
// - iPhone Safari shows its native sign-in prompt and remembers it.
// - Stripe's webhook stays open because Stripe signs its own requests.

const PUBLIC_PATHS = ['/api/stripe/webhook', '/editor'];

function unauthorized() {
  return new NextResponse('Sign in required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="SoulT Council", charset="UTF-8"' },
  });
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function middleware(req: NextRequest) {
  const password = process.env.COUNCIL_PASSWORD;
  if (!password) return NextResponse.next();

  const { pathname } = req.nextUrl;
  if (PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return NextResponse.next();
  }

  const header = req.headers.get('authorization') ?? '';
  if (!header.startsWith('Basic ')) return unauthorized();

  let decoded = '';
  try {
    decoded = atob(header.slice(6));
  } catch {
    return unauthorized();
  }
  const supplied = decoded.slice(decoded.indexOf(':') + 1);
  return safeEqual(supplied, password) ? NextResponse.next() : unauthorized();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|robots.txt).*)'],
};
