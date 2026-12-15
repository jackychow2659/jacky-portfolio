// Shared site data. Edit here to change links, project labels or the Other Work rows.

export const links = {
  linkedin: 'https://www.linkedin.com/in/jackychowdesigns/',
  behance: 'https://www.behance.net/jackychowdesigns',
  email: 'jackychow2659@gmail.com',
  cv: '/Jacky-Chow-CV-2026.pdf',
  portfolio: '/Jacky-Chow-Portfolio-2026.pdf',
  cvZh: '/Jacky-Chow-CV-2026-ZH.pdf',
  portfolioZh: '/Jacky-Chow-Portfolio-2026-ZH.pdf',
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
    landingLabel: '#999999',   // the site's grey: #797979 read too faint on the band (3.5:1)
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
    landingLabel: '#DCE7FB',   // a pale blue: the navy read too dark once the text sits on the band's shade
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
    id: 'pbtech',
    title: 'PB Tech Redesign',
    category: 'Web',
    link: 'https://www.behance.net/gallery/183216145/PB-Tech-Redesign',
    button: 'View on Behance',
    height: 335.86,
    rows: [
      [
        ow('shared-other-pbtech-01', 'PB Tech homepage redesign on a laptop, with Latest Promotions cards under an Apple Watch banner', 505.1),
        ow('shared-other-pbtech-02', 'Redesigned video cards category page flowing out of a laptop as a long scrolling print', 447.8),
        ow('shared-other-pbtech-03', 'PB Tech compared with four other tech retailers, beside before and after versions of its promotion, category and product cards', 475.1),
      ],
    ],
  },
  {
    id: 'rmit',
    title: 'RMIT Artist Alley',
    category: 'Web',
    height: 359.82,
    rows: [
      [
        ow('shared-other-rmit-01', 'Artist Alley website pages with solo artist profiles, the Our Artist list and event details', 465.6),
        ow('shared-other-rmit-02', 'Laptop showing the GMAS x MAAA Artist Alley website header', 490.9),
        ow('shared-other-rmit-03', 'Artist Alley website on a laptop, with artist profiles laid over their artwork', 471.5),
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
