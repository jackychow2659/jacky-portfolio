// Short films (26 Dec), kept here and not in the CMS: saving there would drop what it doesn't know.
// More Projects films are matched by the project's English title.
import type { Clip } from './types';
export type Film = Clip & { labelZh: string };
const size = { width: 1600, height: 900 };
export const films: Record<string, Film> = {
  'Type Specimen': {
    src: '/videos/films/thin-to-bold.mp4', poster: '/videos/films/thin-to-bold.webp', ...size,
    label: 'Film of the type specimen: the name Newsreader grows from its thinnest weight to its boldest, then the letters land on the printed booklet',
    labelZh: '字体样本短片：Newsreader 这个名字从最细的字重变到最粗，然后字母落在印刷的小册子上',
  },
};
