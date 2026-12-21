import { client } from '@/db';
import { ensureSchema } from '@/db/ensure-schema';

export const dynamic = 'force-dynamic';

// Creates any missing council tables and reports which tables exist.
// Non-destructive: it never drops or edits rows, so it is safe to call any time.
export async function GET() {
  try {
    await ensureSchema(client);
    const result = await client.execute(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name"
    );
    return Response.json({
      success: true,
      tables: result.rows.map((row) => row.name),
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return Response.json(
      { success: false, error: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
