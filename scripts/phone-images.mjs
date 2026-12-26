// Phone-size copies of the larger pictures (22 Dec): `node scripts/phone-images.mjs` after adding or
// replacing images. Each picture wider than 1200px gets a 1080px copy next to it (name-m.webp), which is
// every pixel an iPhone can show at the page's width, but only where that saves a quarter or more.
// The list goes in src/data/phone-images.json; src/data/img.ts turns it into srcset.
import { readdir, readFile, writeFile, stat, unlink } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
const ROOT = 'public', list = {};
const W = (width) => (width > 2000 ? 1280 : 1080);   // originals over 2000px: 1280 also covers a sharp laptop, so the full size is only fetched for the large view (same rule in src/data/img.ts)
const skip = /_cms\/|shared-band|-hero\.webp|\/proto\/|-m\.webp$/;   // header and band art is cropped, not shown whole
async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { await walk(p); continue; }
    if (!p.endsWith('.webp') || skip.test(p)) continue;
    const buf = await readFile(p), { width } = await sharp(buf).metadata(), out = p.replace(/\.webp$/, '-m.webp');
    const small = width > 1200 ? await sharp(buf).resize({ width: W(width) }).webp({ quality: 82, effort: 6, smartSubsample: true }).toBuffer() : null;
    if (small && small.length < buf.length * 0.75) { await writeFile(out, small); list[p.slice(ROOT.length).replaceAll(path.sep, '/')] = width; }
    else await stat(out).then(() => unlink(out), () => {});
  }
}
await walk(path.join(ROOT, 'images'));
// Case study headers: phones show them faint and blurred behind the text, so half the width is plenty
for (const e of await readdir(path.join(ROOT, 'images'), { recursive: true })) {
  if (e.endsWith('-hero.webp')) await sharp(path.join(ROOT, 'images', e)).resize({ width: 1658 }).webp({ quality: 80, effort: 6, smartSubsample: true }).toFile(path.join(ROOT, 'images', e.replace('.webp', '-m.webp')));
}
await writeFile('src/data/phone-images.json', JSON.stringify(Object.fromEntries(Object.entries(list).sort()), null, 2) + '\n');
let a = 0, b = 0;
for (const s of Object.keys(list)) { a += (await stat(ROOT + s)).size; b += (await stat(ROOT + s.replace('.webp', '-m.webp'))).size; }
console.log(`${Object.keys(list).length} pictures: ${Math.round(a / 1024)}KB full size, ${Math.round(b / 1024)}KB for phones`);
