// Universal discipline tags: one small fixed vocabulary used across the site,
// so a visitor can tell at a glance what a project will show.
// Shown on mobile for now (Landing cards, My Projects bands, Other Work, case study heroes);
// desktop still shows the original labels until the Figma design catches up.
import { type Lang, zh } from '../i18n';

export type Tag = 'branding' | 'web' | 'app' | 'graphic';

/** Fixed display order, so tags always read the same way. */
const ORDER: Tag[] = ['branding', 'web', 'app', 'graphic'];

const EN: Record<Tag, string> = { branding: 'Branding', web: 'Web', app: 'App', graphic: 'Graphic' };

export function tagLabels(tags: Tag[] | undefined, lang: Lang = 'en'): string[] {
  if (!tags) return [];
  return ORDER.filter((t) => tags.includes(t)).map((t) => (lang === 'zh' ? zh(`tag.${t}`) : EN[t]));
}
