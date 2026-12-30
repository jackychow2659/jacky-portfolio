// Full Chinese case studies. Each src/i18n/cs/<slug>.txt pairs every English line of a case study
// (headings, paragraphs, box text, captions and image descriptions) with its Chinese. The Chinese
// page uses the English page's own structure and images, swapping each line for its pair, so the
// two stay in step. A line with no pair stops the build, so nothing ships half-translated.
import type { Block, Img, Section } from '../data/types';

const files = import.meta.glob('./cs/*.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const tables = new Map<string, Map<string, string>>();
for (const [path, raw] of Object.entries(files)) {
  const slug = path.replace('./cs/', '').replace('.txt', '');
  const map = new Map<string, string>();
  let en: string | null = null;
  for (const line of raw.split(/\r?\n/)) {
    if (line.startsWith('EN: ')) en = line.slice(4);
    else if (line.startsWith('ZH: ') && en !== null) { map.set(en, line.slice(4)); en = null; }
  }
  tables.set(slug, map);
}

export function zhSections(slug: string, sections: Section[]): Section[] {
  const map = tables.get(slug);
  if (!map) throw new Error(`Missing src/i18n/cs/${slug}.txt`);
  const t = (s: string) => {
    const v = map.get(s);
    if (v === undefined) throw new Error(`No Chinese for this line in src/i18n/cs/${slug}.txt:\n  EN: ${s}`);
    return v;
  };
  const tm = <T extends string | undefined>(s: T) => (s === undefined ? s : t(s)) as T;
  const ti = (img: Img): Img => ({ ...img, alt: t(img.alt), piece: img.piece && { ...img.piece, words: Object.fromEntries(Object.entries(img.piece.words).map(([k, v]) => [k, t(v)])) } });
  const block = (b: Block): Block => {
    switch (b.type) {
      case 'h2': case 'h3': case 'label': return { ...b, text: t(b.text) };
      case 'p': return { ...b, text: b.text.map(t), label: tm(b.label) };
      case 'cols': return { ...b, heading: tm(b.heading), label: tm(b.label), cols: b.cols.map((c) => ({ label: tm(c.label), text: c.text.map(t) })) };
      case 'criteria': return { ...b, title: tm(b.title), items: b.items.map((i) => ({ title: tm(i.title), text: t(i.text) })) };
      case 'callout': return { ...b, title: t(b.title), text: b.text.map(t) };
      case 'media': return { ...b, img: ti(b.img), heading: tm(b.heading), label: tm(b.label), text: b.text.map(t) };
      case 'live': return { ...b, label: t(b.label), words: Object.fromEntries(Object.entries(b.words).map(([k, v]) => [k, t(v)])), heading: tm(b.heading), text: b.text.map(t), rest: b.rest?.map(t) };
      case 'images': return { ...b, imgs: b.imgs.map(ti), captions: b.captions?.map(t), film: b.film && { ...b.film, label: t(b.film.label) } };
      case 'wide': return { ...b, img: ti(b.img) };
      case 'more': return { ...b, label: tm(b.label) };
      case 'viewer': return { ...b, imgs: b.imgs.map(ti) };
      case 'video': return { ...b, clip: { ...b.clip, label: t(b.clip.label), caption: tm(b.clip.caption) } };
      case 'videos': return { ...b, clips: b.clips.map((c) => ({ ...c, label: t(c.label), caption: tm(c.caption) })) };
      default: return b;
    }
  };
  return sections.map((s) => ({ title: tm(s.title), blocks: s.blocks.map(block) }));
}
