// Chinese versions of the shared site data (projects and Other Work).
import type { Project, OtherWork } from '../data/site';
import { type Lang, zh } from './index';

export function localizeProject(p: Project, lang: Lang): Project {
  if (lang === 'en') return p;
  return {
    ...p,
    title: zh(`project.${p.slug}.title`),
    label: zh(`project.${p.slug}.label`),
    alt: zh(`project.${p.slug}.alt`),
  };
}

export function localizeOtherWork(item: OtherWork, lang: Lang): OtherWork {
  if (lang === 'en') return item;
  let n = 0;
  const external = item.link?.includes('behance.net') ?? false;
  return {
    ...item,
    title: zh(`other.${item.id}.title`),
    category: zh(`other.${item.id}.category`),
    button: !item.link ? undefined : external ? zh('other.behance_button') : zh(`other.${item.id}.button`),
    rows: item.rows.map((row) => row.map((img) => ({ ...img, alt: zh(`other.${item.id}.alt.${++n}`) }))),
  };
}
