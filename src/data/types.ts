// Shapes for the case study content files in src/content.

export interface Img {
  src: string;
  alt: string;
  /** Background behind images that don't fill their frame. */
  bg?: string;
  /** How the image sits in its frame. Default is 'cover'. */
  fit?: 'cover' | 'contain';
  /** Pixel size, for wide images: holds their space before they load so chapter links land in the right place. */
  width?: number;
  height?: number;
  /** Wide boards: the same screens in rows, for phones, where one long strip is too small to read. */
  phone?: { src: string; width: number; height: number };
  /** Drawn by the page instead of a file: see drawn.ts. `src` is empty then. */
  piece?: { name: DrawnName; words: Record<string, string> };
}

/** The process pictures the page draws itself (Drawn.astro). */
export type DrawnName = 'survey' | 'flow' | 'spec' | 'layers' | 'tokens' | 'contrast' | 'rules' | 'visibility' | 'timeline';

/** A short silent loop. `label` describes it for screen readers; `caption` sits under it in a row. */
/** phone: a smaller file for screens up to 900px (scripts/loops.ts). */
export interface Clip { src: string; phone?: string; poster: string; label: string; caption?: string; width: number; height: number }

/** The live pieces that can sit beside text (LivePiece.astro). */
export type LiveName = 'variables' | 'mockup' | 'rule';

export type Block =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  /** Small white heading (20px), used above paragraphs. */
  | { type: 'label'; text: string }
  /** Paragraphs, capped at 720px wide. */
  | { type: 'p'; text: string[]; label?: string }
  /** Two text columns. */
  | { type: 'cols'; heading?: string; label?: string; cols: { label?: string; text: string[] }[] }
  /** Row of outlined boxes with a title and text. */
  | { type: 'criteria'; title?: string; centerTitle?: boolean; items: { title?: string; text: string }[] }
  /** Full-width outlined box, text capped at 720. */
  | { type: 'callout'; title: string; text: string[] }
  /** Image on one side, text on the other. `side` is where the image sits. */
  | { type: 'media'; side: 'left' | 'right'; img: Img; heading?: string; label?: string; text: string[] }
  /** Text on the left with a small looping piece beside it that shows what it says (under it on phones).
   *  `label` describes the piece for screen readers; `words` are the ones written inside it.
   *  `rest` is the text that carries on after it: on phones the piece then sits right under what it shows. */
  | { type: 'live'; piece: LiveName; label: string; words: Record<string, string>; heading?: string; text: string[]; rest?: string[] }
  /** Row of 2 or 3 images in 3:2 frames. */
  | { type: 'images'; imgs: Img[]; captions?: string[]; /** Large, with the pictures small beside it */ film?: Clip }
  /** One image across the full content width, at its own ratio. */
  | { type: 'wide'; img: Img }
  /** Silent looping screen recording across the full content width, at its own ratio. */
  | { type: 'video'; clip: Clip }
  /** Row of silent looping screen recordings in 3:2 frames, each with a short caption. */
  | { type: 'videos'; clips: Clip[] }
  /** A reference set read one at a time: a large image with a thumbnail rail to switch (desktop); a swipe carousel on phones. */
  | { type: 'viewer'; imgs: Img[] }
  /** Hides the next `count` blocks behind a Show more button. `label` says what's behind it; `phone` leaves them open on desktop. */
  | { type: 'more'; count: number; label?: string; phone?: boolean }
  /** Extra space, to make a 96px gap between groups inside a section. */
  | { type: 'spacer' }
  /** Clickable onboarding prototype. */
  | { type: 'prototype' };

export interface Section {
  /** Underlined h1 heading. Leave out for a section without one. */
  title?: string;
  blocks: Block[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  label: string;
  tags: import('./tags').Tag[];
  role: string;
  year: string;
  live?: string;
  description: string;
  hero: Img;
  heroBg: string;
  /** Use white instead of grey for the hero label and description (for light hero backgrounds). */
  heroWhiteText?: boolean;
  /** How dark the shade behind the hero's text is (0 to 1), where the band colour is too light for white text */
  heroShade?: number;
  roleText: string[];
  roleTable: [string, string][];
  /** Phones: the role table goes above the paragraphs, for a long My role. */
  roleTableFirst?: boolean;
  /** Chapter index under the summary: short names that jump to each chapter, in section order. */
  chapters?: { name: string; nameZh: string }[];
  /** Finished work shown straight after My role, before the story of how it got there. */
  finished?: Img[];
  /** A short film: large at the top, with the finished pictures small beside it. */
  film?: Clip;
  /** The project's Behance post: a second button in the header. */
  behance?: string;
  sections: Section[];
  seoDescription: string;
}

/** What a file in src/content holds: everything but the header, which is in the CMS. */
export type CaseStudyBody = Omit<CaseStudy, 'title' | 'label' | 'tags' | 'year' | 'live' | 'description'>;
