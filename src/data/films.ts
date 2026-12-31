// Short films (26 Dec), kept here and not in the CMS: saving there would drop what it doesn't know.
// More Projects films are matched by the project's English title.
import type { Clip } from './types';
export type Film = Clip & { labelZh: string };
const size = { width: 1600, height: 900 };
export const films: Record<string, Film> = {
  'RMIT Artist Alley': {
    src: '/videos/films/one-colour.mp4', phone: '/videos/films/one-colour-phone.mp4', poster: '/videos/films/one-colour.webp', ...size,
    label: "Film of the Artist Alley redesign: one artist's colour leads from the title to their page, their table on the floor plan and their line on the timetable, then to the phone layout",
    labelZh: 'Artist Alley 重新设计短片：跟随一位艺术家的颜色，从大标题到个人页、平面图上的桌子和时间表上的线，最后是手机版',
  },
  'Type Specimen': {
    src: '/videos/films/thin-to-bold.mp4', phone: '/videos/films/thin-to-bold-phone.mp4', poster: '/videos/films/thin-to-bold.webp', ...size,
    label: 'Film of the type specimen: the name Newsreader grows from its thinnest weight to its boldest, then the letters land on the printed booklet',
    labelZh: '字体样本短片：Newsreader 这个名字从最细的字重变到最粗，然后字母落在印刷的小册子上',
  },
};
