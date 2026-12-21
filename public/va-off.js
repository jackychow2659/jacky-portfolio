// Vercel Analytics: leave out Jacky's own visits. Open any page with ?notrack=1 once on each of his
// browsers (?notrack=0 turns counting back on). The Analytics component in Base.astro reads
// window.webAnalyticsBeforeSend; returning null drops the event
(function () {
  try {
    var q = new URLSearchParams(location.search).get('notrack');
    if (q === '1') localStorage.setItem('va-disable', '1');
    if (q === '0') localStorage.removeItem('va-disable');
  } catch (e) {}
  window.webAnalyticsBeforeSend = function (ev) {
    try { if (localStorage.getItem('va-disable') === '1') return null; } catch (e) {}
    return ev;
  };
})();
