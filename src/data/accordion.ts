// More Projects on desktop (Slideshow.astro): one wide close-up per project, kept here and not in the
// CMS, like the films. The project's own pictures sit right below, so this is a detail, not a repeat.
// Matched by the project's English title; one that isn't here uses its thumbnail.
// focus: how far across the part that matters is, 0 to 1. It stays in view when the panel is narrow
export const accordion: Record<string, { src: string; focus: number }> = {
  'Easy Well Life': { src: '/images/other-work/shared-other-easywell-wide.webp', focus: 0.56 },
  'Noritake Poster': { src: '/images/other-work/shared-other-noritake-wide.webp', focus: 0.23 },
  'PB Tech Redesign': { src: '/images/other-work/shared-other-pbtech-wide.webp', focus: 0.42 },
  'RMIT Artist Alley': { src: '/images/other-work/shared-other-rmit-2026-wide.webp', focus: 0.51 },
  'Type Specimen': { src: '/images/other-work/shared-other-type-specimen-wide.webp', focus: 0.51 },
  Eatful: { src: '/images/other-work/shared-other-eatful-wide.webp', focus: 0.46 },
};
