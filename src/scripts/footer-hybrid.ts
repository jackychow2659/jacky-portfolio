// The site footer (FooterHybrid.astro): once per page view, when the email frame is fully on screen, Jacky's cursor
// comes in from the right and selects it (the Canvas footer's move), and stays parked there.
// Reduced motion: the finished state, shown at once.
const EASE = 'cubic-bezier(0.2, 0, 0, 1)';
const DRAG = 'cubic-bezier(0.4, 0, 0.2, 1)';
const ARROW = '<svg viewBox="0 0 18 18"><path d="M2 1 L2 15 L6 11.5 L8.6 17 L11 16 L8.5 10.6 L13.5 10.6 Z"/></svg>';

export function init() {
  const foot = document.querySelector<HTMLElement>('.ft-hy');
  const item = foot?.querySelector<HTMLElement>('.ft-hy__item[data-id="email"]');
  const frame = item?.querySelector<HTMLElement>('.ft-hy__frame');
  if (!foot || !item || !frame) return;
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
    // Clear of the copy button at the frame's right end, so it stays visible and tappable
    const btn = frame.querySelector<HTMLElement>('.copy-btn')?.getBoundingClientRect();
    const edge = btn ? btn.left - 10 : r.right - Math.min(28, r.width * 0.12);
    const x = Math.min(edge - it.left, f.right - it.left - 72);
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

  // Starts once the email frame is fully on screen, so the move isn't missed below the fold
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.intersectionRatio >= 0.95)) { io.disconnect(); window.setTimeout(comeIn, 200); }
  }, { threshold: [0, 0.95, 1] });
  io.observe(frame);
}
