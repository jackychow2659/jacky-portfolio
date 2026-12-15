// MOCKUP (?footer=canvas): once per page view, when the frames are on screen, Jacky's cursor comes
// in from the right and selects the email frame (selection with square handles, size readout),
// then stays parked beside it like a collaborator who is still in the file.
// Reduced motion: the same end state, shown at once.
const EASE = 'cubic-bezier(0.2, 0, 0, 1)';
const DRAG = 'cubic-bezier(0.4, 0, 0.2, 1)';
const ARROW = '<svg viewBox="0 0 18 18"><path d="M2 1 L2 15 L6 11.5 L8.6 17 L11 16 L8.5 10.6 L13.5 10.6 Z"/></svg>';

export function init() {
  const foot = document.querySelector<HTMLElement>('.ft-canvas');
  const item = foot?.querySelector<HTMLElement>('.ft-canvas__item[data-id="email"]');
  const frame = item?.querySelector<HTMLElement>('.ft-canvas__frame');
  if (!foot || !item || !frame || !('IntersectionObserver' in window)) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const select = () => {
    item.classList.add('is-selected');
    frame.classList.add('is-selected');
    const size = document.createElement('span');
    size.className = 'ft-canvas__size';
    size.setAttribute('aria-hidden', 'true');
    size.textContent = `${Math.round(frame.offsetWidth)} × ${Math.round(frame.offsetHeight)}`;
    frame.appendChild(size);
    return size;
  };

  const run = () => {
    const f = foot.getBoundingClientRect(), r = frame.getBoundingClientRect();
    // Where the cursor's tip ends: inside the frame, towards its bottom-right, clear of the text
    // (kept far enough from the screen's edge that the name tag isn't cut off)
    const end = { x: Math.min(r.right - f.left - Math.min(28, r.width * 0.12), f.width - 72), y: r.bottom - f.top - 14 };
    const c = document.createElement('div');
    c.className = 'ft-cursor';
    c.setAttribute('aria-hidden', 'true');
    c.innerHTML = ARROW + '<span>Jacky</span>';
    foot.appendChild(c);
    const at = (x: number, y: number) => `translate(${x - 2}px, ${y - 1}px)`;
    if (still) { c.style.transform = at(end.x, end.y); select(); return; }
    // In from the right edge, a little lower, in one unhurried move that settles on the frame
    const start = { x: f.width + 24, y: Math.min(f.height - 20, end.y + 90) };
    const MOVE = 1100;
    c.animate([{ transform: at(start.x, start.y) }, { transform: at(end.x, end.y) }], { duration: MOVE, easing: DRAG, fill: 'forwards' });
    // The click: a short beat after it arrives, the selection snaps on, the size readout fades in
    window.setTimeout(() => {
      const size = select();
      size.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: EASE, fill: 'backwards' });
    }, MOVE + 120);
  };

  // Starts once the whole row of frames is on screen
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.intersectionRatio >= 0.95)) { io.disconnect(); run(); }
  }, { threshold: [0, 0.95, 1] });
  io.observe(foot.querySelector('.ft-canvas__frames')!);
}
