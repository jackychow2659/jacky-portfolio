// srcset for pictures with a phone-size copy (scripts/phone-images.mjs); nothing for the rest
import list from './phone-images.json';
export const srcset = (src: string, desktop = '638px') => {
  const width = (list as Record<string, number>)[src];
  return width ? { srcset: `${src.replace('.webp', '-m.webp')} ${width > 2000 ? 1280 : 1080}w, ${src} ${width}w`, sizes: `(max-width: 900px) calc(100vw - 48px), ${desktop}` } : {};
};
