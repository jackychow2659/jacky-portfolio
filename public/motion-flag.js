// Turns on the motion system before the page paints, so content can start hidden
// and be built in. Phones and desktop alike, never when the visitor has asked for reduced motion.
// Add ?motiondebug to the address to see an on-screen readout if anything goes wrong.
// If the motion script hasn't taken over once the page's scripts have run (or within 6s on a slow
// connection), everything is shown as normal.
(function () {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var root = document.documentElement;
    root.classList.add('motion');
    // The site's scripts always run before DOMContentLoaded, so if motion isn't ready by then
    // something failed and the page is shown as normal. On a very slow connection the page isn't
    // kept hidden for more than 6s waiting for them.
    var give = function () { if (!root.classList.contains('motion-ready')) root.classList.remove('motion'); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', give, { once: true });
    else give();
    setTimeout(give, 6000);
  } catch (e) {}
})();
