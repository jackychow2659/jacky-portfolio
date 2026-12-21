// TEST takes (21 Dec), chosen per browser tab: ?nav=split for the split nav (Nav.astro), and
// ?reveal=words for the word-by-word text reveal (Motion.astro). ?nav=0 / ?reveal=0 go back
(function () {
  try {
    var q = new URLSearchParams(location.search), root = document.documentElement;
    [['nav', 'split', 'nav-split'], ['reveal', 'words', 'reveal-words']].forEach(function (t) {
      var v = q.get(t[0]);
      if (v === t[1]) sessionStorage.setItem('try:' + t[0], v);
      else if (v !== null) sessionStorage.removeItem('try:' + t[0]);
      if (sessionStorage.getItem('try:' + t[0]) === t[1]) root.classList.add(t[2]);
    });
  } catch (e) {}
})();
