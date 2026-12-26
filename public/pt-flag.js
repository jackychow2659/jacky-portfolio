// Page transitions. On by default:
//   desktop  the seal stamp: a paper sheet rises over the page the moment a link is clicked, the
//            seal is pressed into it, and the next page fades it out once it's ready. Not a view
//            transition, so it never waits on the next page before starting
//            (leaving: PageTransitions.astro; arriving: here, html.pt-sheet)
//   phones   Curtain lift: after a project tap the home page lifts off the case study, whose
//            header builds itself in as it's uncovered; every other link changes page as normal
//   reduced motion  a quick crossfade on every width
// ?pt=0 turns transitions off for the visit and ?pt=auto turns them back on.
// Read here in the head because the arriving half of a cross-document view transition (the
// `pagereveal` event and the page's opt-in) has to be in place before the page first paints, which
// the bundled scripts can't promise. The leaving half and all the styles are in PageTransitions.astro.
// Phones (700px and under): the header's picture, and the My Projects bands', sit where the home
// page card's picture does, so the card's middle is the header's middle and the project tap can
// zoom straight out from the centre. Worked out from the width here, before the page paints;
// the CSS reads --hero-cx / --band-cx (CaseHero.astro, Band.astro)
(function () {
  try {
    var root = document.documentElement;
    // per project: the phone card image's width, and how it lines up with the header image
    // (card = a * header + bx), measured from the files
    var CARD = {
      momentum: [1860, 0.56222, -235.9],
      artikulate: [1860, 0.56078, -86.9],
      'campus-culture': [1860, 0.56097, -357.2],
      'personal-website': [1860, 0.56088, -177.1]
    };
    var AVG = [1860, 0.56121, -214.3];
    // the header-image pixel under the card's middle: the card is 171px tall, its phone image 513
    // tall, centred (LandingCard.astro)
    var mid = function (W, c) {
      var sc = Math.max(W / c[0], 171 / 513), ox = (W - c[0] * sc) / 2;
      return (W / 2 - ox - sc * c[2]) / (sc * c[1]);
    };
    var set = function () {
      var W = root.clientWidth || window.innerWidth;
      if (!W || W > 700) return;
      var slug = location.pathname.replace(/\/$/, '').split('/').pop();
      root.style.setProperty('--hero-cx', (mid(W, CARD[slug] || AVG) / 3316).toFixed(4));
      // the My Projects bands, one each (they're all on one page): the wide image is
      // 1.04584 * header sideways
      Object.keys(CARD).forEach(function (k) { root.style.setProperty('--band-cx-' + k, (1.04584 * mid(W, CARD[k]) / 3468).toFixed(4)); });
    };
    set();
    window.addEventListener('resize', set);
  } catch (e) {}
})();

(function () {
  try {
    var KEY = 'flag:pt';
    var q = new URLSearchParams(location.search).get('pt');
    var v = 'auto';
    // Phone project tap: Curtain lift (21 Dec), styles in PageTransitions.astro (html.pt-x-curtain)
    var TRY = ['0'];
    try {
      // ?pt=0 turns them off; anything else (old test links included) is the default
      if (TRY.indexOf(q) >= 0) sessionStorage.setItem(KEY, q);
      else if (q) sessionStorage.removeItem(KEY);
      var kept = sessionStorage.getItem(KEY);
      v = TRY.indexOf(kept) >= 0 ? kept : 'auto';
    } catch (e) { v = TRY.indexOf(q) >= 0 ? q : 'auto'; }
    if (v === '0') return;   // ?pt=0: off for this visit
    // What the page we came from left for us as it went (read once)
    var hand = null;
    try { hand = JSON.parse(sessionStorage.getItem('pt:go') || 'null'); } catch (e) {}
    try { sessionStorage.removeItem('pt:go'); } catch (e) {}

    var root = document.documentElement;
    root.setAttribute('data-pt', v);
    // Opt in to cross-document view transitions on phones, and everywhere with reduced motion (the
    // desktop stamp is not a view transition)
    var opt = document.createElement('style');
    opt.textContent = '@media (max-width: 900px), (prefers-reduced-motion: reduce) { @view-transition { navigation: auto; } }';
    document.head.appendChild(opt);
    var still = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
    var modeNow = function () { return still() ? 'fade' : window.innerWidth < 901 ? 'curtain' : 'stamp'; };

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
      if (root.hasAttribute('data-ls-run')) { first = false; release(); return; }   // the language switch (lang-flag.js)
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
      if (mode === 'stamp') { vt.skipTransition(); release(); return; }
      if (mode === 'curtain') {
        // Curtain lift: only a project tap plays it; the old page lifts off the case study
        if (!arriving) { vt.skipTransition(); release(); return; }
        var cls = ['pt-run', 'pt-go', 'pt-x', 'pt-x-' + mode];
        // no pt-arrived: the header builds itself in (Motion.astro) as the curtain comes off it
        cls.forEach(function (c) { root.classList.add(c); });
        // ...once the curtain is most of the way off (it takes 0.48s), so none of the build is hidden
        vt.ready.then(function () { setTimeout(release, 380); }, release);
        // the header's own animations run on past the transition: its classes come off after them
        var off = function () { setTimeout(function () { cls.forEach(function (c) { root.classList.remove(c); }); }, 1400); };
        vt.finished.then(off, off);
        return;
      }
      // Reduced motion: a quick crossfade
      root.classList.add('pt-run', 'pt-go', 'pt-m-' + mode);
      vt.ready.then(release, release);
      var done = function () {
        release();
        root.classList.remove('pt-run', 'pt-go', 'pt-m-' + mode);
      };
      vt.finished.then(done, done);
    });
  } catch (e) {}
})();

