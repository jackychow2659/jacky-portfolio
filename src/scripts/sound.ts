// Sound for micro interactions (21 Dec): tiny sounds made in the browser (Web Audio), no files.
// Off by default and only on touch screens (none on desktop); the nav's speaker button turns it on
// (kept in localStorage, see sound-flag.js).
// iPhone: plays as "ambient" sound, so it stays silent with the ring switch on silent and never
// stops the visitor's music. Browsers only allow sound after a first tap, so the first tap on a
// page may be silent.
const root = document.documentElement;
type Nav = Navigator & { audioSession?: { type: string } };
let ctx: AudioContext | null = null;
let out: GainNode | null = null;
let noise: AudioBuffer | null = null;
const touch = matchMedia('(hover: none)');
const enabled = () => touch.matches && root.classList.contains('sound-on');

const init = () => {
  if (ctx) return ctx;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  try { const n = navigator as Nav; if (n.audioSession) n.audioSession.type = 'ambient'; } catch { /* older Safari */ }
  ctx = new AC();
  out = ctx.createGain();
  out.gain.value = 0.35;   // everything stays quiet
  out.connect(ctx.destination);
  noise = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.05), ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return ctx;
};
const unlock = () => { if (!enabled()) return; const c = init(); if (c && c.state === 'suspended') c.resume().catch(() => {}); };
['pointerdown', 'touchend', 'click', 'keydown'].forEach((t) => window.addEventListener(t, unlock, { capture: true, passive: true }));

const env = (g: GainNode, t: number, peak: number, len: number) => {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
};
// a short, bright click: filtered noise
const tick = (level = 0.5, freq = 4200) => {
  if (!ctx || !out || !noise) return;
  const t = ctx.currentTime, src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = noise; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.2;
  env(g, t, level, 0.03);
  src.connect(f).connect(g).connect(out);
  src.start(t); src.stop(t + 0.05);
};
// a soft, low press: a falling sine with a faint click on top
const press = () => {
  if (!ctx || !out) return;
  const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(190, t);
  o.frequency.exponentialRampToValueAtTime(110, t + 0.08);
  env(g, t, 0.6, 0.11);
  o.connect(g).connect(out);
  o.start(t); o.stop(t + 0.13);
  tick(0.18, 3000);
};
// two small rising notes: copied
const blip = (freq: number, at: number) => {
  if (!ctx || !out) return;
  const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sine'; o.frequency.value = freq;
  env(g, t, 0.22, 0.09);
  o.connect(g).connect(out);
  o.start(t); o.stop(t + 0.1);
};
const copied = () => { blip(1046, 0); blip(1568, 0.07); };

const play = (fn: () => void) => { if (!enabled() || !ctx || ctx.state !== 'running') return; fn(); };

// Presses: project cards and bands, buttons and link frames thud softly; nav links and the
// language switch tick
const PRESS = '.card, .band, .btn, .landing__all, .ft-hy__frame, .contact-link';
const TICK = '.nav__item, .nav__lang, .nav__burger, .nav__name, .cs__showmore-btn, summary';
document.addEventListener('pointerdown', (e) => {
  if (e.button > 0) return;
  const el = e.target as Element | null;
  if (!el?.closest) return;
  if (el.closest('[data-sound-toggle], .copy-btn')) return;
  if (el.closest(PRESS)) play(press);
  else if (el.closest(TICK)) play(() => tick());
}, { passive: true });
document.addEventListener('click', (e) => {
  const el = e.target as Element | null;
  if (el?.closest?.('.copy-btn')) play(copied);
});

// The nav's speaker button
const sync = () => document.querySelectorAll<HTMLButtonElement>('[data-sound-toggle]').forEach((b) => b.setAttribute('aria-pressed', String(enabled())));
sync();
document.addEventListener('click', (e) => {
  const b = (e.target as Element | null)?.closest?.('[data-sound-toggle]');
  if (!b) return;
  const turnOn = !enabled();
  root.classList.toggle('sound-on', turnOn);
  try { localStorage.setItem('sound', turnOn ? 'on' : 'off'); } catch { /* private mode */ }
  sync();
  if (turnOn) { unlock(); window.setTimeout(() => play(() => tick(0.5, 3200)), 30); }
});
