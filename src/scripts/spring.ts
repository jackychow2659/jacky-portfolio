// The site's spring, for script animations (23 Dec). The same feel as --spring in global.css.
// Objects have give (tags, pictures, arrows, anything pressed); text and full-width slides don't.
//
// springTo(distance, past, peak): `distance` is how far the thing travels in px, `past` the most it
// may go beyond its place in px, `peak` when it gets furthest past, in ms. Going by px rather than a
// set amount of bounce is what lets a long move land as neatly as a short one: the bounce that
// suits a 12px arrow would throw a tag dragged across the screen 35px out.
const linear = typeof CSS !== 'undefined' && CSS.supports('transition-timing-function', 'linear(0, 1)');
const MOST = 0.095;   // never further past than this share of the distance

export interface Spring { easing: string; duration: number }

export const springTo = (distance: number, past = 4, peak = 245): Spring => {
  const far = Math.max(Math.abs(distance), 1);
  const ln = Math.log(Math.min(MOST, past / far));
  const damp = -ln / Math.hypot(Math.PI, ln);
  const root = Math.sqrt(1 - damp * damp);
  const speed = Math.PI / ((peak / 1000) * root);
  // Runs until what's left is under a third of a pixel, so the end doesn't snap
  const T = Math.log(1 / Math.min(0.0067, 0.3 / far)) / (damp * speed);
  // Browsers without linear() get the plain ease
  if (!linear) return { easing: 'cubic-bezier(0.2, 0, 0, 1)', duration: Math.round(T * 1000) };
  const steps = 48, pts: number[] = [];
  for (let i = 0; i < steps; i++) {
    const t = (T * i) / steps, w = speed * root * t;
    pts.push(+(1 - Math.exp(-damp * speed * t) * (Math.cos(w) + (damp / root) * Math.sin(w))).toFixed(4));
  }
  return { easing: `linear(${pts.join(', ')}, 1)`, duration: Math.round(T * 1000) };
};
