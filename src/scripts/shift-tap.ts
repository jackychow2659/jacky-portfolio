// Arrow Shift on phones (21 Dec): no hover there, so a tap plays the shift while the page changes.
// Buttons (.btn__ar, BtnArrow.astro) and link icons (.ico-shift, footer and About)
document.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse') return;
  const b = (e.target as Element | null)?.closest?.<HTMLElement>('.btn, .landing__all, .ft-hy__frame, .contact-link');
  if (!b || !b.querySelector('.btn__ar, .ico-shift')) return;
  b.classList.add('is-shift');
  window.setTimeout(() => b.classList.remove('is-shift'), 600);
}, { passive: true });
