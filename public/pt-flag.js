// Page transitions. On by default:
//   desktop  the seal stamp: a paper sheet rises over the page, the seal is pressed into it, the
//            sheet lifts off the new page (about 0.45s)
//   phones   a project card grows into the case study's hero; every other link changes page as normal
// For comparing, ?pt=zoom, ?pt=stamp or ?pt=canvas forces one variant for the visit (desktop only),
// ?pt=0 turns transitions off for the visit and ?pt=auto goes back to the default.
// Read here in the head because the arriving half of a cross-document view transition (the
// `pagereveal` event and the page's opt-in) has to be in place before the page first paints, which
// the bundled scripts can't promise. The chosen variant is left on <html data-pt> for them.
// Never with reduced motion. The leaving half and all the styles are in PageTransitions.astro.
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
    opt.textContent = '@media ' + (v === 'auto' ? '' : '(min-width: 901px) and ') +
      '(prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }';
    document.head.appendChild(opt);
    // Which transition this width gets
    var modeNow = function () { return v === 'auto' ? (window.innerWidth < 901 ? 'zoom' : 'stamp') : v; };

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
    var EASE = 'cubic-bezier(0.2, 0, 0, 1)';
    var DRAG = 'cubic-bezier(0.4, 0, 0.2, 1)';
    var LIFT = 'cubic-bezier(0.7, 0, 0.2, 1)';   // the intro curtain's lift (Intro.astro)

    var stamp = function () {
      var p = document.createElement('div');
      p.className = 'pt-cover';
      p.setAttribute('aria-hidden', 'true');
      p.innerHTML = '<span class="pt-cover__mark"><svg viewBox="0 0 64 64">' +
        SEAL.map(function (d) { return '<path d="' + d + '" fill-rule="evenodd"/>'; }).join('') +
        '</svg><span class="pt-cover__ring"></span></span>';
      (document.body || root).appendChild(p);
      return p;
    };
    // Started once the transition's own animations start, so the sheet and the pages share one clock
    var stampGo = function (p) {
      // 0 to 160ms the sheet rises over the old page; at 140ms the seal is pressed into it;
      // 250 to 450ms the sheet lifts away upward, revealing the new page
      p.animate([
        { transform: 'translateY(100%)', easing: DRAG },
        { transform: 'none', offset: 160 / 450 },
        { transform: 'none', offset: 250 / 450, easing: LIFT },
        { transform: 'translateY(-100%)' },
      ], { duration: 450, fill: 'forwards' });
      var mark = p.querySelector('svg');
      var ring = p.querySelector('.pt-cover__ring');
      mark.animate([{ opacity: 0, transform: 'scale(1.08)' }, { opacity: 1, transform: 'none' }], { duration: 90, delay: 140, easing: EASE, fill: 'both' });
      ring.animate([{ opacity: 0.6, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.6)' }], { duration: 240, delay: 200, easing: EASE, fill: 'forwards' });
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
      if ((v !== 'auto' && window.innerWidth < 901) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { vt.skipTransition(); release(); return; }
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
      if (mode === 'canvas') root.classList.add('pt-go');
      if (mode === 'stamp') { cover = stamp(); vt.ready.then(function () { stampGo(cover); }, function () {}); }
      // when the page's entrance may start: once the frame has landed, as the sheet starts to lift,
      // or partway through the pan
      vt.ready.then(function () { setTimeout(release, mode === 'zoom' ? (window.innerWidth < 901 ? 420 : 560) : mode === 'stamp' ? 250 : 300); }, release);
      var done = function () {
        release();
        root.classList.remove('pt-run', 'pt-back', 'pt-zoom-in', 'pt-go', 'pt-m-' + mode);
        root.style.removeProperty('--pt-o');
        if (cover) cover.remove();
      };
      vt.finished.then(done, done);
    });
  } catch (e) {}
})();
