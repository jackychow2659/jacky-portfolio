// The site's silent clips and films (case studies, and More Projects since 26 Dec)
// Loops play from the moment a tenth of them is on screen, and not by themselves with reduced motion (the first frame shows
// instead). Each has a pause button, and one the visitor has paused stays paused
export function loops() {
  const vids = [...document.querySelectorAll<HTMLVideoElement>('.cs__video')];
  // Phones get the smaller file where there is one. Nothing has downloaded yet (preload="none")
  if (window.matchMedia('(max-width: 900px)').matches) vids.forEach((v) => { if (v.dataset.phone) v.src = v.dataset.phone; });
  // Each clip's still picture loads a screen or so before it's reached (a poster attribute loads with
  // the page, however far down it is)
  const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  const loaded = new Promise<void>((ok) => { if (document.readyState === 'complete') ok(); else ['load', 'scroll'].forEach((n) => window.addEventListener(n, () => ok(), { once: true, passive: true })); });
  const near = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const v = e.target as HTMLVideoElement;
    near.unobserve(v);
    if (v.dataset.poster) v.poster = v.dataset.poster;
    // The clip itself comes down now too, so it's already moving when it's reached. Not before the
    // top of the page is in (or someone scrolls), and not for someone saving data
    if (!saving) loaded.then(() => { v.preload = 'auto'; });
  }), { rootMargin: '150% 0px' });
  vids.forEach((v) => near.observe(v));
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wants = (v: HTMLVideoElement) => (v.dataset.wants ? v.dataset.wants === 'play' : !still.matches);   // the visitor's choice first
  // A browser can refuse to start a clip (iPhones in Low Power Mode), or stop one while its window is
  // covered (Chrome, to save power). The clip gets a second try, then its button says play, and the
  // next click or tap anywhere starts it
  const seen = new Set<HTMLVideoElement>(), blocked = new Set<HTMLVideoElement>();
  const shows = new Map<HTMLVideoElement, () => void>();
  const mark = (v: HTMLVideoElement, stuck: boolean) => { if (stuck) blocked.add(v); else blocked.delete(v); shows.get(v)?.(); };
  const due = (v: HTMLVideoElement) => seen.has(v) && wants(v) && !document.hidden;
  const start = (v: HTMLVideoElement, again = false) => {
    const from = v.currentTime;
    if (v.error) v.load();
    v.play().then(() => mark(v, false), (e) => { if (e?.name === 'NotAllowedError') mark(v, true); });
    setTimeout(() => {
      // Still downloading is just a slow connection, so it's left alone
      if (!due(v) || blocked.has(v) || (!v.paused && (v.currentTime !== from || v.networkState === v.NETWORK_LOADING))) return;
      if (again) mark(v, true); else start(v, true);
    }, 2000);
  };
  const retry = () => seen.forEach((v) => { if ((v.paused || blocked.has(v)) && due(v)) start(v); });
  const tapped = (e: Event) => { if (blocked.size && !(e.target as Element).closest?.('.cs__pause')) retry(); };
  ['touchend', 'click', 'keydown'].forEach((n) => document.addEventListener(n, tapped, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) retry(); });
  window.addEventListener('pageshow', retry);
  window.addEventListener('focus', retry);
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting) seen.add(v); else seen.delete(v);
    if (e.isIntersecting && wants(v)) start(v); else v.pause();
  }), { threshold: 0.1 });
  vids.forEach((v) => {
    v.muted = true;
    const btn = v.parentElement!.querySelector<HTMLButtonElement>('.cs__pause')!;
    const show = () => {
      const paused = blocked.has(v) || !wants(v);
      btn.classList.toggle('is-paused', paused);
      btn.setAttribute('aria-label', `${paused ? btn.dataset.play : btn.dataset.pause}: ${v.getAttribute('aria-label')}`);
    };
    btn.hidden = false;
    shows.set(v, show);
    show();
    still.addEventListener('change', show);
    btn.addEventListener('click', () => {
      const play = btn.classList.contains('is-paused');
      v.dataset.wants = play ? 'play' : 'pause';
      if (play) start(v); else v.pause();
      show();
    });
    loaded.then(() => io.observe(v));
  });
  still.addEventListener('change', () => vids.forEach((v) => { if (still.matches && v.dataset.wants !== 'play') v.pause(); }));
}
