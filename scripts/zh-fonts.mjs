// Chinese fonts, cut down to what each page uses (22 Dec). Noto Sans SC came as about a hundred
// slices per weight: 880KB on the Chinese home page, 1.5MB on a case study, plus a 300KB stylesheet.
// After every build this reads each /zh page, keeps only its own characters (and those the scripts
// can add, like the Copy button's "已复制"), and writes one small file per weight for it. Nothing to
// update by hand when the Chinese copy changes. `astro dev` just uses the system's Chinese font.
import { readFile, writeFile, readdir, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import subsetFont from 'subset-font';

const require = createRequire(import.meta.url);
const WEIGHTS = [400, 600, 700];
const CJK = /[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/g;   // the Latin and shared punctuation stay in Nunito
const MARK = '<!--zh-fonts-->';
const source = (w) => require.resolve(`@fontsource/noto-sans-sc/files/noto-sans-sc-chinese-simplified-${w}-normal.woff2`);
const chars = (s) => new Set(s.match(CJK) ?? []);

export default function zhFonts() {
  return {
    name: 'zh-fonts',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const assets = path.join(root, '_astro');
        await mkdir(assets, { recursive: true });
        const scripts = new Set();
        for (const f of await readdir(assets)) if (f.endsWith('.js')) for (const c of chars(await readFile(path.join(assets, f), 'utf8'))) scripts.add(c);
        const pages = ['zh.html', ...(await readdir(path.join(root, 'zh'))).filter((f) => f.endsWith('.html')).map((f) => `zh/${f}`)];
        const fonts = Object.fromEntries(await Promise.all(WEIGHTS.map(async (w) => [w, await readFile(source(w))])));
        let total = 0;
        for (const page of pages) {
          const file = path.join(root, page);
          const html = await readFile(file, 'utf8');
          if (!html.includes(MARK)) throw new Error(`zh-fonts: ${page} has no ${MARK} (ZhFonts.astro)`);
          const text = [...new Set([...chars(html), ...scripts])].sort().join('');
          const faces = [];
          for (const w of WEIGHTS) {
            const data = await subsetFont(fonts[w], text, { targetFormat: 'woff2' });
            const name = `zh-${w}.${createHash('sha256').update(data).digest('hex').slice(0, 10)}.woff2`;
            await writeFile(path.join(assets, name), data);
            total += data.length;
            faces.push(`@font-face{font-family:'Noto Sans SC';font-weight:${w};font-display:swap;src:url(/_astro/${name}) format('woff2')}`);
          }
          await writeFile(file, html.replace(MARK, `<style>${faces.join('')}</style>`));
        }
        logger.info(`${pages.length} pages, ${Math.round(total / 1024 / pages.length)}KB of Chinese font each on average`);
      },
    },
  };
}
