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
// Phones (700px and under): the header's picture, and the My Projects bands', sit where the home
// page card's picture does, so the card's middle is the header's middle and the project tap can
// zoom straight out from the centre. Worked out from the width here, before the page paints;
// the CSS reads --hero-cx / --band-cx (CaseHero.astro, Band.astro)
(function () {
  try {
    var root = document.documentElement;
    // per project: card image width, and how it lines up with the header image (card = a * header + bx)
    var CARD = {
      momentum: [1252, 0.37675, 1.32],
      artikulate: [1240, 0.37396, -0.14],
      'campus-culture': [1240, 0.374, -0.28],
      'personal-website': [1252, 0.37748, 0]
    };
    var AVG = [1246, 0.3755, 0.2];
    // the header-image pixel under the card's middle: the card is 171px tall, image 342 tall,
    // held at calc(100% + 160px) (LandingCard.astro)
    var mid = function (W, c) {
      var sc = Math.max(W / c[0], 0.5), ox = W - c[0] * sc + 160;
      return (W / 2 - ox - sc * c[2]) / (sc * c[1]);
    };
    var set = function () {
      var W = root.clientWidth || window.innerWidth;
      if (!W || W > 700) return;
      var slug = location.pathname.replace(/\/$/, '').split('/').pop();
      root.style.setProperty('--hero-cx', (mid(W, CARD[slug] || AVG) / 3316).toFixed(4));
      // the bands use the wide image: wide = 1.04584 * header (sideways)
      root.style.setProperty('--band-cx', (1.04584 * mid(W, AVG) / 3468).toFixed(4));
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
    try {
      if (q === 'auto') sessionStorage.removeItem(KEY);
      else if (q) sessionStorage.setItem(KEY, q);
      v = sessionStorage.getItem(KEY) || 'auto';
    } catch (e) { v = q || 'auto'; }
    // What the page we came from left for us as it went (read once)
    var hand = null;
    try { hand = JSON.parse(sessionStorage.getItem('pt:go') || 'null'); } catch (e) {}
    try { sessionStorage.removeItem('pt:go'); } catch (e) {}
    // Phone mockups for the project tap, each a different move from card to header (see setPath)
    var PHONE = ['squeeze', 'fast', 'resize', 'ghost', 'lift', 'unfold'];
    var phoneMock = PHONE.indexOf(v) >= 0;
    if (v !== 'auto' && v !== 'zoom' && v !== 'stamp' && v !== 'canvas' && !phoneMock) return;

    var root = document.documentElement;
    root.setAttribute('data-pt', v);
    if (v !== 'auto' && !phoneMock) root.classList.add('pt-' + v);
    // Opt in to cross-document view transitions, never with reduced motion. The default runs on
    // every width (phones get the squeeze); the forced variants are desktop only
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
      if (v === 'auto' || phoneMock) return still() ? 'fade' : window.innerWidth < 901 ? (phoneMock ? v : 'squeeze') : 'stamp';
      return v;
    };
    // The phone mockups' paths for the frame: each step is a rect, handed to the CSS keyframes in
    // PageTransitions.astro as custom properties (--k0 the card ... the last one the header), with
    // the card's arrow as --a. Measured here, as the page arrives, so frame and arrow share one clock
    var ARROWED = ['squeeze', 'ghost'];
    var DUR = { squeeze: 820, fast: 450, resize: 860, ghost: 760, lift: 650, unfold: 700 };
    // Cubic-bezier easing, as in CSS
    var bez = function (x1, y1, x2, y2) {
      var at = function (a, b, u) { return 3 * a * u * (1 - u) * (1 - u) + 3 * b * u * u * (1 - u) + u * u * u; };
      return function (x) {
        if (x <= 0) return 0; if (x >= 1) return 1;
        var lo = 0, hi = 1, u = x;
        for (var k = 0; k < 24; k++) { u = (lo + hi) / 2; if (at(x1, x2, u) < x) lo = u; else hi = u; }
        return at(y1, y2, u);
      };
    };
    var cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
    var lerp = function (a, b, u) { return a + (b - a) * u; };
    // The squeeze as one continuous gesture, sampled 24 times: the card pulls in, and while it is still
    // pulled in it starts to rise, speeding up, then opens out to the header as it lands. The arrow
    // glides flat to the card's middle, turning up, while the card squeezes; the rise starts slowly
    // as the glide ends, so its path is across then up with a rounded corner
    var SN = 24;
    var press = bez(0.2, 0, 0, 1), letgo = bez(0.4, 0, 0.2, 1);
    var rise = bez(0.5, 0, 0.15, 1), open = bez(0.4, 0, 0.2, 1), swing = bez(0.3, 0, 0, 1), glide = bez(0.35, 0, 0.25, 1);
    // How each card picture lines up with its header picture (measured from the image files):
    // card pixel = a * header pixel + (bx, by). The phone cards use the band image, My Projects the wide one
    var ART = {
      'shared-band-momentum': [0.37675, 1.32, 8.78],
      'shared-band-artikulate': [0.37396, -0.14, 9.64],
      'shared-band-campus-culture': [0.374, -0.28, 9.91],
      'shared-band-personal-website': [0.37748, 0, 8.19],
      wide: [1.04584, 0, -156.73]
    };
    // The same reading of a picture as on the leaving side (PageTransitions.astro imgMap)
    var imgMap = function (img, frame) {
      if (!img) return null;
      var cs = getComputedStyle(img);
      if (cs.objectFit !== 'cover' && cs.objectFit !== 'fill') return null;
      var fr = frame.getBoundingClientRect();
      var W = img.offsetWidth, H = img.offsetHeight;
      // the header's picture may still be loading: its files are all 2x the size given in the markup
      var nw = img.naturalWidth || 2 * +img.getAttribute('width'), nh = img.naturalHeight || 2 * +img.getAttribute('height');
      if (!nw || !nh || !W) return null;
      var fill = cs.objectFit === 'fill';
      var sc = fill ? W / nw : Math.max(W / nw, H / nh);
      var parts = cs.objectPosition.match(/calc\([^)]*\)|\S+/g) || ['50%', '50%'];
      var at = function (v, free) {
        var pc = v.match(/(-?[\d.]+)%/), px = v.match(/([+-])?\s*(-?[\d.]+)px/);
        return (pc ? free * parseFloat(pc[1]) / 100 : 0) + (px ? (px[1] === '-' ? -1 : 1) * parseFloat(px[2]) : 0);
      };
      var ox = fill ? 0 : at(parts[0], W - nw * sc), oy = fill ? 0 : at(parts[1] || '50%', H - nh * sc);
      var m = new DOMMatrix(cs.transform === 'none' ? undefined : cs.transform);
      var to = cs.transformOrigin.split(' ').map(parseFloat);
      var bx = fr.left + img.offsetLeft, by = fr.top + img.offsetTop;
      return { x: bx + to[0] + m.a * (ox - to[0]) + m.e, y: by + to[1] + m.a * (oy - to[1]) + m.f, s: m.a * sc };
    };
    var artPath = function (A, B, hero) {
      var c = hand.c;
      if (!c || !c.src) return null;
      var name = c.src.split('/').pop().replace(/\.\w+(\?.*)?$/, '');
      var reg = /-wide$/.test(name) ? ART.wide : ART[name];
      var h = imgMap(hero.querySelector('.hero__img'), hero);
      if (!reg || !h) return null;
      // both in the header picture's pixels: screen = O + S * pixel
      return { Sc: c.s * reg[0], Ocx: c.x + c.s * reg[1], Ocy: c.y + c.s * reg[2], Sh: h.s, Ohx: h.x, Ohy: h.y };
    };
    var fastE = bez(0.3, 0, 0, 1), liftE = bez(0.35, 0, 0, 1), up = bez(0.2, 0, 0, 1), down = bez(0.45, 0, 0.25, 1);
    // where the frame is at t, and how far the artwork has travelled (m) and zoomed (g); f lifts it
    var shape = function (mode, t, A, B) {
      var acx = A.x + A.w / 2, acy = A.y + A.h / 2, bcx = B.x + B.w / 2, bcy = B.y + B.h / 2;
      if (mode === 'fast') {
        // one continuous move, quick off the mark, easing into place
        var p = fastE(t);
        return { cx: lerp(acx, bcx, p), cy: lerp(acy, bcy, p), w: lerp(A.w, B.w, p), h: lerp(A.h, B.h, p), m: p, g: p, f: 1 };
      }
      if (mode === 'lift' && hand.l) {
        // lifted already, on the page before: one long glide that slows into the header, setting
        // down (back to size, the shadow fading) as it slows
        var r = liftE(t);
        return { cx: lerp(acx, bcx, r), cy: lerp(acy, bcy, r), w: lerp(A.w, B.w, r), h: lerp(A.h, B.h, r), m: r, g: r, f: 1 };
      }
      if (mode === 'lift') {
        // lifted up (4% bigger, with a shadow), then one long glide that slows into the header,
        // set down as it slows rather than after it arrives, so it flows into place
        var q = liftE(cl((t - 0.06) / 0.94));
        var L = t < 0.18 ? up(t / 0.18) : 1 - down(cl((t - 0.42) / 0.58)), f = 1 + 0.04 * L;
        return { cx: lerp(acx, bcx, q), cy: lerp(acy, bcy, q), w: lerp(A.w, B.w, q) * f, h: lerp(A.h, B.h, q) * f, m: q, g: q, f: f };
      }
      var m = rise(cl((t - 0.17) / 0.83));
      // the press: quickly in (0.13s), held a moment, then let go as the card lifts and opens
      var pinch = t < 0.16 ? press(t / 0.16) : 1 - letgo(cl((t - 0.2) / 0.5));
      var g = open(cl((t - 0.28) / 0.72));
      return { cx: lerp(acx, bcx, m), cy: lerp(acy, bcy, m), w: lerp(A.w, B.w, g) * (1 - 0.07 * pinch), h: lerp(A.h, B.h, g) * (1 - 0.07 * pinch), m: m, g: g, f: 1 };
    };
    var curve = function (A, B, mode) {
      var acx = A.x + A.w / 2, acy = A.y + A.h / 2, bcx = B.x + B.w / 2, bcy = B.y + B.h / 2;
      var a = hand.a, ox = 0, oy = 0;
      var hero = document.querySelector('.hero');
      var art = hero ? artPath(A, B, hero) : null;
      var hy = 0;
      if (art) {
        hy = (bcy - art.Ohy) / art.Sh;
        // the artwork's x that is at the same place on screen in card and header
        art.still = Math.abs(art.Sh - art.Sc) > 1e-4 ? (art.Ocx - art.Ohx) / (art.Sh - art.Sc) : null;
        art.X = art.still === null ? 0 : art.Ocx + art.Sc * art.still;
      }
      if (a) { ox = a.x + a.w / 2 - acx; oy = a.y + a.h / 2 - acy; }
      for (var i = 0; i <= SN; i++) {
        var t = i / SN;
        var sp = shape(mode, t, A, B);
        var m = sp.m, g = sp.g, w = sp.w, h = sp.h, cx = sp.cx, cy = sp.cy;
        root.style.setProperty('--s' + i + 'x', (cx - w / 2) + 'px');
        root.style.setProperty('--s' + i + 'y', (cy - h / 2) + 'px');
        root.style.setProperty('--s' + i + 'w', w + 'px');
        root.style.setProperty('--s' + i + 'h', h + 'px');
        if (art) {
          // the artwork: its scale and the point under the header's centre glide from card to header,
          // a little behind the frame (the parallax); both pictures are placed to match it
          // the artwork rides up with the frame (m), and zooms from the card's size to the header's as
          // the frame opens out (g). Sideways it grows about the one point of the artwork that sits at
          // the same x in card and header, so it never slides across, it only zooms
          var S = lerp(art.Sc, art.Sh, g);
          var Py = lerp(art.Ocy + art.Sc * hy, art.Ohy + art.Sh * hy, m);
          var Ox = art.still === null ? lerp(art.Ocx, art.Ohx, g) : art.X - S * art.still;
          var Oy = Py - S * hy, fx = cx - w / 2, fy = cy - h / 2;
          // lifted: the artwork grows with the frame, about its centre
          if (sp.f !== 1) { Ox = cx + sp.f * (Ox - cx); Oy = cy + sp.f * (Oy - cy); S *= sp.f; }
          var ko = S / art.Sc, kn = S / art.Sh;
          root.style.setProperty('--o' + i + 'x', (Ox + ko * (A.x - art.Ocx) - fx) + 'px');
          root.style.setProperty('--o' + i + 'y', (Oy + ko * (A.y - art.Ocy) - fy) + 'px');
          root.style.setProperty('--o' + i + 'w', (A.w * ko) + 'px');
          root.style.setProperty('--o' + i + 'h', (A.h * ko) + 'px');
          root.style.setProperty('--n' + i + 'x', (Ox + kn * (B.x - art.Ohx) - fx) + 'px');
          root.style.setProperty('--n' + i + 'y', (Oy + kn * (B.y - art.Ohy) - fy) + 'px');
          root.style.setProperty('--n' + i + 'w', (B.w * kn) + 'px');
          root.style.setProperty('--n' + i + 'h', (B.h * kn) + 'px');
        }
        if (a && mode === 'squeeze') {
          var k = 1 - glide(cl(t / 0.42));
          root.style.setProperty('--b' + i + 'x', (cx + ox * k * w / A.w - a.w / 2) + 'px');
          root.style.setProperty('--b' + i + 'y', (cy + oy * k * h / A.h - a.h / 2) + 'px');
          root.style.setProperty('--b' + i + 'r', (-90 * swing(cl(t / 0.4))) + 'deg');
        }
      }
      if (art) {
        // the frame's fill: the header's colour under its shade, as the header shows them
        var rgb = function (c) { var v = (c.match(/[\d.]+/g) || []).map(Number); return [v[0] || 0, v[1] || 0, v[2] || 0, v.length > 3 ? v[3] : 1]; };
        var bg = rgb(getComputedStyle(hero).backgroundColor), sh = rgb(getComputedStyle(hero, '::after').backgroundColor);
        var mix = function (k) { return Math.round(bg[k] * (1 - sh[3]) + sh[k] * sh[3]); };
        root.style.setProperty('--pt-fbg', 'rgb(' + mix(0) + ', ' + mix(1) + ', ' + mix(2) + ')');
        // how strongly the header shows its picture (30%, under its shade): the card's picture dims to this
        root.style.setProperty('--pt-oa', (0.3 * (1 - sh[3])).toFixed(3));
        root.classList.add('pt-aligned');
      }
      if (a && mode === 'squeeze') {
        ['x', 'y', 'w', 'h'].forEach(function (p) { root.style.setProperty('--a' + p, a[p] + 'px'); });
        root.classList.add('pt-arrowed');
      }
      root.style.setProperty('--pt-d', (mode === 'lift' && hand.l ? 580 : DUR[mode]) + 'ms');
      root.style.setProperty('--pt-tf', mode === 'squeeze' ? '160ms' : '100ms');
      root.classList.add('pt-curve');
      // the header's title and tags aren't part of the zooming picture: they appear in place as
      // the card lands (PageTransitions.astro, pt-htext)
      var htext = hero && hero.querySelector('.hero__inner');
      if (htext) htext.style.viewTransitionName = 'pt-htext';
      if (hand.l) root.classList.add('pt-lifted');
      return true;
    };
    var setPath = function (mode) {
      var hero = document.querySelector('.hero');
      if (!hero || !hand.f) return false;
      var hr = hero.getBoundingClientRect();
      var A = hand.f, B = { x: hr.left, y: hr.top, w: hr.width, h: hr.height };
      var grow = function (r, f) { var w = r.w * f, h = r.h * f; return { x: r.x - (w - r.w) / 2, y: r.y - (h - r.h) / 2, w: w, h: h }; };
      var ks;
      if (mode === 'squeeze' || mode === 'fast' || mode === 'lift') return curve(A, B, mode);
      if (mode === 'resize') {
        ks = [A, { x: B.x, w: B.w, y: B.y, h: (A.y + A.h) - B.y }, B];
      } else if (mode === 'ghost') {
        ks = [A, B];
      } else if (mode === 'lift') {
        ks = [A, grow(A, 1.05), grow(B, 1.03), B];
      } else {
        ks = [A, { x: B.x, w: B.w, h: B.h, y: A.y + A.h / 2 - B.h / 2 }, B];
      }
      ks.forEach(function (r, i) {
        root.style.setProperty('--k' + i + 'x', r.x + 'px');
        root.style.setProperty('--k' + i + 'y', r.y + 'px');
        root.style.setProperty('--k' + i + 'w', r.w + 'px');
        root.style.setProperty('--k' + i + 'h', r.h + 'px');
      });
      if (hand.a && ARROWED.indexOf(mode) >= 0) {
        ['x', 'y', 'w', 'h'].forEach(function (p) { root.style.setProperty('--a' + p, hand.a[p] + 'px'); });
        root.classList.add('pt-arrowed');
      }
      return true;
    };
    var clearPath = function () {
      for (var i = 0; i < 4; i++) ['x', 'y', 'w', 'h'].forEach(function (p) { root.style.removeProperty('--k' + i + p); });
      for (var j = 0; j <= SN; j++) ['x', 'y', 'w', 'h', 'r'].forEach(function (p) { ['s', 'b', 'o', 'n'].forEach(function (z) { root.style.removeProperty('--' + z + j + p); }); });
      root.style.removeProperty('--pt-fbg');
      root.style.removeProperty('--pt-oa');
      root.style.removeProperty('--pt-d');
      root.style.removeProperty('--pt-tf');
      ['x', 'y', 'w', 'h'].forEach(function (p) { root.style.removeProperty('--a' + p); });
    };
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
          if (!setPath(mode)) { vt.skipTransition(); release(); return; }
          root.classList.add('pt-phonemock', 'pt-arrived');
          if (mode === 'ghost') extra = ghost();
        }
      }
      if (mode === 'canvas' || mode === 'fade') root.classList.add('pt-go');
      // when the page's entrance may start: as the frame settles, as the sheet starts to lift,
      // or partway through the pan
      vt.ready.then(function () { setTimeout(release, mode === 'fade' ? 0 : DUR[mode] ? Math.round(DUR[mode] * (mode === 'lift' ? 0.4 : 0.68)) : mode === 'zoom' ? (window.innerWidth < 901 ? 220 : 360) : mode === 'stamp' ? 250 : 300); }, release);
      var done = function () {
        release();
        root.classList.remove('pt-run', 'pt-back', 'pt-zoom-in', 'pt-go', 'pt-phonemock', 'pt-arrowed', 'pt-aligned', 'pt-curve', 'pt-lifted', 'pt-m-' + mode);
        if (extra) extra.remove();
        clearPath();
        var ht = document.querySelector('.hero__inner');
        if (ht) ht.style.viewTransitionName = '';
        root.style.removeProperty('--pt-o');
      };
      vt.finished.then(done, done);
    });
  } catch (e) {}
})();
