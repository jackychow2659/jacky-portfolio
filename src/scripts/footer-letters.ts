// MOCKUP (?footer=letters): the four project images load the first time a mouse reaches the word,
// so phones (and visitors who never point at it) don't download them.
export function init() {
  const word = document.querySelector<SVGSVGElement>('.ft-letters__word');
  if (!word || !matchMedia('(hover: hover)').matches) return;
  word.addEventListener('pointerenter', () => {
    word.querySelectorAll<SVGImageElement>('.ft-letters__img[data-src]').forEach((img) => img.setAttribute('href', img.dataset.src!));
  }, { once: true });
}
