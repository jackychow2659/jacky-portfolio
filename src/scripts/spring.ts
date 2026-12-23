// The site's spring, for script animations (23 Dec). The same feel as --spring in global.css.
// Objects have give (tags, pictures, arrows, anything pressed); text and full-width slides don't.
//
// spring(distance, past, peak): `distance` is how far the thing travels in px, `past` the most it
// may go beyond its place in px, `peak` when it gets furthest past, in ms. Going by px rather than a
// set amount of bounce is what lets a long move land as neatly as a short one: the bounce that
// suits a 12px arrow would throw a tag dragged across the screen 35px out.
//
// Gives back how far along it is (0 to 1, a little over on the way) at even steps, to be turned into
// keyframes with a plain linear easing. Not a linear(...) easing: Safari won't hand those to the
// graphics chip, so they ran on the page's main thread and dropped frames whenever it was busy.
const MOST = 0.095;   // never further past than this share of the distance

export interface Spring { at: number[]; duration: number }

export const spring = (distance: number, past = 4, peak = 245): Spring => {
  const far = Math.max(Math.abs(distance), 1);
  const ln = Math.log(Math.min(MOST, past / far));
  const damp = -ln / Math.hypot(Math.PI, ln);
  const root = Math.sqrt(1 - damp * damp);
  const speed = Math.PI / ((peak / 1000) * root);
  // Runs until what's left is under a third of a pixel, so the end doesn't snap
  const T = Math.log(1 / Math.min(0.0067, 0.3 / far)) / (damp * speed);
  const steps = Math.ceil(T * 60);
  const at = Array.from({ length: steps }, (_, i) => {
    const t = (T * i) / steps, w = speed * root * t;
    return 1 - Math.exp(-damp * speed * t) * (Math.cos(w) + (damp / root) * Math.sin(w));
  });
  return { at: [...at, 1], duration: Math.round(T * 1000) };
};
