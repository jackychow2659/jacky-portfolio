// The scripts' shared parts (spring, journey, loops) are only found once the script that needs them
// has arrived, a second trip to the server. On a slow phone the page waits for them before it shows
// anything. After every build this lists them in the page's head, so they come down with the rest (28 Dec).
// Home, My Projects and About only: on a case study they'd compete with its main picture, which came 0.5s later.
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const IMPORTS = /(?:from|import)\s*["']\.\/([\w.-]+\.js)["']/g;   // import() is left out: that's loaded later on purpose

export default function preloadModules() {
  return {
    name: 'preload-modules',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const assets = path.join(root, '_astro');
        const needs = {};
        for (const f of await readdir(assets)) if (f.endsWith('.js')) needs[f] = [...(await readFile(path.join(assets, f), 'utf8')).matchAll(IMPORTS)].map((m) => m[1]);
        const pages = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
        let total = 0;
        for (const page of pages) {
          const file = path.join(root, page);
          const html = await readFile(file, 'utf8');
          if (html.includes('cs__section')) continue;
          const own = [...html.matchAll(/<script type="module" src="\/_astro\/([^"]+)"/g)].map((m) => m[1]);
          const found = new Set();
          const walk = (f) => (needs[f] ?? []).forEach((n) => { if (!found.has(n)) { found.add(n); walk(n); } });
          own.forEach(walk);
          own.forEach((f) => found.delete(f));
          total += found.size;
          if (found.size) await writeFile(file, html.replace('</head>', `${[...found].map((f) => `<link rel="modulepreload" href="/_astro/${f}">`).join('')}</head>`));
        }
        logger.info(`${total} shared scripts listed up front`);
      },
    },
  };
}
