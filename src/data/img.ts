// srcset for pictures with a phone-size copy (scripts/phone-images.mjs); nothing for the rest
import list from './phone-images.json';
export const srcset = (src: string, desktop = '638px') => {
  const width = (list as Record<string, number>)[src];
  return width ? { srcset: `${src.replace('.webp', '-m.webp')} 1080w, ${src} ${width}w`, sizes: `(max-width: 900px) calc(100vw - 48px), ${desktop}` } : {};
};
