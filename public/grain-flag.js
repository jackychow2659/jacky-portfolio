// Preview switch for the grainy gradient background (mobile only, see global.css).
// Open any page with ?grain to turn it on for this visit, ?nograin to turn it off.
(function () {
  try {
    var q = location.search, s = window.sessionStorage;
    if (/[?&]grain\b/.test(q)) s.setItem('grain', '1');
    if (/[?&]nograin\b/.test(q)) s.removeItem('grain');
    if (s.getItem('grain') === '1') document.documentElement.classList.add('grain');
  } catch (e) {}
})();
