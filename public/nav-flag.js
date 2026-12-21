// TEST (21 Dec), chosen per browser tab: ?reveal=words tries the word-by-word text reveal
// (Motion.astro). ?reveal=0 goes back
(function () {
  try {
    var v = new URLSearchParams(location.search).get('reveal');
    if (v === 'words') sessionStorage.setItem('try:reveal', v);
    else if (v !== null) sessionStorage.removeItem('try:reveal');
    if (sessionStorage.getItem('try:reveal') === 'words') document.documentElement.classList.add('reveal-words');
  } catch (e) {}
})();
