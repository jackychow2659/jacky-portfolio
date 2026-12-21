// Nav and text reveal, chosen per browser tab (21 Dec). The split nav is the default; ?nav=classic
// shows the old single bar (Nav.astro). ?reveal=words tries the word-by-word text reveal
// (Motion.astro, TEST). ?nav=0 / ?reveal=0 go back to the defaults
(function () {
  try {
    var q = new URLSearchParams(location.search), root = document.documentElement;
    var keep = function (k, ok) {
      var v = q.get(k);
      if (ok.indexOf(v) >= 0) sessionStorage.setItem('try:' + k, v);
      else if (v !== null) sessionStorage.removeItem('try:' + k);
      return sessionStorage.getItem('try:' + k);
    };
    if (keep('nav', ['classic']) !== 'classic') root.classList.add('nav-split');
    if (keep('reveal', ['words']) === 'words') root.classList.add('reveal-words');
  } catch (e) { document.documentElement.classList.add('nav-split'); }
})();
