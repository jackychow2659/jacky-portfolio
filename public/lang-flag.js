// Language switch (26 Dec): the 文/A button changes the words, not the page. The header, pictures
// and scroll position stay where they are, and the swap in the button is the thing you notice.
//
// FOUR STYLES TO CHOOSE FROM. ?lang-style=1 to 4 turns one on (remembered in this browser),
// ?lang-style=0 turns it off again. With none set this file does nothing at all and the switch works
// as it does today (Nav.astro, PageTransitions.astro).
//   1 Flip    the button turns over like a card; the words fade out and in as it passes edge-on
//   2 Board   文 and A trade places on a spring; lines of text roll over one after another
//   3 Ripple  文 and A circle round each other; a soft wave leaves the button and the words change as it passes
//   4 Quiet   文 and A dissolve into their new places; a very quick fade of the words
// TO GO LIVE WITH ONE: set PICK below to its number, delete the other styles' parts here (marked
// "style N") and in LangSwitch.astro, and take the old swap out of Nav.astro.
//
// How it works: English and Chinese are separate pages, so this is a cross-document view transition,
// switched on for this one link only. The page being left names its lines of text and its pictures,
// the page arriving does the same, and the browser holds the pictures still while the lines change.
//   lengths and heights differ   the piece you're looking at (the biggest picture, or else the top
//     line of text) is put back at the same height on screen, and old and new words each fade in
//     their own place, so nothing slides. A picture or button that does end up somewhere else glides there.
//   the entrance (Motion.astro) and the intro are skipped: you've already seen this page arrive
//   no view transitions (Safari before 18.2, Firefox before 162)   the page simply changes, at the
//     same scroll position, the button still does its swap and the words fade in quickly
//   reduced motion   a short crossfade, nothing moves
(function () {
  try {
    var PICK = 0;
    var root = document.documentElement, KEY = 'lang-style', GO = 'ls:go';
    var n = PICK;
    try {
      var q = new URLSearchParams(location.search).get('lang-style');
      if (/^[1-4]$/.test(q || '')) localStorage.setItem(KEY, q);
      else if (q !== null) localStorage.removeItem(KEY);
      n = PICK || Number(localStorage.getItem(KEY)) || 0;
    } catch (e) {}
    if (!(n >= 1 && n <= 4)) return;
    root.setAttribute('data-ls', String(n));

    var still = function () { return matchMedia('(prefers-reduced-motion: reduce)').matches; };
    var norm = function (p) { return p.replace(/\.html$/, '').replace(/\/+$/, '') || '/'; };
    var link = function () { return document.querySelector('.nav__lang'); };
    var navBottom = function () { var b = document.querySelector('.nav__inner'); return b ? b.getBoundingClientRect().bottom : 0; };
    // The opt-in to cross-document view transitions, put in only for this switch
    var optIn = function () {
      var s = document.createElement('style');
      s.textContent = '@view-transition { navigation: auto; }';
      document.head.appendChild(s);
      return s;
    };

    // ---------- what's on screen ----------
    var undo = [];   // everything set on the page for the switch, put back afterwards
    var tidy = function () { undo.splice(0).reverse().forEach(function (f) { f(); }); };
    var name = function (el, id, cls) {
      el.style.viewTransitionName = id;
      el.style.viewTransitionClass = cls;
      undo.push(function () { el.style.viewTransitionName = ''; el.style.viewTransitionClass = ''; });
    };
    var css = function (t) {
      var s = document.createElement('style');
      s.textContent = t;
      document.head.appendChild(s);
      undo.push(function () { s.remove(); });
    };
    // Swaps an element's contents for `made`, to be put back later
    var refill = function (el, made) {
      var kept = document.createDocumentFragment();
      while (el.firstChild) kept.appendChild(el.firstChild);
      el.appendChild(made);
      undo.push(function () { el.textContent = ''; el.appendChild(kept); });
    };
    // Inside every scroller and cropped box it sits in
    var uncropped = function (el, r) {
      for (var p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        if (getComputedStyle(p).overflowX === 'visible') continue;
        var b = p.getBoundingClientRect();
        if (r.left < b.left - 1 || r.right > b.right + 1 || r.top < b.top - 1 || r.bottom > b.bottom + 1) return false;
      }
      return true;
    };
    // The blocks that hold text directly, on screen and clear of the header, in page order
    var texts = function () {
      var out = [], seen = new Set(), top = navBottom();
      ['.nav', 'main', 'footer'].forEach(function (sel) {
        var part = document.querySelector(sel);
        if (!part) return;
        var walk = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) {
          var t = walk.currentNode;
          if (!t.data.trim()) continue;
          var el = t.parentElement;
          if (el.closest('svg, script, style, .nav__menu, [aria-live]')) continue;
          while (el && getComputedStyle(el).display === 'inline') el = el.parentElement;
          if (!el || seen.has(el)) continue;
          seen.add(el);
          var r = el.getBoundingClientRect();
          if (r.width < 2 || r.height < 2 || r.top >= innerHeight || r.right <= 0 || r.left >= innerWidth) continue;
          if (sel !== '.nav' && r.top < top) continue;
          if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
          if (!uncropped(el, r)) continue;
          out.push(el);
          if (out.length >= 48) return out;   // plenty for one screen; anything past this fades with the page
        }
      });
      return out;
    };
    // A heading's line, a button's box or a tag's outline stays put: only the words inside are named
    var wordsOf = function (el) {
      var cs = getComputedStyle(el), flex = /flex|grid/.test(cs.display);
      var boxed = parseFloat(cs.borderBottomWidth) > 0 || parseFloat(cs.borderTopWidth) > 0 || cs.backgroundColor !== 'rgba(0, 0, 0, 0)';
      if (el.matches('.tag') || (!boxed && !(flex && el.children.length))) return el;   // (a tag's outline fits its word, so it changes with it)
      var w = document.createElement('span');
      if (flex) {
        var t = [].find.call(el.childNodes, function (c) { return c.nodeType === 3 && c.data.trim(); });
        if (!t) return el;
        el.insertBefore(w, t);
        w.appendChild(t);
        undo.push(function () { if (w.parentNode) w.replaceWith(t); });
      } else {
        w.style.cssText = 'display:block;width:fit-content';
        while (el.firstChild) w.appendChild(el.firstChild);
        el.appendChild(w);
        undo.push(function () { while (w.firstChild) el.insertBefore(w.firstChild, w); w.remove(); });
      }
      return w;
    };
    // style 2: a block of plain text, taken apart into its lines (null if it holds links or anything else)
    var linesOf = function (el) {
      if (el.querySelector(':not(span):not(br)')) return null;
      var walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange(), rows = [];
      while (walk.nextNode()) {
        var t = walk.currentNode;
        for (var i = 0; i < t.length; i++) {
          range.setStart(t, i); range.setEnd(t, i + 1);
          var r = range.getClientRects()[0], c = t.data[i];
          if (!r || (!r.width && /\s/.test(c))) continue;
          var mid = r.top + r.height / 2, row = rows[rows.length - 1];
          if (!row || Math.abs(row.mid - mid) > r.height / 2) rows.push(row = { mid: mid, s: '' });
          row.s += /\s/.test(c) ? ' ' : c;
        }
      }
      if (rows.length < 2) return rows.length ? [el] : null;
      var high = el.getBoundingClientRect(), cs = getComputedStyle(el);
      var lh = (high.height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)) / rows.length;
      var made = document.createDocumentFragment();
      var spans = rows.map(function (row) {
        var s = document.createElement('span');
        s.style.cssText = 'display:block;white-space:pre;width:fit-content;height:' + lh + 'px;line-height:' + lh + 'px';
        s.textContent = row.s.trim();
        made.appendChild(s);
        return s;
      });
      refill(el, made);
      return spans;
    };
    // Pictures, project cards and buttons: held still, or gliding if the other language puts them elsewhere
    var SOLID = '.card, .band, .btn, .landing__heading, .underlined, .landing__all, main figure, main picture, main img, main video';
    var solids = function () {
      var top = navBottom(), took = [];
      document.querySelectorAll(SOLID).forEach(function (el) {
        if (el.closest('.nav, footer') || took.some(function (o) { return o.contains(el); })) return;
        var r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2 || r.top < top || r.top >= innerHeight || !uncropped(el, r)) return;
        took.push(el);
      });
      return took;
    };
    // (leaving out what the scripts add once a page is running, so both pages count the same)
    var EXTRA = 'br, span, script, button, .cs__dots, .cs__dots *, .proto__layer, .proto__img';
    var structure = function () { return [].filter.call(document.querySelectorAll('main *, footer *'), function (el) { return !el.matches(EXTRA); }); };

    // Names the words and pictures on screen. `prev`: what the other page left behind
    var label = function (side, prev) {
      if (still() || n === 3) return { words: [], boxes: {} };   // style 3 changes the whole page under the wave
      // measured before anything is touched
      var blocks = solids(), all = structure(), idx = new Map();
      all.forEach(function (el, i) { idx.set(el, i); });
      var items = [], boxes = {}, was = prev && prev.words;
      var boxId = function (el) { var b = blocks.find(function (o) { return o.contains(el); }); return b && idx.has(b) ? 'ls-b' + idx.get(b) : ''; };
      blocks.forEach(function (el) { if (idx.has(el)) boxes['ls-b' + idx.get(el)] = Math.round(el.getBoundingClientRect().top); });
      // how far a picture, card or button has moved between the two pages: the words in it ride along
      var shift = function (id) { return prev && id in boxes && id in prev.boxes ? boxes[id] - prev.boxes[id] : 0; };
      texts().forEach(function (el) {
        var w = wordsOf(el);
        ((n === 2 && linesOf(w)) || [w]).forEach(function (x) { items.push(x); });
      });
      var out = items.map(function (el, i) {
        var r = el.getBoundingClientRect();
        return { el: el, id: 'ls-' + side + i, s: el.textContent.trim(), x: Math.round(r.left), y: Math.round(r.top), b: boxId(el) };
      });
      var ride = [];
      out.forEach(function (o) {
        // Words that are the same in both languages, in the same place ("Momentum+"), don't change at all
        var twin = was && was.find(function (p) { return p.s === o.s && Math.abs(p.x - o.x) < 2 && Math.abs(p.y + shift(o.b) - o.y) < 3; });
        o.same = !!twin;
        if (twin) twin.same = true;
        else if (Math.abs(shift(o.b)) > 1) ride.push('::view-transition-group(' + o.id + '){--ls-from:' + -shift(o.b) + 'px}');
        name(o.el, twin ? twin.id : o.id, twin ? 'ls-same' : 'ls-' + side);
      });
      blocks.forEach(function (el) { if (idx.has(el)) name(el, 'ls-b' + idx.get(el), el.matches('.btn') ? 'ls-glide' : 'ls-pic'); });
      // a button's arrow slides along as its label gets shorter or longer
      document.querySelectorAll('main .btn').forEach(function (b, i) { var ar = b.querySelector('.btn__ar'); if (ar && blocks.indexOf(b) >= 0) name(ar, 'ls-a' + i, 'ls-glide'); });
      if (was) was.forEach(function (p) { if (!p.same && Math.abs(shift(p.b)) > 1) ride.push('::view-transition-group(' + p.id + '){--ls-to:' + shift(p.b) + 'px}'); });
      if (ride.length) css(ride.join(''));
      return { words: out, boxes: boxes };
    };

    // ---------- leaving ----------
    // What to line the next page up by: the biggest picture on screen, else the highest line of text
    var place = function () {
      if (scrollY < 2) return null;
      if (scrollY + innerHeight > root.scrollHeight - 2) return { end: true };
      var all = structure(), top = navBottom(), best = null, most = innerHeight * innerWidth * 0.08, line = null;
      all.forEach(function (el, i) {
        var r = el.getBoundingClientRect();
        if (r.bottom <= top || r.top >= innerHeight || !r.width) return;
        if (/^(IMG|VIDEO)$/.test(el.tagName)) {
          var a = Math.min(r.width, innerWidth) * (Math.min(r.bottom, innerHeight) - Math.max(r.top, top));
          if (a > most) { most = a; best = { i: i, tag: el.tagName, y: r.top }; }
        } else if (!line && /^(H\d|P|LI|DT|DD|FIGCAPTION)$/.test(el.tagName) && r.top >= top) line = { i: i, tag: el.tagName, y: r.top };
      });
      return best || line || { ratio: scrollY / (root.scrollHeight - innerHeight) };
    };
    var hand = null;
    var leave = function (was) {
      hand = { to: norm(new URL(link().href).pathname), t: Date.now(), hot: hand ? hand.hot : false, xy: hand && hand.xy, at: place(), was: was };
      try { sessionStorage.setItem(GO, JSON.stringify(hand)); } catch (e) {}
    };
    var plain = function (e) { return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey; };
    var opt = null;
    document.addEventListener('click', function (e) {
      var a = link();
      if (!a || !a.contains(e.target) || !plain(e)) return;
      if (hand) { e.preventDefault(); return; }   // already on its way
      opt = optIn();
      // The button stays lit from the press right through to the end of its swap
      hand = { hot: e.detail > 0, xy: [e.clientX, e.clientY] };
      if (hand.hot) a.classList.add('ls-hot');
      root.setAttribute('data-ls-go', '');
      leave();
      setTimeout(back, 8000);   // in case the page never changes
    }, true);
    var back = function () {
      hand = null;
      if (opt) opt.remove();
      opt = null;
      root.removeAttribute('data-ls-go');
      var a = link();
      if (a) a.classList.remove('ls-hot');
      tidy();
    };
    addEventListener('pageswap', function (e) {
      if (!hand || !e.viewTransition) return;
      var l = link();
      if (!still()) name(l, 'ls-btn', 'ls-btn');
      var l2 = label('o');
      leave({ words: l2.words.map(function (o) { return { id: o.id, s: o.s, x: o.x, y: o.y, b: o.b }; }), boxes: l2.boxes });
    });
    addEventListener('pageshow', function (e) { if (e.persisted) back(); });
    // The other page is already fetched on hover (Astro's prefetch); its Chinese font files are too, so
    // the new words arrive in the right typeface
    var warm = false;
    var fetchFonts = function (e) {
      var a = link();
      if (warm || !a || !e.target.closest || !a.contains(e.target)) return;
      warm = true;
      fetch(a.href).then(function (r) { return r.text(); }).then(function (t) {
        new Set(t.match(/\/_astro\/zh-[\w.]+\.woff2/g) || []).forEach(function (u) { fetch(u); });
      }).catch(function () {});
    };
    ['pointerover', 'touchstart', 'focusin'].forEach(function (k) { document.addEventListener(k, fetchFonts, { passive: true }); });

    // ---------- arriving ----------
    var got = null;
    try { got = JSON.parse(sessionStorage.getItem(GO) || 'null'); sessionStorage.removeItem(GO); } catch (e) {}
    if (!got || got.to !== norm(location.pathname) || Date.now() - got.t > 8000) return;
    root.classList.remove('motion', 'intro');
    root.classList.add('ls-in');
    var optArr = optIn();
    // Hold the first paint until the whole page is read, so it can be lined up before it's seen
    var ex = document.createElement('link');
    ex.rel = 'expect'; ex.href = '#contact';
    ex.setAttribute('blocking', 'render');
    document.head.appendChild(ex);

    var line = function () {
      var at = got.at;
      if (!at) return;
      var max = root.scrollHeight - innerHeight, y = scrollY;
      if (at.end) y = max;
      else if (at.ratio) y = at.ratio * max;
      else {
        var el = structure()[at.i];
        if (!el || el.tagName !== at.tag) return;
        y = scrollY + el.getBoundingClientRect().top - at.y;
      }
      scrollTo({ top: y, behavior: 'instant' });
      var nav = document.querySelector('.nav');
      if (nav) nav.classList.toggle('is-top', scrollY < 8);
    };
    // Pictures on screen are drawn with the first frame, not a moment after it
    var pictures = function () {
      document.querySelectorAll('main img').forEach(function (i) {
        var r = i.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) { i.loading = 'eager'; i.decoding = 'sync'; }
      });
    };

    // ---------- the button ----------
    // Built on top of the real icon and taken away when it's done. Runs in every browser, with or
    // without view transitions
    var ZH = { en: [2, 13], zh: [11, 21.5] }, EN = { en: [12.5, 21], zh: [3.5, 12.5] };   // 文 and A on each page (Nav.astro)
    var icon = function (page, which) {
      var s = link().querySelector('svg').cloneNode(true);
      [['.nav__lang-zh', ZH, 'zh'], ['.nav__lang-en', EN, 'en']].forEach(function (g) {
        var t = s.querySelector(g[0]);
        if (which && which !== g[2]) { t.remove(); return; }
        t.setAttribute('x', g[1][page][0]); t.setAttribute('y', g[1][page][1]);
      });
      return s;
    };
    // A spring: how far along at each step, 0 to 1 and a little past on the way (as scripts/spring.ts)
    var spring = function (ms, over, peak) {
      var ln = Math.log(over), d = -ln / Math.hypot(Math.PI, ln), k = Math.sqrt(1 - d * d), w = Math.PI / (peak * k), out = [], N = Math.round(ms / (1000 / 60));
      for (var i = 0; i < N; i++) { var t = ms * i / N, a = w * k * t; out.push(1 - Math.exp(-d * w * t) * (Math.cos(a) + d / k * Math.sin(a))); }
      out.push(1);
      return out;
    };
    var swap = function () {
      var a = link(), zh = root.lang.slice(0, 2) === 'zh', from = zh ? 'en' : 'zh', to = zh ? 'zh' : 'en', dir = zh ? 1 : -1, svg = a.querySelector('svg');
      var tile = document.createElement('span');
      tile.className = 'ls-tile';
      tile.setAttribute('aria-hidden', 'true');
      var sheet = function (cls, inner) { var d = document.createElement('span'); d.className = cls; d.appendChild(inner); tile.appendChild(d); return d; };
      var run = [], K = 22 / 24;   // icon units to px
      var mid = { zh: [5.5, -4], en: [3.9, -4] };   // each character's middle, from where it's drawn
      if (n === 1) {
        // style 1: over the diagonal that runs between the two characters, so 文 lands where A was and
        // A where 文 was. It goes back the way it came
        var f = sheet('ls-face', icon(from)), b = sheet('ls-face', icon(to)), at = spring(460, 0.035, 350);
        var turn = function (off) { return at.map(function (p) {
          var lift = Math.sin(Math.PI * Math.min(1, Math.max(0, p)));
          return { transform: 'perspective(220px) scale(' + (1 + 0.1 * lift).toFixed(4) + ') rotate3d(1, -1, 0, ' + (dir * (180 * p - off)).toFixed(2) + 'deg)' };
        }); };
        run = [f.animate(turn(0), { duration: 460, fill: 'both' }), b.animate(turn(180), { duration: 460, fill: 'both' })];
      } else if (n === 2 || n === 3) {
        var N = 18, sp = spring(480, 0.1, 290);
        run = ['zh', 'en'].map(function (g) {
          var tab = g === 'zh' ? ZH : EN, A = tab[from], B = tab[to], dx = (B[0] - A[0]) * K, dy = (B[1] - A[1]) * K, frames = [];
          var s = sheet('ls-glyph', icon(from, g));
          s.style.transformOrigin = 'calc(50% + ' + ((A[0] + mid[g][0] - 12) * K) + 'px) calc(50% + ' + ((A[1] + mid[g][1] - 12) * K) + 'px)';
          if (n === 2) {
            // style 2: straight through each other. The language you picked passes in front, a little
            // larger; the other ducks behind it
            var lead = g === to;
            if (lead) s.style.zIndex = 1;
            sp.forEach(function (p, i) {
              var h = Math.sin(Math.PI * Math.min(1, Math.max(0, p)));
              frames.push({ transform: 'translate(' + (dx * p).toFixed(2) + 'px,' + (dy * p).toFixed(2) + 'px) scale(' + (lead ? 1 + 0.35 * h : 1 - 0.3 * h).toFixed(3) + ')', opacity: lead ? 1 : 1 - 0.65 * h });
            });
            return s.animate(frames, { duration: 480, fill: 'both' });
          }
          // style 3: half a turn round the middle of the icon
          for (var i = 0; i <= N; i++) {
            var th = Math.PI * i / N, c = (1 - Math.cos(th)) / 2, m = Math.sin(th) / 2;
            frames.push({ transform: 'translate(' + (c * dx + m * dy * dir).toFixed(2) + 'px,' + (c * dy - m * dx * dir).toFixed(2) + 'px)' });
          }
          return s.animate(frames, { duration: 320, easing: 'cubic-bezier(0.3, 0, 0.2, 1)', fill: 'both' });
        });
      } else {
        // style 4: dissolves from one order into the other
        run = [
          sheet('ls-glyph', icon(from)).animate([{ opacity: 1, transform: 'none', filter: 'blur(0)' }, { opacity: 0, transform: 'scale(0.86)', filter: 'blur(1.5px)' }], { duration: 110, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'both' }),
          sheet('ls-glyph', icon(to)).animate([{ opacity: 0, transform: 'scale(0.86)', filter: 'blur(1.5px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 170, delay: 70, easing: 'cubic-bezier(0.2, 0, 0, 1)', fill: 'both' }),
        ];
      }
      svg.style.visibility = 'hidden';
      a.classList.add('ls-busy');
      a.appendChild(tile);
      Promise.all(run.map(function (r) { return r.finished; })).then(function () {
        svg.style.visibility = '';
        tile.remove();
        a.classList.remove('ls-busy');
        cool();
      }, function () {});
      return run;
    };
    // The button goes back to normal: with a mouse, once it next moves (the browser only then knows
    // it's still over the button); on a touch screen, as soon as the swap is done
    var cool = function () {
      var a = link(), off = function () { a.classList.remove('ls-hot'); };
      if (!matchMedia('(hover: hover)').matches) { off(); return; }
      var move = function (e) { if (e.isTrusted) { removeEventListener('pointermove', move); off(); } };
      addEventListener('pointermove', move);
    };

    // The cursor's light (Spotlight.astro) picks up where it was, rather than waiting for the mouse to move
    var light = function () {
      if (got.hot && matchMedia('(hover: hover)').matches) dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', clientX: got.xy[0], clientY: got.xy[1] }));
    };
    document.addEventListener('DOMContentLoaded', light, { once: true });

    var done = false;
    var arrive = function (vt) {
      if (done) return;
      done = true;
      root.setAttribute('data-ls-run', '');
      var a = link();
      if (!a) return;
      if (got.hot) a.classList.add('ls-hot'); else a.focus({ preventScroll: true });
      line();
      pictures();
      var over = function () { root.removeAttribute('data-ls-run'); optArr.remove(); ex.remove(); tidy(); };
      if (still()) {
        root.classList.add('ls-calm');
        cool();
        var end = function () { root.classList.remove('ls-calm'); over(); };
        if (vt) vt.finished.then(end, end); else end();
        return;
      }
      root.classList.toggle('ls-back', root.lang.slice(0, 2) !== 'zh');
      var run = swap();
      if (!vt) {
        // No view transitions: the words on screen fade in where they are
        texts().forEach(function (el) { el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: 'ease-out' }); });
        over();
        return;
      }
      name(a, 'ls-btn', 'ls-btn');
      var was = got.was || { words: [], boxes: {} }, now = label('n', was).words;
      if (n === 2) {
        // style 2: from the top of the page down, the whole board turns in under half a second
        var turned = was.words.filter(function (p) { return !p.same; }).concat(now.filter(function (o) { return !o.same; }));
        var ys = Array.from(new Set(turned.map(function (o) { return Math.round(o.y / 12); }))).sort(function (p, q) { return p - q; });
        var gap = Math.min(24, 140 / Math.max(1, ys.length - 1));
        css(turned.map(function (o) {
          var d = Math.round(ys.indexOf(Math.round(o.y / 12)) * gap) + (o.el ? 90 : 0);   // the old line is mostly gone before the new one lands
          return '::view-transition-' + (o.el ? 'new' : 'old') + '(' + o.id + '){animation-delay:' + d + 'ms!important}';
        }).join(''));
      }
      if (n === 3) {
        // style 3: the wave starts from the middle of the button and reaches the furthest corner
        var r = a.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
        var far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 160;
        css('html{--ls-x:' + x + 'px;--ls-y:' + y + 'px;--ls-far:' + Math.round(far) + 'px}');
        var glow = document.createElement('div');
        glow.className = 'ls-wave';
        document.body.appendChild(glow);
        undo.push(function () { glow.remove(); });
      }
      // If the new page's fonts are still on their way, wait for them (a quarter of a second at most)
      vt.ready.then(function () {
        if (document.fonts.status === 'loaded') return;
        var held = document.getAnimations().filter(function (k) { return run.indexOf(k) >= 0 || (k.effect && /^::view/.test(k.effect.pseudoElement || '')); });
        held.forEach(function (k) { k.pause(); });
        Promise.race([document.fonts.ready, new Promise(function (go) { setTimeout(go, 250); })]).then(function () { held.forEach(function (k) { k.play(); }); });
      }, function () {});
      vt.finished.then(over, over);
    };
    if ('onpagereveal' in window) addEventListener('pagereveal', function (e) { arrive(e.viewTransition); }, { once: true });
    else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { arrive(null); }, { once: true });
    else arrive(null);
  } catch (e) {}
})();
