// Sound (21 Dec): off by default and only on touch screens (none on desktop); the nav's speaker
// button turns it on and the choice is kept (localStorage "sound"). Set before the page paints so
// the button shows the right icon
(function () {
  try { if (localStorage.getItem('sound') === 'on' && matchMedia('(hover: none)').matches) document.documentElement.classList.add('sound-on'); } catch (e) {}
})();
