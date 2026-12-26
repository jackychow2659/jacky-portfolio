// The two curves in the "One rule" piece (LivePiece.astro), worked out once and used twice: the page
// draws them when it's built, and the script moves the text and the objects along the same numbers,
// so the picture of the curve is always the curve you're watching.
import { spring } from './spring';

/** The site's --ease, cubic-bezier(0.2, 0, 0, 1): how far along it is (0 to 1) at time t (0 to 1). */
export const ease = (t: number) => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  let lo = 0, hi = 1, u = 0.5;
  for (let i = 0; i < 40; i++) {
    u = (lo + hi) / 2;
    const x = 0.6 * (1 - u) * (1 - u) * u + u * u * u;   // the bezier's x, with x1 0.2 and x2 0
    if (x < t) lo = u; else hi = u;
  }
  return 3 * (1 - u) * u * u + u * u * u;   // its y, with y1 0 and y2 1
};

/** How long the curves take to draw, in ms: the graph's full width. */
export const WINDOW = 1700;
/** The text's trip. Slower than on the site (450ms) so it can be watched. */
export const TEXT_MS = 1000;
/** The objects' trip: the site's own spring over 100px, slowed the same amount. */
export const land = spring(100, 9.5, 470);

const at = (list: number[], p: number) => {
  const k = Math.min(1, Math.max(0, p)) * (list.length - 1), i = Math.floor(k);
  return list[i] + ((list[i + 1] ?? list[i]) - list[i]) * (k - i);
};
const steps = (fn: (ms: number) => number, n = 102) => Array.from({ length: n + 1 }, (_, i) => fn((WINDOW * i) / n));
/** How far along each one is, at even steps across the graph. */
export const textAt = steps((ms) => ease(ms / TEXT_MS));
export const objectsAt = steps((ms) => at(land.at, ms / land.duration));

/** An SVG path across a 100 by 100 box: the bottom is where it starts, the top is where it belongs. */
export const path = (list: number[]) => list.map((p, i) => `${i ? 'L' : 'M'}${((100 * i) / (list.length - 1)).toFixed(2)} ${(100 - 100 * p).toFixed(2)}`).join('');
