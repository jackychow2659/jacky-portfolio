// When something on the page opens or closes, whatever is around it glides to its new place instead
// of jumping there (26 Dec): accordions, Read more, the header's description.
//
// glide(part, change): `part` is what changes size, `change` makes the change (scrolling included).
// The page is laid out once, at its final size. Everything near the screen that ended up somewhere
// else is then slid over from where it was, with translate only, so no frame waits on a new layout.
const EASE = 'cubic-bezier(0.2, 0, 0, 1)';
const still = window.matchMedia('(prefers-reduced-motion: reduce)');

export const glide = (part: HTMLElement, change: () => void, duration = 260) => {
  if (still.matches || !part.animate) { change(); return; }
  const around: HTMLElement[] = [];
  for (let e: HTMLElement | null = part; e && e !== document.body; e = e.parentElement) {
    [...(e.parentElement?.children ?? [])].forEach((s) => {
      if (s === e || !(s instanceof HTMLElement)) return;
      const p = getComputedStyle(s).position;
      if (p !== 'fixed' && p !== 'absolute' && p !== 'sticky') around.push(s);
    });
  }
  const top = (e: Element) => e.getBoundingClientRect().top;
  const was = around.map(top), partTop = top(part), tall = part.offsetHeight;
  change();
  const now = around.map((e) => e.getBoundingClientRect()), partNow = top(part), H = window.innerHeight;
  const timing = { duration, easing: EASE };
  around.forEach((e, i) => {
    const d = was[i] - now[i].top;
    // only what can be seen on the way
    if (Math.abs(d) < 0.5 || !now[i].height || Math.min(was[i], now[i].top) > H || Math.max(was[i], now[i].top) + now[i].height < 0) return;
    e.animate([{ translate: `0 ${d}px` }, { translate: '0 0' }], timing);
  });
  const d = partTop - partNow, more = part.offsetHeight - tall;
  if (Math.abs(d) >= 0.5) part.animate([{ translate: `0 ${d}px` }, { translate: '0 0' }], timing);
  // growing: its new part is uncovered in step with what slides away below it
  if (more > 1) part.animate([{ clipPath: `inset(0 0 ${more}px 0)` }, { clipPath: 'inset(0 0 0 0)' }], timing);
};
