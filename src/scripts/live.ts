// Plays the small pieces beside the text (LivePiece.astro). Each is one timeline: every part gets its
// own animation, all the same length and looping together, so they can't drift apart, and pausing is
// just pausing them all. Only transform and opacity move, so the graphics chip runs the lot.
//
// The page holds each piece at rest, with everything in place. A round takes it back to the start,
// plays, then rests on that same picture until the next one.
import { spring, type Spring } from './spring';
import { WINDOW, TEXT_MS, land } from './live-shapes';

const EASE = 'cubic-bezier(0.2, 0, 0, 1)';   // --ease
const DRAG = 'cubic-bezier(0.4, 0, 0.2, 1)';   // cursors, and whatever they pull
type V = number | number[];
/** At `at` ms, go to `to` over `dur` ms, on an easing or a spring (which sets its own length). */
interface Go { at: number; to: V; dur?: number; how?: string | Spring }

class Piece {
  anims: Animation[] = [];
  constructor(public stage: HTMLElement, public length: number) {}
  all(sel: string) { return [...this.stage.querySelectorAll<HTMLElement>(sel)]; }
  get(sel: string) { return this.stage.querySelector<HTMLElement>(sel)!; }
  /** Where a part sits in the frame, whatever's being done to it with transform. */
  box(sel: string) {
    const el = this.get(sel);
    let x = 0, y = 0, n: HTMLElement | null = el;
    while (n && n !== this.stage) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; if (n && n !== this.stage) { x += n.clientLeft; y += n.clientTop; } }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  }
  /** One property's whole round: starts at `from`, and holds between moves. */
  move(el: Element, prop: 'transform' | 'opacity', from: V, moves: Go[], css: (v: number[]) => string = (v) => String(v[0])) {
    const list = (v: V) => (Array.isArray(v) ? v : [v]);
    const D = this.length, frames: Keyframe[] = [];
    let now = list(from);
    const key = (t: number, v: number[], easing = 'linear') => frames.push({ [prop]: css(v), offset: Math.min(1, t / D), easing });
    key(0, now);
    for (const m of moves) {
      const to = list(m.to), start = now;
      if (m.how && typeof m.how !== 'string') {
        const { at, duration } = m.how;
        at.forEach((p, i) => key(m.at + (duration * i) / (at.length - 1), start.map((v, k) => v + (to[k] - v) * p)));
      } else {
        key(m.at, now, (m.how as string) ?? EASE);
        key(m.at + (m.dur ?? 200), to);
      }
      now = to;
    }
    key(D, now);
    this.anims.push(el.animate(frames, { duration: D, iterations: Infinity }));
  }
  fade(el: Element, from: number, moves: Go[]) { this.move(el, 'opacity', from, moves); }
  y(el: Element, from: number, moves: Go[]) { this.move(el, 'transform', from, moves, ([v]) => `translateY(${v.toFixed(3)}px)`); }
  scale(el: Element, from: number, moves: Go[]) { this.move(el, 'transform', from, moves, ([v]) => `scale(${v.toFixed(4)})`); }
  /** A cursor's round. Points are where its tip is, in the frame; it waits at rest where the page has it. */
  cursor(sel: string, from: [number, number], moves: (Go & { to: [number, number] })[], clicks: number[], show: number, hide: number) {
    const c = this.get(sel), rest = this.box(sel);
    const off = ([x, y]: number[]) => [x - rest.x, y - rest.y];
    this.move(c, 'transform', off(from), moves.map((m) => ({ how: DRAG, dur: 500, ...m, to: off(m.to) })), ([x, y]) => `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`);
    this.fade(c, 0, [{ at: show, to: 1, dur: 200 }, { at: hide, to: 0, dur: 300 }]);
    this.scale(c.querySelector('svg')!, 1, clicks.flatMap((t) => [{ at: t - 70, to: 0.82, dur: 70, how: 'ease-out' }, { at: t, to: 1, dur: 200 }]));
    return [rest.x, rest.y] as [number, number];
  }
}

