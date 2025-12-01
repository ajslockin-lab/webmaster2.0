/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GEMINI_API_KEY: string; // your env variable
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
/*
 * NOTE: your API key belongs in a local `.env` file or a secret store.
 * Do NOT check API keys into source control.
 *
 * Example `.env` (not committed):
 * VITE_GEMINI_API_KEY=YOUR_KEY_HERE
 */