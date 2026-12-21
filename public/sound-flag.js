// Sound (21 Dec): on by default; the nav's speaker button turns it off and the choice is kept
// (localStorage "sound"). Set before the page paints so the button shows the right icon
(function () {
  try { if (localStorage.getItem('sound') === 'off') document.documentElement.classList.add('sound-off'); } catch (e) {}
})();