// 1. Muted text fixed page by page, then one variable that changes h2 on every page at once
const variables = (stage: HTMLElement) => {
  const p = new Piece(stage, 11400), OUT = 10500;
  const W = stage.offsetWidth, H = stage.offsetHeight;
  const spot = (i: number): [number, number] => { const b = p.box(`.v-page--${i} .v-lines`); return [b.x + b.w * 0.42, b.y + b.h * 0.6]; };
  const hop = [1000, 1800, 2600, 3400];   // a page at a time
  const ALL = 5700;   // then all four together
  const edit = p.box('.v-row--h2 .v-val');
  p.cursor('.c--jacky', [W * 0.5, H * 1.04], [
    ...hop.map((t, i) => ({ at: t - 500, to: spot(i), dur: i ? 420 : 460 })),
    { at: 4300, to: [edit.x + edit.w, edit.y + edit.h * 0.9], dur: 650 },
  ], [...hop, 5150], 450, W > 520 ? OUT : ALL + 900);   // a narrow piece has no room for it to wait
  hop.forEach((t, i) => {
    const page = p.get(`.v-page--${i}`);
    p.fade(page.querySelector('.v-light')!, 0, [{ at: t + 60, to: 1, dur: 200 }, { at: OUT, to: 0, dur: 500 }]);
    p.fade(page.querySelector('.v-lsel')!, 0, [{ at: t - 40, to: 1, dur: 60 }, { at: t + 480, to: 0, dur: 200 }]);
    p.scale(page.querySelector('.v-text')!, 30 / 32, [{ at: ALL, to: 1, dur: 350 }, { at: OUT, to: 30 / 32, dur: 500 }]);
    p.fade(page.querySelector('.v-sel')!, 0, [{ at: ALL, to: 1, dur: 80 }, { at: OUT, to: 0, dur: 300 }]);
    p.fade(page.querySelector('.v-size')!, 0, [{ at: ALL, to: 1, dur: 80 }, { at: OUT, to: 0, dur: 300 }]);
  });
  p.fade(p.get('.v-none'), 1, [{ at: 4100, to: 0, dur: 150 }, { at: OUT + 300, to: 1, dur: 300 }]);
  p.all('.v-row').forEach((r, i) => {
    p.fade(r, 0, [{ at: 4200 + i * 60, to: 1, dur: 350 }, { at: OUT, to: 0, dur: 300 }]);
    p.y(r, 6, [{ at: 4200 + i * 60, to: 0, dur: 350 }, { at: OUT + 400, to: 6, dur: 1 }]);
  });
  p.fade(p.get('.v-edit'), 0, [{ at: 5150, to: 1, dur: 60 }, { at: OUT, to: 0, dur: 300 }]);
  p.fade(p.get('.v-old'), 1, [{ at: ALL - 60, to: 0, dur: 60 }, { at: OUT + 400, to: 1, dur: 1 }]);
  p.fade(p.get('.v-new'), 0, [{ at: ALL - 60, to: 1, dur: 60 }, { at: OUT + 400, to: 0, dur: 1 }]);
  p.fade(p.get('.v-say1'), 1, [{ at: 4100, to: 0, dur: 200 }, { at: OUT + 300, to: 1, dur: 300 }]);
  p.fade(p.get('.v-say2'), 0, [{ at: ALL, to: 1, dur: 300 }, { at: OUT, to: 0, dur: 300 }]);
  return p;
};

