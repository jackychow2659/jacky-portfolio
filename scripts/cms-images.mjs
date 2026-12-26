// Pictures for the projects edited in the CMS (23 Dec). Runs by itself before every build and dev
// start. A web-ready WebP is used as it is; anything else (a PNG or JPG straight from Figma or a
// phone, or a very large file) gets a web-size WebP and a phone copy in public/images/_cms, which
// isn't committed. Every picture's size is measured, so More Projects rows lay themselves out.
// The build stops, and the live site stays as it was, if a picture is missing.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import sharp from 'sharp';

const OUT = 'public/images/_cms';
const MORE = 2400;   // More Projects: widest the large view shows a picture on a sharp laptop screen (1600 looked soft)
const exists = (p) => access(p).then(() => true, () => false);

export async function cmsImages() {
  const read = async (f) => JSON.parse(await readFile(`src/data/cms/${f}.json`, 'utf8'));
  const [featured, more] = [await read('featured-projects'), await read('more-projects')];
  const list = new Map();   // path: [widest it is shown at, whose it is]
  for (const p of more) for (const i of p.images ?? []) list.set(i.image, [MORE, p.title]);
  for (const p of featured) for (const k of ['cardImage', 'phoneImage', 'bandImage']) list.set(p[k], [3468, p.title]);
  // The wide band pictures also get a half-width phone copy, and each slideshow thumbnail a small one
  const bands = new Set(featured.map((p) => p.bandImage));
  const thumbs = new Set(more.map((p) => (p.images?.[(p.thumb || 1) - 1] ?? p.images?.[0])?.image));
  const done = {};
  await mkdir(OUT, { recursive: true });
  for (const [src, [max, owner]] of list) {
    const file = src && path.join('public', decodeURIComponent(src));
    if (!src || !(await exists(file))) throw new Error(`CMS: "${owner}" has a picture that isn't there: ${src || '(empty)'}`);
    const buf = await readFile(file);
    const meta = await sharp(buf).metadata();
    const turned = (meta.orientation ?? 1) >= 5;   // phone photos stored sideways
    const [w, h] = turned ? [meta.height, meta.width] : [meta.width, meta.height];
    const ready = meta.format === 'webp' && w <= Math.max(max, 2000) && (max > MORE || w <= 1200 || (await exists(file.replace(/\.webp$/, '-m.webp'))));
    const name = `${path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'image'}-${createHash('sha1').update(buf).digest('hex').slice(0, 8)}`;
    const size = async (width, tail) => {
      const to = `${OUT}/${name}${tail}.webp`;
      if (!(await exists(to))) await sharp(buf).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 82, effort: 5, smartSubsample: true }).toFile(to);
      return to.slice('public'.length);
    };
    const extra = { ...(bands.has(src) && w > 1734 ? { phone: await size(1734, '-m') } : {}), ...(thumbs.has(src) && w > 520 ? { small: await size(520, '-s') } : {}) };
    if (ready) { done[src] = { src, w, h, ...extra }; continue; }
    done[src] = { src: await size(max, ''), w: Math.min(w, max), h: Math.round(h * Math.min(1, max / w)), ...(max <= MORE && w > 1200 ? { phone: await size(w > 2000 ? 1400 : 1080, '-m') } : {}), ...extra };
  }
  await writeFile('src/data/cms/images.generated.json', JSON.stringify(done, null, 2) + '\n');
}

export default () => ({ name: 'cms-images', hooks: { 'astro:config:setup': cmsImages } });
