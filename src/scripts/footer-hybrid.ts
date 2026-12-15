// MOCKUP (?footer=hybrid): once per page view. When the seal's frame is 60% on screen, the seal is
// sketched in grey pencil and inked in (the Seal footer's sequence, same timings and curves), CHOW
// appears, and then Jacky's cursor comes in from the right and selects the email frame (the Canvas
// footer's move), and stays parked there. Reduced motion: the finished state, shown at once.
const EASE = 'cubic-bezier(0.2, 0, 0, 1)';
const DRAG = 'cubic-bezier(0.4, 0, 0.2, 1)';
const SKETCH = 'cubic-bezier(0.45, 0, 0.25, 1)';
const ARROW = '<svg viewBox="0 0 18 18"><path d="M2 1 L2 15 L6 11.5 L8.6 17 L11 16 L8.5 10.6 L13.5 10.6 Z"/></svg>';

export function init() {
  const foot = document.querySelector<HTMLElement>('.ft-hy');
  const board = foot?.querySelector<HTMLElement>('.ft-hy__board');
  const item = foot?.querySelector<HTMLElement>('.ft-hy__item[data-id="email"]');
  const frame = item?.querySelector<HTMLElement>('.ft-hy__frame');
  if (!foot || !board || !item || !frame) return;
  const svg = board.querySelector<SVGSVGElement>('.ft-hy__mark')!;
  const paths = [...svg.querySelectorAll<SVGPathElement>('.ft-hy__draw')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);

  const select = () => {
    item.classList.add('is-selected');
    frame.classList.add('is-selected');
    const size = document.createElement('span');
    size.className = 'ft-hy__size';
    size.setAttribute('aria-hidden', 'true');
    const read = () => { size.textContent = `${Math.round(frame.offsetWidth)} × ${Math.round(frame.offsetHeight)}`; };
    read();
    frame.appendChild(size);
    if ('ResizeObserver' in window) new ResizeObserver(read).observe(frame);
    return size;
  };

  // The cursor lives in the email item, so it stays on the frame if the layout changes. Its tip
  // ends inside the frame, towards the bottom-right and clear of the text, and far enough from the
  // screen's edge that the name tag isn't cut off. Kept as an offset from the frame's right edge.
  const park = () => {
    const f = foot.getBoundingClientRect(), it = item.getBoundingClientRect(), r = frame.getBoundingClientRect();
    const x = Math.min(r.right - it.left - Math.min(28, r.width * 0.12), f.right - it.left - 72);
    return { fromRight: it.width - x, y: r.bottom - it.top - 14 };
  };
  const cursor = (end: { fromRight: number; y: number }) => {
    const c = document.createElement('div');
    c.className = 'ft-hy__cursor';
    c.setAttribute('aria-hidden', 'true');
    c.innerHTML = ARROW + '<span>Jacky</span>';
    c.style.left = `calc(100% - ${end.fromRight + 2}px)`;
    c.style.top = `${end.y - 1}px`;
    item.appendChild(c);
    return c;
  };

  // Interactions.astro clears every .fig-target selection on pageshow (for the back button); the
  // cursor's selection is part of this footer's picture, so put it back
  window.addEventListener('pageshow', () => window.setTimeout(() => {
    if (item.classList.contains('is-selected')) frame.classList.add('is-selected');
  }, 0));

  if (still) { cursor(park()); select(); return; }

  foot.classList.add('is-armed');

  const comeIn = () => {
    const end = park();
    const c = cursor(end);
    const f = foot.getBoundingClientRect(), it = item.getBoundingClientRect();
    // In from the canvas's right edge, a little lower, in one unhurried move that settles on the frame
    const dx = f.right + 24 - (it.left + it.width - end.fromRight);
    const dy = Math.min(f.bottom - 20 - it.top, end.y + 90) - end.y;
    const MOVE = 1100;
    c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0, 0)' }], { duration: MOVE, easing: DRAG, fill: 'backwards' });
    // The click: a short beat after it arrives, the selection snaps on, the size readout fades in
    window.setTimeout(() => {
      const size = select();
      size.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: EASE, fill: 'backwards' });
    }, MOVE + 120);
  };

  // A 2px pencil line whatever size the seal is drawn at
  const sizeLine = () => {
    const w = svg.getBoundingClientRect().width || 1;
    const sw = String(Math.round(((2 * svg.viewBox.baseVal.width) / w) * 100) / 100);
    paths.forEach((p) => (p.style.strokeWidth = sw));
  };

  const draw = () => {
    sizeLine();
    const DRAW = 1000, STAGGER = 220;
    const anims = paths.map((p, i) =>
      p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: DRAW, delay: 80 + i * STAGGER, easing: SKETCH, fill: 'forwards' }));
    const done = 80 + (paths.length - 1) * STAGGER + DRAW;
    window.setTimeout(() => {
      foot.classList.add('is-built');
      foot.classList.remove('is-armed');
      window.setTimeout(() => anims.forEach((a) => a.cancel()), 500);
      // Once the ink and CHOW have settled, the cursor comes in, as soon as the email frame is on screen
      window.setTimeout(() => {
        const io2 = new IntersectionObserver((entries) => {
          if (entries.some((e) => e.intersectionRatio >= 0.95)) { io2.disconnect(); comeIn(); }
        }, { threshold: [0, 0.95, 1] });
        io2.observe(frame);
      }, 600);
    }, done);
  };

  // Starts once the seal's frame is well on screen, so the drawing isn't missed below the fold
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); draw(); }
  }, { threshold: 0.6 });
  io.observe(board);
}
