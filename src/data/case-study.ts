// A case study's header (title, label, year, live link, description) comes from its featured project
// in the CMS, so a card and its page never disagree. The rest is in src/content.
import type { CaseStudy, CaseStudyBody } from './types';
import { allProjects } from './site';
import { localizeProject } from '../i18n/content';
import type { Lang } from '../i18n';
export function withProject(body: CaseStudyBody, lang: Lang = 'en'): CaseStudy {
  const found = allProjects.find((p) => p.slug === body.slug);
  if (!found) throw new Error(`CMS: the case study "${body.slug}" has no featured project. Hide it instead of deleting it.`);
  const { title, label, tags, year, live, description, alt } = localizeProject(found, lang);
  return { ...body, title, label, tags, year, live, description, hero: { ...body.hero, alt } };
}
