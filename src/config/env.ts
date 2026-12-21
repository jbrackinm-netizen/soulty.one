// Environment checks.
//
// IMPORTANT: this must never throw at boot. It runs from instrumentation.ts,
// and a throw there takes down every server-rendered page and API route
// (that is what caused the production 500s in December 2026). Features that
// need a key check for it themselves and return a clear 503 instead.

const featureVars = {
  ai: ['ANTHROPIC_API_KEY'],
  billing: ['STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET'],
  database: ['TURSO_DATABASE_URL'],
  access: ['COUNCIL_PASSWORD'],
} as const;

export function validateEnv(): Record<string, string[]> {
  const missing: Record<string, string[]> = {};
  for (const [feature, keys] of Object.entries(featureVars)) {
    const absent = keys.filter((key) => !process.env[key]);
    if (absent.length > 0) missing[feature] = absent;
  }

  if (Object.keys(missing).length > 0) {
    const summary = Object.entries(missing)
      .map(([feature, keys]) => `${feature}: ${keys.join(', ')}`)
      .join(' | ');
    console.warn(`[env] Running with features disabled -> ${summary}`);
  }

  return missing;
}

export function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export function getOptionalEnv(key: string): string | undefined {
  return process.env[key];
}
