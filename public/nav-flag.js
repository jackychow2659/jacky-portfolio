// TEST (21 Dec), chosen per browser tab: ?reveal=words tries the word-by-word text reveal
// (Motion.astro), ?press=tint darkens pressed tiles in their own colour. ?reveal=0 / ?press=0 go back
(function () {
  try {
    var v = new URLSearchParams(location.search).get('reveal');
    if (v === 'words') sessionStorage.setItem('try:reveal', v);
    else if (v !== null) sessionStorage.removeItem('try:reveal');
    if (sessionStorage.getItem('try:reveal') === 'words') document.documentElement.classList.add('reveal-words');
    var pr = new URLSearchParams(location.search).get('press');
    if (pr === 'tint') sessionStorage.setItem('try:press', pr);
    else if (pr !== null) sessionStorage.removeItem('try:press');
    if (sessionStorage.getItem('try:press') === 'tint') document.documentElement.classList.add('press-tint');
  } catch (e) {}
})();
