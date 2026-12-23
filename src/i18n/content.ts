// Chinese versions of the projects. Their text comes from the CMS files (src/data/cms).
import type { Project, OtherWork } from '../data/site';
import { type Lang } from './index';

export function localizeProject(p: Project, lang: Lang): Project {
  return lang === 'en' ? p : { ...p, ...p.zh };
}

export function localizeOtherWork(item: OtherWork, lang: Lang): OtherWork {
  return lang === 'en' ? item : { ...item, ...item.zh, rows: item.rows.map((row) => row.map((img) => ({ ...img, alt: img.altZh }))) };
}
