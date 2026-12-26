// The site's silent clips and films (case studies, and More Projects since 26 Dec)
// Loops play only while on screen, and not by themselves with reduced motion (the first frame shows
// instead). Each has a pause button, and one the visitor has paused stays paused
export function loops() {
  const vids = [...document.querySelectorAll<HTMLVideoElement>('.cs__video')];
  // Each clip's still picture loads a screen or so before it's reached (a poster attribute loads with
  // the page, however far down it is)
  const near = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const v = e.target as HTMLVideoElement;
    near.unobserve(v);
    if (v.dataset.poster) v.poster = v.dataset.poster;
  }), { rootMargin: '150% 0px' });
  vids.forEach((v) => near.observe(v));
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    const v = e.target as HTMLVideoElement;
    const wants = v.dataset.wants ? v.dataset.wants === 'play' : !still.matches;   // the visitor's choice first
    if (e.isIntersecting && wants) v.play().catch(() => {}); else v.pause();
  }), { threshold: 0.35 });
  vids.forEach((v) => {
    v.muted = true;
    const btn = v.parentElement!.querySelector<HTMLButtonElement>('.cs__pause')!;
    const show = () => {
      const paused = v.dataset.wants ? v.dataset.wants === 'pause' : still.matches;
      btn.classList.toggle('is-paused', paused);
      btn.setAttribute('aria-label', `${paused ? btn.dataset.play : btn.dataset.pause}: ${v.getAttribute('aria-label')}`);
    };
    btn.hidden = false;
    show();
    still.addEventListener('change', show);
    btn.addEventListener('click', () => {
      const play = btn.classList.contains('is-paused');
      v.dataset.wants = play ? 'play' : 'pause';
      if (play) v.play().catch(() => {}); else v.pause();
      show();
    });
    io.observe(v);
  });
  still.addEventListener('change', () => vids.forEach((v) => { if (still.matches && v.dataset.wants !== 'play') v.pause(); }));
}
