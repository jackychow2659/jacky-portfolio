// More Projects pictures are held back until someone is near them (28 Dec). loading="lazy" isn't
// enough on its own: on a slow connection Chrome fetches lazy pictures from several screens away, so
// all of them came down with the top of the page. The real address waits in data-src until fetchHeld
export const fetchHeld = (imgs: Iterable<HTMLImageElement>) => {
  for (const img of imgs) {
    const { src, srcset } = img.dataset;
    if (!src) continue;
    img.loading = 'eager';
    if (srcset) img.srcset = srcset;
    img.src = src;
    delete img.dataset.src;
    delete img.dataset.srcset;
  }
};
