// Turns on the mobile motion system before the page paints, so content can start hidden
// and be built in. Phones only, and never when the visitor has asked for reduced motion.
// Add ?motiondebug to the address to see an on-screen readout if anything goes wrong.
// If the motion script hasn't taken over within 2.5s, everything is shown as normal.
(function () {
  try {
    if (!window.matchMedia('(max-width: 900px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var root = document.documentElement;
    root.classList.add('motion');
    setTimeout(function () {
      if (!root.classList.contains('motion-ready')) root.classList.remove('motion');
    }, 2500);
  } catch (e) {}
})();
