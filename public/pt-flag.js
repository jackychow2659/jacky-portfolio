// Page transitions. On by default:
//   desktop  the seal stamp: a paper sheet rises over the page, the seal is pressed into it, the
//            sheet lifts off the new page (about 0.45s)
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
    if (v !== 'auto' && v !== 'zoom' && v !== 'stamp' && v !== 'canvas') return;

    var root = document.documentElement;
    root.setAttribute('data-pt', v);
    if (v !== 'auto') root.classList.add('pt-' + v);
    // Opt in to cross-document view transitions, never with reduced motion. The default runs on
    // every width (phones get the zoom); the forced variants are desktop only
    var opt = document.createElement('style');
    opt.textContent = v === 'auto'
      ? '@view-transition { navigation: auto; }'
      : '@media (min-width: 901px) and (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }';
    document.head.appendChild(opt);
    // Which transition this width gets
    // With reduced motion the default is a plain, quick crossfade
    var still = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
    var modeNow = function () { return v === 'auto' ? (still() ? 'fade' : window.innerWidth < 901 ? 'zoom' : 'stamp') : v; };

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

    // The seal for the stamp cover: same paths as src/data/seal.ts (SEAL_PATHS)
    var SEAL = ['M4 4H60V60H44V52H52V12H12V60H4Z', 'M30 16H34V18H42V22H34V26H44V30H20V26H30V22H22V18H30Z', 'M22 34H42V48H22ZM28 39H36V43H28Z'];

    // The sheet and the seal, put in for the transition to animate (PageTransitions.astro)
    var stamp = function () {
      var host = document.body || root;
      var sheet = document.createElement('div');
      sheet.className = 'pt-cover';
      sheet.setAttribute('aria-hidden', 'true');
      var seal = document.createElement('div');
      seal.className = 'pt-seal';
      seal.setAttribute('aria-hidden', 'true');
      seal.innerHTML = '<svg viewBox="0 0 64 64">' +
        SEAL.map(function (d) { return '<path d="' + d + '" fill-rule="evenodd"/>'; }).join('') + '</svg>';
      host.appendChild(sheet);
      host.appendChild(seal);
      return [sheet, seal];
    };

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
      if (!vt) { release(); return; }
      var mode = modeNow();
      if (v !== 'auto' && (window.innerWidth < 901 || still())) { vt.skipTransition(); release(); return; }
      // Back button: the canvas pans the other way
      var act = window.navigation && navigation.activation;
      var back = !!(act && act.navigationType === 'traverse' && act.from && act.entry && act.entry.index < act.from.index);
      root.classList.toggle('pt-back', back);
      root.classList.add('pt-run', 'pt-m-' + mode);
      var cover = null;
      if (mode === 'zoom') {
        if (!arriving || !hand.o) { vt.skipTransition(); release(); return; }
        root.style.setProperty('--pt-o', hand.o);
        root.classList.add('pt-zoom-in', 'pt-go');
      }
      if (mode === 'canvas' || mode === 'fade') root.classList.add('pt-go');
      if (mode === 'stamp') cover = stamp();
      // when the page's entrance may start: as the frame settles, as the sheet starts to lift,
      // or partway through the pan
      vt.ready.then(function () { setTimeout(release, mode === 'fade' ? 0 : mode === 'zoom' ? (window.innerWidth < 901 ? 220 : 360) : mode === 'stamp' ? 250 : 300); }, release);
      var done = function () {
        release();
        root.classList.remove('pt-run', 'pt-back', 'pt-zoom-in', 'pt-go', 'pt-m-' + mode);
        root.style.removeProperty('--pt-o');
        if (cover) cover.forEach(function (el) { el.remove(); });
      };
      vt.finished.then(done, done);
    });
  } catch (e) {}
})();
