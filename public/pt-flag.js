// Page transitions. On by default:
//   desktop  the seal stamp: a paper sheet rises over the page the moment a link is clicked, the
//            seal is pressed into it, and the next page fades it out once it's ready. Not a view
//            transition, so it never waits on the next page before starting
//            (leaving: PageTransitions.astro; arriving: here, html.pt-sheet)
//   phones   a project card grows into the case study's hero; every other link changes page as normal
// For comparing, ?pt=zoom, ?pt=stamp or ?pt=canvas forces one variant for the visit (desktop only),
// ?pt=0 turns transitions off for the visit and ?pt=auto goes back to the default.
// Reduced motion: a quick crossfade on every width.
// Read here in the head because the arriving half of a cross-document view transition (the
// `pagereveal` event and the page's opt-in) has to be in place before the page first paints, which
// the bundled scripts can't promise. The chosen variant is left on <html data-pt> for them.
// With reduced motion, a quick crossfade instead. The leaving half and all the styles are in PageTransitions.astro.
(function () {
  try {
    var KEY = 'flag:pt';
    var q = new URLSearchParams(location.search).get('pt');
    var v = 'auto';
    try {
      if (q === 'auto') sessionStorage.removeItem(KEY);
      else if (q) sessionStorage.setItem(KEY, q);
      v = sessionStorage.getItem(KEY) || 'auto';
    } catch (e) { v = q || 'auto'; }
    // What the page we came from left for us as it went (read once)
    var hand = null;
    try { hand = JSON.parse(sessionStorage.getItem('pt:go') || 'null'); } catch (e) {}
    try { sessionStorage.removeItem('pt:go'); } catch (e) {}
    // Phone mockups for the project tap, each a different move from card to header (see framePath)
    var PHONE = ['squeeze', 'resize', 'ghost', 'lift', 'unfold'];
    var phoneMock = PHONE.indexOf(v) >= 0;
    if (v !== 'auto' && v !== 'zoom' && v !== 'stamp' && v !== 'canvas' && !phoneMock) return;

    var root = document.documentElement;
    root.setAttribute('data-pt', v);
    if (v !== 'auto' && !phoneMock) root.classList.add('pt-' + v);
    // Opt in to cross-document view transitions, never with reduced motion. The default runs on
    // every width (phones get the zoom); the forced variants are desktop only
    var opt = document.createElement('style');
    // MOCKUP ?pt=squeeze: the default, except a project tapped on a phone first squeezes into the
    // content column, then rises and opens out into the hero; the nav fades back in, opening outwards
    // (desktop stamp is not a view transition, so desktop only opts in for the forced zoom or canvas)
    opt.textContent = v === 'auto' || phoneMock
      ? '@media (max-width: 900px), (prefers-reduced-motion: reduce) { @view-transition { navigation: auto; } }'
      : v === 'stamp' ? ''
      : '@media (min-width: 901px) and (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }';
    document.head.appendChild(opt);
    // Which transition this width gets
    // With reduced motion the default is a plain, quick crossfade
    var still = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
    var modeNow = function () {
      if (v === 'auto' || phoneMock) return still() ? 'fade' : window.innerWidth < 901 ? (phoneMock ? v : 'zoom') : 'stamp';
      return v;
    };
    // The phone mockups' paths for the frame. Each starts from the browser's own move (card to
    // header) and adds its own steps; only transform, size, outline and shadow change, so it runs
    // in the transition's own layer
    var EASE = 'cubic-bezier(0.2, 0, 0, 1)', DRAG = 'cubic-bezier(0.4, 0, 0.2, 1)', FIG = '#18a0fb';
    var DUR = { squeeze: 820, resize: 860, ghost: 760, lift: 680, unfold: 700 };
    var framePath = function (mode) {
      var a = document.getAnimations().find(function (x) { return x.effect && x.effect.pseudoElement === '::view-transition-group(pt-frame)'; });
      if (!a) return;
      var kf = a.effect.getKeyframes();
      if (kf.length < 2) return;
      var from = kf[0], to = kf[kf.length - 1];
      var rect = function (k) {
        var m = /matrix\(([^)]+)\)/.exec(k.transform || '');
        var n = m ? m[1].split(',').map(Number) : [1, 0, 0, 1, 0, 0];
        return { x: n[4], y: n[5], w: parseFloat(k.width) || window.innerWidth, h: parseFloat(k.height) || 0 };
      };
      var A = rect(from), B = rect(to);
      // one keyframe: a rect, where it sits in time, the easing out of it, and any extras
      var key = function (r, offset, easing, extra) {
        var k = Object.assign({}, from, {
          transform: 'matrix(1, 0, 0, 1, ' + r.x + ', ' + r.y + ')',
          width: r.w + 'px', height: r.h + 'px', offset: offset, easing: easing || 'linear',
        }, extra || {});
        delete k.composite; delete k.computedOffset;
        return k;
      };
      var keys;
      if (mode === 'squeeze') {
        // pulls in to three quarters, holds a beat, then rises and opens out
        var S = { w: Math.round(A.w * 0.76), h: Math.round(A.h * 0.86) };
        S.x = A.x + (A.w - S.w) / 2; S.y = A.y + (A.h - S.h) / 2;
        keys = [key(A, 0, EASE), key(S, 0.3), key(S, 0.44, DRAG), key(B, 1)];
      } else if (mode === 'resize') {
        // selected like a Figma frame, then its top edge is dragged up to the header's top, then its
        // bottom edge up to the header's bottom
        var sel = { outlineColor: FIG }, off = { outlineColor: 'rgba(24, 160, 251, 0)' };
        var T = { x: B.x, w: B.w, y: B.y, h: (A.y + A.h) - B.y };
        keys = [key(A, 0, EASE, off), key(A, 0.16, EASE, sel), key(A, 0.22, DRAG, sel), key(T, 0.6, DRAG, sel), key(B, 0.9, EASE, sel), key(B, 1, 'linear', off)];
      } else if (mode === 'ghost') {
        // waits while the header's outline is drawn (CSS), then moves up into it
        keys = [key(A, 0, DRAG), key(A, 0.36, DRAG), key(B, 1)];
      } else if (mode === 'lift') {
        // lifts off the page (a little larger, with a shadow), floats up, settles into place
        var up = { boxShadow: '0 18px 40px rgba(0, 0, 0, 0.5)' }, flat = { boxShadow: '0 0 0 rgba(0, 0, 0, 0)' };
        var L = { w: A.w * 1.05, h: A.h * 1.05 }; L.x = A.x - (L.w - A.w) / 2; L.y = A.y - (L.h - A.h) / 2;
        var P = { w: B.w * 1.03, h: B.h * 1.03 }; P.x = B.x - (P.w - B.w) / 2; P.y = B.y - (P.h - B.h) / 2;
        keys = [key(A, 0, EASE, flat), key(L, 0.22, DRAG, up), key(P, 0.8, EASE, up), key(B, 1, 'linear', flat)];
      } else {
        // unfold: grows up and down from its own middle to the header's size, then the page slides
        // up under it to the header's place
        var cy = A.y + A.h / 2;
        var U = { x: B.x, w: B.w, h: B.h, y: cy - B.h / 2 };
        keys = [key(A, 0, EASE), key(U, 0.5, DRAG), key(B, 1)];
      }
      a.effect.setKeyframes(keys);
      a.effect.updateTiming({ duration: DUR[mode], easing: 'linear' });
      if (ARROWED.indexOf(mode) >= 0) arrowPath(keys);
    };
    // The card's arrow (squeeze, ghost, lift): it turns to point up and moves to the middle of the
    // card as the move begins, rides up with it, and fades out as it lands
    var ARROWED = ['squeeze', 'ghost', 'lift'];
    var arrowPath = function (keys) {
      if (!hand || !hand.a) return;
      var aw = hand.a.w, ah = hand.a.h;
      var centre = function (k) {
        var m = /matrix\(([^)]+)\)/.exec(k.transform || '');
        var n = m ? m[1].split(',').map(Number) : [1, 0, 0, 1, 0, 0];
        return { x: n[4] + parseFloat(k.width) / 2 - aw / 2, y: n[5] + parseFloat(k.height) / 2 - ah / 2 };
      };
      var at = function (p, turn) { return 'matrix(1, 0, 0, 1, ' + p.x + ', ' + p.y + ') rotate(' + (turn ? -90 : 0) + 'deg)'; };
      var frames = [{ offset: 0, transform: at({ x: hand.a.x, y: hand.a.y }, false), opacity: 1, easing: EASE }];
      // the second frame key is where the move's first step lands: the arrow is turned and centred by then
      var firstStep = keys[1].offset;
      frames.push({ offset: Math.min(firstStep, 0.3), transform: at(centre(keys[1]), true), opacity: 1, easing: keys[1].easing });
      for (var i = 2; i < keys.length; i++) {
        var o = keys[i].offset;
        if (o <= Math.min(firstStep, 0.3)) continue;
        var last = i === keys.length - 1;
        if (last) frames.push({ offset: Math.max(0.72, keys[i - 1].offset), transform: at(centre(keys[i - 1]), true), opacity: 1, easing: keys[i - 1].easing });
        frames.push({ offset: o, transform: at(centre(keys[i]), true), opacity: last ? 0 : 1, easing: keys[i].easing });
      }
      // keep offsets in order
      frames.sort(function (x, y) { return x.offset - y.offset; });
      try {
        root.animate(frames, { duration: DUR[mode0], pseudoElement: '::view-transition-group(pt-arrow)', fill: 'both' });
      } catch (e) {}
    };
    var mode0 = null;
    // The ghost: the header's own outline, drawn corner to corner before the card moves into it
    var ghost = function () {
      var hero = document.querySelector('.hero');
      if (!hero) return null;
      var r = hero.getBoundingClientRect();
      var g = document.createElement('div');
      g.className = 'pt-ghostframe';
      g.setAttribute('aria-hidden', 'true');
      g.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
      document.body.appendChild(g);
      return g;
    };

    var here = location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
    var arriving = !!hand && hand.to === here;

    // Arriving by a transition: the page's own entrance (Motion.astro) waits until the transition
    // has (mostly) played, so it isn't built underneath the cover or the moving frame
    var released = false;
    var release = function () {
      if (released) return;
      released = true;
      root.classList.remove('pt-hold');
      window.dispatchEvent(new Event('pt:done'));
    };
    if (arriving) {
      root.classList.add('pt-hold');
      setTimeout(release, 1000);   // safety net
    } else released = true;

    // Arriving under the stamp's sheet: it's in place from the first paint, then fades off (with the
    // seal) once the page is ready (its scripts have run and the fonts are in, or 250ms at most);
    // the page's entrance starts as it fades
    if (arriving && hand.stamp && Date.now() - (hand.t || 0) < 8000 && modeNow() === 'stamp') {
      var SEAL0 = [   // same paths as src/data/seal.ts (SEAL_PATHS)
        'M4 4H60V60H44V52H52V12H12V60H4Z', 'M30 16H34V18H42V22H34V26H44V30H20V26H30V22H22V18H30Z', 'M22 34H42V48H22ZM28 39H36V43H28Z'];
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="%23101010">' +
        SEAL0.map(function (d) { return '<path d="' + d + '" fill-rule="evenodd"/>'; }).join('') + '</svg>';
      root.style.setProperty('--pt-seal', 'url("data:image/svg+xml,' + svg.replace(/"/g, "'").replace(/</g, '%3C').replace(/>/g, '%3E') + '")');
      root.classList.add('pt-sheet');
      var lifted = false;
      var lift = function () {
        if (lifted) return;
        lifted = true;
        // two frames, so the sheet has been painted in place before it starts to move
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            root.classList.add('pt-lift');
            setTimeout(release, 60);
            setTimeout(function () { root.classList.remove('pt-sheet', 'pt-lift'); root.style.removeProperty('--pt-seal'); }, 300);
          });
        });
      };
      var ready = function () {
        var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
        Promise.race([fonts, new Promise(function (r) { setTimeout(r, 250); })]).then(lift);
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, { once: true });
      else ready();
      setTimeout(lift, 1500);   // never left covered
      // Back to this page from the browser's cache later: no sheet
      window.addEventListener('pageshow', function (e) { if (e.persisted) root.classList.remove('pt-sheet', 'pt-lift'); });
    }

    var first = true;
    window.addEventListener('pagereveal', function (e) {
      // Coming back to this page from the browser's cache: the hand-off is the one just written
      if (!first) {
        try { hand = JSON.parse(sessionStorage.getItem('pt:go') || 'null'); } catch (x) { hand = null; }
        arriving = !!hand && hand.to === here;
      }
      first = false;
      sessionStorage.removeItem('pt:go');
      var vt = e.viewTransition;
      if (!vt) { if (!root.classList.contains('pt-sheet')) release(); return; }
      var mode = modeNow();
      if (v !== 'auto' && !phoneMock && (window.innerWidth < 901 || still())) { vt.skipTransition(); release(); return; }
      // Back button: the canvas pans the other way
      var act = window.navigation && navigation.activation;
      var back = !!(act && act.navigationType === 'traverse' && act.from && act.entry && act.entry.index < act.from.index);
      root.classList.toggle('pt-back', back);
      root.classList.add('pt-run', 'pt-m-' + mode);
      var extra = null;
      if (mode === 'zoom' || PHONE.indexOf(mode) >= 0) {
        if (!arriving || !hand.o) { vt.skipTransition(); release(); return; }
        root.style.setProperty('--pt-o', hand.o);
        root.classList.add('pt-zoom-in', 'pt-go');
        if (PHONE.indexOf(mode) >= 0) {
          root.classList.add('pt-phonemock');
          if (mode === 'ghost') extra = ghost();
          mode0 = mode;
          if (ARROWED.indexOf(mode) >= 0 && hand.a) root.classList.add('pt-arrowed');
          vt.ready.then(function () { framePath(mode); }, function () {});
        }
      }
      if (mode === 'canvas' || mode === 'fade') root.classList.add('pt-go');
      // when the page's entrance may start: as the frame settles, as the sheet starts to lift,
      // or partway through the pan
      vt.ready.then(function () { setTimeout(release, mode === 'fade' ? 0 : DUR[mode] ? Math.round(DUR[mode] * 0.68) : mode === 'zoom' ? (window.innerWidth < 901 ? 220 : 360) : mode === 'stamp' ? 250 : 300); }, release);
      var done = function () {
        release();
        root.classList.remove('pt-run', 'pt-back', 'pt-zoom-in', 'pt-go', 'pt-phonemock', 'pt-arrowed', 'pt-m-' + mode);
        if (extra) extra.remove();
        root.style.removeProperty('--pt-o');
      };
      vt.finished.then(done, done);
    });
  } catch (e) {}
})();
