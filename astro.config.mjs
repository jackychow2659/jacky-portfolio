import { defineConfig } from 'astro/config';
import zhFonts from './scripts/zh-fonts.mjs';
import preloadModules from './scripts/preload-modules.mjs';
import cmsImages from './scripts/cms-images.mjs';

// Vercel sets this at build time; it gives absolute URLs for link previews.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: host ? `https://${host}` : 'http://localhost:4321',
  trailingSlash: 'never',
  integrations: [cmsImages(), zhFonts(), preloadModules()],
  build: { format: 'file' },
  // Fetch a page as soon as a link to it is hovered or focused (or comes into view on touch
  // screens), so a click changes page, and its transition starts, without waiting on the network
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Keep every script in its own file so the Content-Security-Policy can allow
  // scripts from this site only, with no inline code.
  vite: { build: { assetsInlineLimit: 0 } },
});