// 2. Two mock-ups joined up in Figma with an easing set between them, then the same move on the site
const mockup = (stage: HTMLElement) => {
  const p = new Piece(stage, 10600), OUT = 9800;
  const W = stage.offsetWidth, H = stage.offsetHeight;
  const f = p.box('.k-f2'), link = p.box('.k-link'), ease = p.box('.k-ease'), live = p.box('.k-live'), photo = p.box('.k-photo');
  const DRAW = 1000, LINK = 2000, POP = 2600, PULL = 3200, PLAY = 4900;
  // The easing box: its handle goes from the middle of the straight line to the top left corner
  const g = { x: ease.x + ease.w * 0.17, y: ease.y + ease.h * 0.17, s: ease.w * 0.66 };
  const held: [number, number] = [g.x + g.s * 0.67, g.y + g.s * 0.33];
  const jacky = p.box('.c--jacky');
  p.cursor('.c--jacky', [W * 0.2, H * 1.04], [
    { at: 400, to: [f.x, f.y] },
    { at: DRAW, to: [f.x + f.w, f.y + f.h], dur: 450 },
    { at: DRAW + 550, to: [link.x, link.y], dur: 400 },
    { at: LINK, to: [link.x, link.y + link.h], dur: 450 },
    { at: LINK + 650, to: held, dur: 450 },
    { at: PULL, to: [g.x, g.y], dur: 550 },
    { at: PULL + 750, to: [jacky.x, jacky.y], dur: 450 },
  ], [], 400, OUT);
  // Frame drawn corner to corner, no overshoot
  p.scale(p.get('.k-f2'), 0, [{ at: DRAW, to: 1, dur: 450, how: DRAG }, { at: OUT + 400, to: 0, dur: 1 }]);
  p.fade(p.get('.k-f2'), 1, [{ at: OUT, to: 0, dur: 300 }, { at: OUT + 402, to: 1, dur: 1 }]);
  p.fade(p.get('.k-blue'), 1, [{ at: LINK + 450, to: 0, dur: 400 }, { at: OUT + 402, to: 1, dur: 1 }]);
  ['.k-f2 .k-block', '.k-bars', '.k-l2'].forEach((s) => p.fade(p.get(s), 0, [{ at: DRAW + 420, to: 1, dur: 300 }, { at: OUT, to: 0, dur: 300 }]));
  // The link pulled from one frame to the next
  p.fade(p.get('.k-link'), 0, [{ at: LINK - 100, to: 1, dur: 100 }, { at: OUT, to: 0, dur: 300 }]);
  p.move(p.get('.k-line'), 'transform', 0, [{ at: LINK, to: 1, dur: 450, how: DRAG }, { at: OUT + 400, to: 0, dur: 1 }], ([v]) => `scaleY(${v})`);
  p.y(p.get('.k-tip'), -link.h, [{ at: LINK, to: 0, dur: 450, how: DRAG }, { at: OUT + 400, to: -link.h, dur: 1 }]);
  // The easing box is an object, so it pops up on the spring
  p.fade(p.get('.k-ease'), 0, [{ at: POP, to: 1, dur: 110, how: 'ease-out' }, { at: OUT, to: 0, dur: 300 }]);
  p.scale(p.get('.k-ease'), 0.8, [{ at: POP, to: 1, how: spring(ease.w * 0.2, 2) }, { at: OUT + 400, to: 0.8, dur: 1 }]);
  const curves = p.all('.k-curve'), n = curves.length - 1, step = 550 / n;
  curves.forEach((c, i) => p.fade(c, i ? 0 : 1, [
    ...(i ? [{ at: PULL + (i - 1) * step, to: 1, dur: step, how: 'linear' }] : []),
    ...(i < n ? [{ at: PULL + i * step, to: 0, dur: step, how: 'linear' }] : []),
    { at: OUT + 400, to: i ? 0 : 1, dur: 1 },
  ]));
  p.move(p.get('.k-dot'), 'transform', [g.s * 0.67, g.s * 0.33], [{ at: PULL, to: [0, 0], dur: 550, how: DRAG }, { at: OUT + 400, to: [g.s * 0.67, g.s * 0.33], dur: 1 }], ([x, y]) => `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`);
  // Its arm runs from the top right corner to wherever the handle is
  p.move(p.get('.k-arm'), 'transform', [Math.atan2(0.33, 0.33) * -1, Math.hypot(0.33, 0.33)], [{ at: PULL, to: [0, 1], dur: 550, how: DRAG }, { at: OUT + 400, to: [-Math.PI / 4, Math.hypot(0.33, 0.33)], dur: 1 }], ([a, s]) => `rotate(${a.toFixed(4)}rad) scaleX(${s.toFixed(4)})`);
  // Then the site: the picture lands on the spring, the words ease in and stop
  const claude = p.box('.c--claude');
  p.cursor('.c--claude', [W * 1.04, H * 0.98], [{ at: PLAY - 950, to: [claude.x, claude.y], dur: 700 }], [PLAY], PLAY - 950, OUT);
  p.fade(p.get('.k-orange'), 0, [{ at: PLAY, to: 1, dur: 80 }, { at: PLAY + 1300, to: 0, dur: 400 }]);
  const far = live.h - (photo.y - live.y) - photo.h * 0.3;
  p.y(p.get('.k-photo'), far, [{ at: PLAY + 120, to: 0, how: spring(far, 9, 460) }, { at: OUT + 400, to: far, dur: 1 }]);
  p.fade(p.get('.k-photo'), 0.35, [{ at: PLAY + 120, to: 1, dur: 200 }, { at: OUT, to: 0, dur: 300 }, { at: OUT + 402, to: 0.35, dur: 300 }]);
  ['.k-title', '.k-sub'].forEach((s, i) => {
    p.fade(p.get(s), 0, [{ at: PLAY + 480 + i * 110, to: 1, dur: 450 }, { at: OUT, to: 0, dur: 300 }]);
    p.y(p.get(s), 14, [{ at: PLAY + 480 + i * 110, to: 0, dur: 450 }, { at: OUT + 400, to: 14, dur: 1 }]);
  });
  return p;
};

