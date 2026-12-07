// Simplified Chinese text lives in zh.txt so it can be edited as plain text.
// This file reads it at build time. A missing [key] stops the build, so nothing ships half-translated.
import raw from './zh.txt?raw';

export type Lang = 'en' | 'zh';

const entries = new Map<string, string[]>();
{
  let key: string | null = null;
  let paras: string[] = [];
  let current: string[] = [];
  const flushPara = () => {
    if (current.length) paras.push(current.join(''));
    current = [];
  };
  const flushKey = () => {
    flushPara();
    if (key) entries.set(key, paras);
    paras = [];
  };
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed.startsWith('#')) continue;
    const m = trimmed.match(/^\[([\w.\-]+)\]$/);
    if (m) {
      flushKey();
      key = m[1];
      continue;
    }
    if (trimmed === '') flushPara();
    else current.push(trimmed);
  }
  flushKey();
}

/** One Chinese string (paragraphs joined). */
export function zh(key: string): string {
  return zhParas(key).join('\n\n');
}

/** Chinese text split into paragraphs. */
export function zhParas(key: string): string[] {
  const v = entries.get(key);
  if (!v || v.length === 0) throw new Error(`Missing Chinese text for [${key}] in src/i18n/zh.txt`);
  return v;
}

/** Path of the same page in the other language. */
export function otherLangPath(path: string, lang: Lang): string {
  const clean = path.replace(/\/index(\.html)?$/, '/').replace(/\.html$/, '');
  if (lang === 'zh') {
    const en = clean.replace(/^\/zh(\/|$)/, '/');
    return en || '/';
  }
  return clean === '/' ? '/zh' : `/zh${clean}`;
}

/** Prefix for links inside a language ('' for English, '/zh' for Chinese). */
export const base = (lang: Lang) => (lang === 'zh' ? '/zh' : '');
