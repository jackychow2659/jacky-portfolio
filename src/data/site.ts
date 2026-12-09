// Shared site data. Edit here to change links, project labels or the Other Work rows.

export const links = {
  linkedin: 'https://www.linkedin.com/in/jackychowdesigns/',
  behance: 'https://www.behance.net/jackychowdesigns',
  email: 'jackychow2659@gmail.com',
  cv: '/Jacky-Chow-CV-2026.pdf',
};

export interface Project {
  slug: string;
  title: string;
  label: string;
  /** Label colour on the Landing card (from Figma). */
  landingLabel: string;
  /** Band background colour, shown while the image loads. */
  bandColour: string;
  alt: string;
}

export const projects: Project[] = [
  {
    slug: 'momentum',
    title: 'Momentum+',
    label: 'Branding & Web',
    landingLabel: '#797979',
    bandColour: '#252727',
    alt: 'Momentum+ website shown on a laptop and a phone, next to the Momentum+ plus mark',
  },
  {
    slug: 'campus-culture',
    title: 'Campus Culture',
    label: 'Web & Graphics',
    landingLabel: '#3BFBF7',
    bandColour: '#089996',
    alt: 'Campus Culture website on a laptop, next to the Campus Culture logo',
  },
  {
    slug: 'artikulate',
    title: 'ARtikulate',
    label: 'Brand Identity & App Design',
    landingLabel: '#0D2B61',
    bandColour: '#6796EB',
    alt: 'Three ARtikulate app screens on phones, next to the ARtikulate speech bubble logo',
  },
  {
    slug: 'personal-website',
    title: 'Personal Website',
    label: 'Web',
    landingLabel: '#DDDDDD',
    bandColour: '#2F2F2F',
    alt: 'This portfolio website shown on two laptops',
  },
];

export interface OtherWorkImage { src: string; alt: string; width: number }
export interface OtherWork {
  /** Key for the Chinese text in src/i18n/zh.txt. */
  id: string;
  title: string;
  category: string;
  /** Leave out link and button for a project with nothing live to link to. */
  link?: string;
  button?: string;
  /** Row height in px at desktop width. */
  height: number;
  /** Rows of images, left to right. Widths are from Figma (1428px of image space per row). */
  rows: OtherWorkImage[][];
}

const ow = (name: string, alt: string, width: number): OtherWorkImage => ({
  src: `/images/other-work/${name}.webp`,
  alt,
  width,
});

export const otherWork: OtherWork[] = [
  {
    id: 'easywell',
    title: 'Easy Well Life',
    category: 'Graphics',
    link: 'https://easywelllife.com/',
    button: 'View Live Site',
    height: 339,
    rows: [
      [
        ow('shared-other-easywell-01', 'Easy Well Life social posts for the propolis and manuka honey lozenges', 356),
        ow('shared-other-easywell-02', 'Voice of Angel lozenge pouch photographed among green leaves', 716),
        ow('shared-other-easywell-03', 'Orange product graphic with the lozenge pouch inside a hexagon', 356),
      ],
      [
        ow('shared-other-easywell-04', 'Lozenge promotion printed on a curved paper mockup coming out of a laptop', 536),
        ow('shared-other-easywell-05', 'Hand holding the Voice of Angel pouch against a grey wall with illustrated bees', 536),
        ow('shared-other-easywell-06', 'Korean language lozenge promotion on a curved print mockup', 356),
      ],
    ],
  },
  {
    id: 'noritake',
    title: 'Noritake Poster',
    category: 'Poster',
    link: 'https://www.behance.net/gallery/259049319/Noritake-Poster',
    button: 'View on Behance',
    height: 365.33,
    rows: [
      [
        ow('shared-other-noritake-01', 'Comic panel layout telling Noritake’s career from the 1970s to 2020', 537),
        ow('shared-other-noritake-02', 'Life of Noritake timeline poster in black line illustration', 537),
        ow('shared-other-noritake-03', 'Line illustration of a figure reading a book', 354),
      ],
    ],
  },
  {
    id: 'type-specimen',
    title: 'Type Specimen',
    category: 'Graphics',
    link: 'https://www.behance.net/gallery/160234249/Newsreader-type-specimen',
    button: 'View on Behance',
    height: 365.33,
    rows: [
      [
        ow('shared-other-type-specimen-01', 'Black Newsreader type specimen booklet cover', 367),
        ow('shared-other-type-specimen-05', 'Newsreader specimen open to the contents page', 354),
        ow('shared-other-type-specimen-04', 'Newsreader specimen spread showing letter anatomy', 354),
        ow('shared-other-type-specimen-02', 'Newsreader specimen spread crediting the typeface’s creators', 353),
      ],
    ],
  },
  {
    id: 'eatful',
    title: 'Eatful',
    category: 'Branding',
    link: 'https://www.behance.net/gallery/160795795/Eatful-Chinese-Eatery',
    button: 'View on Behance',
    height: 365.33,
    rows: [
      [
        ow('shared-other-eatful-01', 'Eatful menu printed on dark paper', 325),
        ow('shared-other-eatful-02', 'Scattered Eatful business cards in black and red', 598),
        ow('shared-other-eatful-03', 'Eatful website header reading A Modern Twist on Classics', 505),
      ],
    ],
  },
];
