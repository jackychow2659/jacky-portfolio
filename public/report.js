// Tells the site (api/report.js, which writes it to the Vercel logs) what happened in this browser:
// - any script error or failed file, as it happens
// - once per page view, a short summary: browser size, reduced motion, whether the page's motion
//   ran or fell back, whether the page change transition ran, and how many errors there were
// Only on the live site (api/report.js turns away anything else). Loaded first thing in the head so it can see early failures.
(function () {
  try {
    if (!/(^|\.)jackychowdesign\.com$/.test(location.hostname) && !/[?&]report\b/.test(location.search)) return;
    var root = document.documentElement;
    var errors = 0, sent = 0, transition = 'none';
    var send = function (data) {
      if (sent > 20) return;
      sent++;
      data.path = location.pathname;
      var body = JSON.stringify(data);
      try {
        if (navigator.sendBeacon && navigator.sendBeacon('/api/report', body)) return;
      } catch (e) {}
      try { fetch('/api/report', { method: 'POST', body: body, keepalive: true }); } catch (e) {}
    };
    window.__report = send;
    window.addEventListener('error', function (e) {
      errors++;
      var el = e.target;
      if (el && el !== window && (el.src || el.href)) {
        // Vercel's own analytics script is often blocked by ad blockers: not a site problem
        if (/\/_vercel\//.test(String(el.src || el.href))) { errors--; return; }
        send({ t: 'error', kind: 'file', file: String(el.src || el.href).replace(location.origin, ''), tag: el.tagName });
      } else {
        send({ t: 'error', kind: 'script', msg: String(e.message || '').slice(0, 300), at: String(e.filename || '').replace(location.origin, '') + ':' + e.lineno + ':' + e.colno, stack: String((e.error && e.error.stack) || '').slice(0, 800) });
      }
    }, true);
    window.addEventListener('unhandledrejection', function (e) {
      var r = e.reason;
      // A page change animation cut short (often on purpose) isn't an error
      if (r && r.name !== 'TypeError' && /transition/i.test(String(r.message || ''))) return;
      errors++;
      send({ t: 'error', kind: 'promise', msg: String((r && r.message) || r).slice(0, 300), stack: String((r && r.stack) || '').slice(0, 800) });
    });
    window.addEventListener('pagereveal', function (e) { transition = e.viewTransition ? 'ran' : 'none'; }, { once: true });
    var summary = function () {
      var c = root.classList;
      send({
        t: 'page',
        w: window.innerWidth, h: window.innerHeight,
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        motion: c.contains('motion-ready') ? (c.contains('motion-calm') ? 'fades' : 'full') : (c.contains('motion') ? 'waiting' : 'off'),
        journey: c.contains('journey'),
        transition: transition,
        transitionsSupported: typeof window.PageRevealEvent !== 'undefined',
        errors: errors,
      });
    };
    var arm = function () { setTimeout(summary, 4000); };
    if (document.readyState === 'complete') arm(); else window.addEventListener('load', arm, { once: true });
  } catch (e) {}
})();
