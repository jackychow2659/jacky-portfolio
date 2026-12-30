// A picture drawn by the page instead of an image file (Drawn.astro). It goes anywhere a picture can.
// `alt` describes it for screen readers; `words` are the ones written inside it, translated like the rest.
import type { DrawnName, Img } from './types';
export const drawn = (name: DrawnName, alt: string, words: Record<string, string> = {}): Img => ({ src: '', alt, piece: { name, words } });
