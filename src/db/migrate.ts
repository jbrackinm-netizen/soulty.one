/**
 * Creates all council tables (safe to re-run; never drops data).
 * The app also runs this automatically on boot (src/instrumentation.ts).
 * Usage: npx tsx src/db/migrate.ts
 * Local dev uses file:soulty.db; for the cloud DB set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN.
 */
import { createClient } from '@libsql/client';
import { ensureSchema } from './ensure-schema';

const client = createClient({
  url: process.env.TURSO_DATABASE_URL ?? 'file:soulty.db',
  authToken: process.env.TURSO_AUTH_TOKEN,
});

await ensureSchema(client);
console.log('Database tables ready');
client.close();
