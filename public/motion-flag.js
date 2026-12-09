// Turns on the mobile motion system before the page paints, so content can start hidden
// and be built in. Phones only, and never when the visitor has asked for reduced motion.
// TESTING: only active when the address has ?motion (or ?motiondebug) while a Safari bug is fixed.
// If the motion script hasn't taken over within 2.5s, everything is shown as normal.
(function () {
  try {
    if (!/[?&]motion(debug)?\b/.test(location.search)) return;
    if (!window.matchMedia('(max-width: 900px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var root = document.documentElement;
    root.classList.add('motion');
    setTimeout(function () {
      if (!root.classList.contains('motion-ready')) root.classList.remove('motion');
    }, 2500);
  } catch (e) {}
})();
