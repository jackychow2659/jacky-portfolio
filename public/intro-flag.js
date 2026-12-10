// Landing page logo reveal: decides before the page paints whether the intro plays.
// Once per browsing session, never with reduced motion. The intro itself is in Intro.astro.
(function () {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.sessionStorage.getItem('introSeen') === '1') return;
    var root = document.documentElement;
    root.classList.add('intro');
    // Safety net: if the intro script hasn't run within 3s, show the site
    setTimeout(function () { if (!root.classList.contains('intro-running')) root.classList.remove('intro'); }, 3000);
  } catch (e) {}
})();
