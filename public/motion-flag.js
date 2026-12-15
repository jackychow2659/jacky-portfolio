// Turns on the motion system before the page paints, so content can start hidden
// and be built in. Phones and desktop alike. With reduced motion, parts only fade in.
// Add ?motiondebug to the address to see an on-screen readout if anything goes wrong.
// If the motion script hasn't taken over once the page's scripts have run (or within 6s on a slow
// connection), everything is shown as normal.
(function () {
  try {
    var root = document.documentElement;
    root.classList.add('motion');
    // Reduced motion: the same order of things appearing, but each part simply fades in, with no
    // movement, drawing, typing or cursors (Motion.astro)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('motion-calm');
    // The site's scripts always run before DOMContentLoaded, so if motion isn't ready by then
    // something failed and the page is shown as normal. On a very slow connection the page isn't
    // kept hidden for more than 6s waiting for them.
    var give = function () { if (!root.classList.contains('motion-ready')) root.classList.remove('motion'); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', give, { once: true });
    else give();
    setTimeout(give, 6000);
  } catch (e) {}
})();
