export async function register() {
  // Keep the `=== 'nodejs'` block form: Next strips it from the edge bundle.
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { validateEnv } = await import('./config/env');
    validateEnv();

    // Optional: pull secrets from Google Secret Manager when GCP_PROJECT_ID is set.
    // A failure here must not stop the app from serving pages.
    if (process.env.GCP_PROJECT_ID) {
      try {
        const { loadAllSecrets } = await import('./lib/secrets');
        await loadAllSecrets();
      } catch (error) {
        console.error('[secrets] Could not load secrets, continuing with env vars:', error);
      }
    }
  }
}
