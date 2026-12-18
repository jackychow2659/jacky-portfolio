// Landing page logo reveal: decides before the page paints whether the intro plays.
// Once per browsing session, never with reduced motion. The intro itself is in Intro.astro.
(function () {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var root = document.documentElement;
    // MOCKUPS ?intro=zoom|slice|curtain|sweep|cube|blur|drop (IntroMocks.astro): play that take
    // instead, on every load while it's set; ?intro=0 back to the real intro
    var MOCKS = ['zoom', 'slice', 'curtain', 'sweep', 'cube', 'blur', 'drop', 'droppaper', 'dropdark'];
    var q = new URLSearchParams(location.search).get('intro');
    if (q && MOCKS.indexOf(q) >= 0) window.sessionStorage.setItem('flag:intro', q);
    else if (q) window.sessionStorage.removeItem('flag:intro');
    var mock = window.sessionStorage.getItem('flag:intro');
    if (mock && MOCKS.indexOf(mock) >= 0) {
      root.classList.add('intro', 'intro-mock');
      root.setAttribute('data-intro', mock);
    } else {
      if (window.sessionStorage.getItem('introSeen') === '1') return;
      root.classList.add('intro');
    }
    // Safety net: if the intro script hasn't run within 3s, show the site
    setTimeout(function () { if (!root.classList.contains('intro-running')) root.classList.remove('intro'); }, 3000);
  } catch (e) {}
})();
