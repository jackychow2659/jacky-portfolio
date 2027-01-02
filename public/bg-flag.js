// Desktop background (Background.astro): runs before the page paints.
(function () {
  try {
    var root = document.documentElement;
    // The size of one screen pixel, so each grain dot lands on exactly one
    var px = function () { root.style.setProperty('--px', 1 / (window.devicePixelRatio || 1)); };
    px();
    window.addEventListener('resize', px);
    // The gradient is light until the grain covers it, so it waits for the grain. Phones never fetch
    // it, unless the window gets wide later (a tablet turned round, a window made bigger)
    var wide = window.matchMedia('(min-width: 901px)');
    var load = function () {
      if (!wide.matches) return;
      wide.removeEventListener('change', load);
      var grain = new Image();
      var ready = function () { root.classList.add('bg-ready'); };
      grain.onload = ready;
      grain.src = '/bg-grain.webp';
      if (grain.complete && grain.naturalWidth) ready();
    };
    wide.addEventListener('change', load);
    load();
  } catch (e) { /* the page keeps its plain dark background */ }
})();