// 3. Text eases up to its line and stops. A picture, a tag and an arrow set off with it, go past theirs and
// settle back. Each curve is drawn as it happens, at the height the thing beside it has reached
const rule = (stage: HTMLElement) => {
  const p = new Piece(stage, 7200), GO = 800, OUT = 6500;
  const textGo = { dur: TEXT_MS, how: EASE }, springGo = { how: land };
  (['text', 'objects'] as const).forEach((k) => {
    const row = p.get(`.r-row--${k}`), R = row.offsetHeight, go = k === 'text' ? textGo : springGo;
    const run = [{ at: GO, to: 0, ...go }, { at: OUT + 400, to: R, dur: 1 }];
    row.querySelectorAll('.r-move').forEach((m) => {
      p.y(m, R, run);
      p.fade(m, 0, [{ at: GO, to: 1, dur: 180, how: 'ease-out' }, { at: OUT, to: 0, dur: 300 }]);
    });
    // The level line ties the thing to its curve
    p.y(row.querySelector('.r-level')!, R, run);
    p.fade(row.querySelector('.r-level')!, 0, [{ at: GO, to: 1, dur: 120 }, { at: GO + WINDOW, to: 0, dur: 300 }]);
    const w = row.querySelector<HTMLElement>('.r-graph')!.offsetWidth;
    const x = ([v]: number[]) => `translateX(${v.toFixed(2)}px)`;
    const time = { at: GO, to: 0, dur: WINDOW, how: 'linear' };
    // Uncovered left to right: the mask slides in while the curve inside it slides the other way, so it stays put
    p.move(row.querySelector('.r-mask')!, 'transform', -w, [time, { at: OUT + 400, to: -w, dur: 1 }], x);
    p.move(row.querySelector('.r-back')!, 'transform', w, [time, { at: OUT + 400, to: w, dur: 1 }], x);
    p.fade(row.querySelector('.r-mask')!, 1, [{ at: OUT, to: 0, dur: 300 }, { at: OUT + 402, to: 1, dur: 1 }]);
    p.move(row.querySelector('.r-run')!, 'transform', -w, [time, { at: OUT + 400, to: -w, dur: 1 }], x);
    p.y(row.querySelector('.r-dot')!, R, run);
    p.fade(row.querySelector('.r-dot')!, 1, [{ at: OUT, to: 0, dur: 300 }, { at: OUT + 410, to: 1, dur: 290 }]);
  });
  return p;
};

const PIECES: Record<string, (stage: HTMLElement) => Piece> = { variables, mockup, rule };

document.querySelectorAll<HTMLElement>('.live').forEach((el) => {
  const stage = el.querySelector<HTMLElement>('.live__stage')!;
  const btn = el.parentElement?.querySelector<HTMLButtonElement>('.cs__pause');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let piece: Piece | null = null, wants: 'play' | 'pause' | null = null, seen = false, width = 0;
  const build = (time = 0) => {
    piece?.anims.forEach((a) => a.cancel());
    width = stage.offsetWidth;
    piece = PIECES[el.dataset.live!](stage);
    piece.anims.forEach((a) => { a.pause(); a.currentTime = time; });
  };
  const paused = () => (wants ? wants === 'pause' : still.matches);
  // Plays only while on screen in a tab that's showing, and not by itself with reduced motion
  const sync = () => {
    const go = seen && !paused() && !document.hidden;
    if (go && !piece) build();
    if (!piece) return;
    if (go) {
      const start = document.timeline.currentTime;
      const time = Number(piece.anims[0].currentTime ?? 0);
      piece.anims.forEach((a) => { if (a.playState === 'running') return; a.play(); if (start !== null) a.startTime = Number(start) - time; });   // all on the same beat
    } else piece.anims.forEach((a) => a.pause());
  };
  const show = () => {
    if (!btn) return;
    btn.classList.toggle('is-paused', paused());
    btn.setAttribute('aria-label', `${paused() ? btn.dataset.play : btn.dataset.pause}: ${el.getAttribute('aria-label')}`);
  };
  // The first round starts from its beginning, so it's set there before the piece comes into view
  if (!still.matches) document.fonts.ready.then(() => { if (!piece && !still.matches) build(); });
  if (btn) {
    btn.hidden = false;
    btn.addEventListener('click', () => { wants = paused() ? 'play' : 'pause'; show(); sync(); });
  }
  show();
  // Turned on part way through: back to the still picture
  still.addEventListener('change', () => {
    if (still.matches && wants !== 'play') { piece?.anims.forEach((a) => a.cancel()); piece = null; }
    show(); sync();
  });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver((entries) => { seen = entries[entries.length - 1].isIntersecting; sync(); }, { threshold: 0.35 }).observe(el);
  // The picture loads about a screen before it's needed, like the clips' stills
  const pics = el.querySelectorAll<HTMLElement>('[data-picture]');
  if (pics.length) {
    const near = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      near.disconnect();
      pics.forEach((x) => { x.style.backgroundImage = `url(${x.dataset.picture})`; });
    }, { rootMargin: '150% 0px' });
    near.observe(el);
  }
  // Distances are in px, so a new width means new ones, picked up at the same moment
  new ResizeObserver(() => {
    if (!piece || Math.abs(stage.offsetWidth - width) < 1) return;
    build(Number(piece.anims[0].currentTime ?? 0));
    sync();
  }).observe(stage);
});
