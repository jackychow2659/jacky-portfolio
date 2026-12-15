// MOCKUP (?footer=seal): sketches the seal in the footer once, the first time it comes into view.
// Same pencil as the home intro (Intro.astro): each shape's outline traced in grey, one after
// another, then the ink fills in and CHOW appears. Reduced motion: the finished seal, no drawing.
export function init() {
  const foot = document.querySelector<HTMLElement>('.ft-seal');
  if (!foot || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const svg = foot.querySelector<SVGSVGElement>('.ft-seal__mark')!;
  const paths = [...svg.querySelectorAll<SVGPathElement>('.ft-seal__draw')];
  const SKETCH = 'cubic-bezier(0.45, 0, 0.25, 1)';
  const DRAW = 1000, STAGGER = 220;

  // A 2px pencil line whatever size the seal is drawn at
  const sizeLine = () => {
    const w = svg.getBoundingClientRect().width || 1;
    const sw = String(Math.round(((2 * svg.viewBox.baseVal.width) / w) * 100) / 100);
    paths.forEach((p) => (p.style.strokeWidth = sw));
  };
  foot.classList.add('is-armed');

  const draw = () => {
    sizeLine();
    const anims = paths.map((p, i) =>
      p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: DRAW, delay: 80 + i * STAGGER, easing: SKETCH, fill: 'forwards' }));
    const done = 80 + (paths.length - 1) * STAGGER + DRAW;
    window.setTimeout(() => {
      foot.classList.add('is-built');
      foot.classList.remove('is-armed');
      // hand the line back to the stylesheet (finished: dash at 0, stroke faded out)
      window.setTimeout(() => anims.forEach((a) => a.cancel()), 500);
    }, done);
  };

  // Starts once the seal itself is well on screen, so the drawing isn't missed below the fold
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); draw(); }
  }, { threshold: 0.6 });
  io.observe(svg);
}
