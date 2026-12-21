// Arrow Shift on phones (21 Dec): no hover there, so a tap plays the shift while the page changes.
// Buttons (.btn__ar, BtnArrow.astro) and link icons (.ico-shift, footer and About)
document.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse') return;
  const b = (e.target as Element | null)?.closest?.<HTMLElement>('.btn, .landing__all, .ft-hy__frame, .contact-link');
  if (!b || !b.querySelector('.btn__ar, .ico-shift')) return;
  b.classList.add('is-shift');
  window.setTimeout(() => b.classList.remove('is-shift'), 600);
}, { passive: true });

// Project cards and bands press in (.is-down, styles in LandingCard.astro and Band.astro). With a
// mouse, straight away. With a finger, after 100ms and only if it hasn't moved, as iOS does in
// scrolling lists: before, a finger landing to scroll pressed the card and left its arrow a white dot.
// A tap shorter than that still presses: the tap itself sets .is-pressed (PageTransitions.astro)
let down: HTMLElement | null = null;
let downTimer = 0, sx = 0, sy = 0;
const lift = () => { window.clearTimeout(downTimer); down?.classList.remove('is-down'); down = null; };
document.addEventListener('pointerdown', (e) => {
  if (e.button > 0) return;
  const el = (e.target as Element | null)?.closest?.<HTMLElement>('.card, .band');
  if (!el) return;
  lift();
  down = el; sx = e.clientX; sy = e.clientY;
  if (e.pointerType === 'mouse') el.classList.add('is-down');
  else downTimer = window.setTimeout(() => el.classList.add('is-down'), 100);
}, { passive: true });
document.addEventListener('pointermove', (e) => { if (down && Math.hypot(e.clientX - sx, e.clientY - sy) > 8) lift(); }, { passive: true });
['pointerup', 'pointercancel', 'dragstart'].forEach((t) => document.addEventListener(t, lift, { passive: true }));
window.addEventListener('scroll', lift, { passive: true });
window.addEventListener('pageshow', lift);
