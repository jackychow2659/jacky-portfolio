import { defineConfig } from 'astro/config';

// Vercel sets this at build time; it gives absolute URLs for link previews.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: host ? `https://${host}` : 'http://localhost:4321',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Keep every script in its own file so the Content-Security-Policy can allow
  // scripts from this site only, with no inline code.
  vite: { build: { assetsInlineLimit: 0 } },
});
