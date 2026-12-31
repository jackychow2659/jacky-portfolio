// Shared site data. Edit links here; projects are edited in the CMS.

export const links = {
  linkedin: 'https://www.linkedin.com/in/jackychowdesigns/',
  behance: 'https://www.behance.net/jackychowdesigns',
  email: 'jackychow2659@gmail.com',
  cv: '/Jacky-Chow-CV-2026.pdf',
  portfolio: '/Jacky-Chow-Portfolio-2026.pdf',
  cvZh: '/Jacky-Chow-CV-2026-ZH.pdf',
  portfolioZh: '/Jacky-Chow-Portfolio-2026-ZH.pdf',
};

// The projects are edited in the CMS (Pages CMS, set up in .pages.yml), which writes these two files.
// Their order is the order on the site. Chinese fields left empty show the English.
import featured from './cms/featured-projects.json';
import more from './cms/more-projects.json';
import images from './cms/images.generated.json';   // made by scripts/cms-images.mjs
import type { Tag } from './tags';

export interface Picture { src: string; w: number; h: number; phone?: string; /** Thumbnail size, for the slideshow. */ small?: string }
const picture = (src: string): Picture => (images as Record<string, Picture>)[src];

export interface Project {
  /** Its case study page: /momentum and so on. */
  slug: string;
  title: string;
  label: string;
  tags: Tag[];
  year: string;
  live?: string;
  description: string;
  alt: string;
  /** Label colour on the Landing card (from Figma). */
  landingLabel: string;
  /** Band background colour, shown while the image loads. */
  bandColour: string;
  cardImage: string;
  phoneImage: string;
  bandImage: string;
  /** Half width, for phones, where the band's picture is faint and small. */
  bandImagePhone?: string;
  /** The same art, taller (the case study header's), for the desktop bands: it can be shown smaller without its cut edges showing. */
  bandImageTall?: string;
  zh: { title: string; label: string; description: string; alt: string };
}

interface FeaturedEntry {
  page: string; show?: boolean; title: string; titleZh?: string; label: string; labelZh?: string; tags: string[]; year: string; live?: string;
  description: string; descriptionZh?: string; alt: string; altZh?: string; bandColour: string; labelColour: string;
  cardImage: string; phoneImage: string; bandImage: string;
}

// Campus Culture's header has a lighter background than its band, so it has its own copy on the band's teal
const TALL: Record<string, string> = {
  momentum: '/images/momentum/momentum-01-hero.webp',
  'campus-culture': '/images/shared/shared-band-campus-culture-tall.webp',
  artikulate: '/images/artikulate/artikulate-01-hero.webp',
  'personal-website': '/images/personal-website/personal-website-01-v2-hero.webp',
};

/** Every featured project, hidden ones too: their pages still open from a direct link. */
export const allProjects: Project[] = (featured as FeaturedEntry[]).map((p) => ({
  slug: p.page,
  title: p.title,
  label: p.label,
  tags: p.tags as Tag[],
  year: String(p.year),
  live: p.live || undefined,
  description: p.description,
  alt: p.alt,
  landingLabel: p.labelColour,
  bandColour: p.bandColour,
  cardImage: picture(p.cardImage).src,
  phoneImage: picture(p.phoneImage).src,
  bandImage: picture(p.bandImage).src,
  bandImagePhone: picture(p.bandImage).phone,
  bandImageTall: TALL[p.page],
  zh: { title: p.titleZh || p.title, label: p.labelZh || p.label, description: p.descriptionZh || p.description, alt: p.altZh || p.alt },
}));
{
  const twice = allProjects.find((p, i) => allProjects.findIndex((q) => q.slug === p.slug) !== i);
  if (twice) throw new Error(`CMS: two featured projects use the same case study (${twice.slug})`);
}
export const projects: Project[] = allProjects.filter((p) => (featured as FeaturedEntry[]).find((f) => f.page === p.slug)!.show !== false);

export interface OtherWorkImage extends Picture { alt: string; altZh: string; /** Width over height of its place in the row. */ shape: number }
export interface OtherWork {
  title: string;
  category: string;
  tags: Tag[];
  /** Left out for a project with nothing live to link to. */
  link?: string;
  /** Rows of images, left to right. */
  rows: OtherWorkImage[][];
  /** Its picture in the desktop slideshow. */
  thumb: OtherWorkImage;
  /** One short line about the pictures, like which one is the original. */
  note?: string;
  zh: { title: string; category: string; note?: string };
}

interface MoreEntry {
  title: string; titleZh?: string; show?: boolean; category: string; categoryZh?: string; note?: string; noteZh?: string; tags: string[]; link?: string;
  /** Blank puts every picture in one row. */
  perRow?: number | null;
  /** Which picture is the thumbnail, counting from 1; blank is the first. */
  thumb?: number | null;
  /** crop: width over height, to trim a picture; blank shows all of it. */
  images: { image: string; alt: string; altZh?: string; crop?: number | null }[];
}

export const otherWork: OtherWork[] = (more as MoreEntry[]).filter((p) => p.show !== false).map((p) => {
  const all = p.images.map((i) => {
    const pic = picture(i.image);
    return { ...pic, alt: i.alt, altZh: i.altZh || i.alt, shape: i.crop || pic.w / pic.h };
  });
  const per = p.perRow || all.length;
  const rows: OtherWorkImage[][] = [];
  for (let i = 0; i < all.length; i += per) rows.push(all.slice(i, i + per));
  return { title: p.title, category: p.category, tags: p.tags as Tag[], link: p.link || undefined, note: p.note || undefined, rows, thumb: all[(p.thumb || 1) - 1] ?? all[0], zh: { title: p.titleZh || p.title, category: p.categoryZh || p.category, note: p.noteZh || p.note || undefined } };
});
