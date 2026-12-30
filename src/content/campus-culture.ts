import type { CaseStudyBody, Img } from '../data/types';
import { drawn } from '../data/drawn';

const img = (name: string, alt: string, extra: Partial<Img> = {}): Img => ({ src: `/images/campus-culture/campus-culture-${name}.webp`, alt, ...extra });

const study: CaseStudyBody = {
  slug: 'campus-culture',
  role: 'Web Design Lead & Graphic Designer',
  hero: img('01-hero', 'Campus Culture website on a laptop, next to the Campus Culture logo'),
  heroBg: '#58D4D1',
  heroWhiteText: true,
  heroShade: 0.45,   // white text on the band colour alone measured under 4.5:1
  seoDescription: 'Case study: brand identity, spec sheet and website design for Campus Culture, a student app startup for NZ and Australian campuses.',
  roleText: [
    'I came on as Graphic Design Lead and later extended into UX/UI. I built out the brand identity and directed the graphic design side. I also wireframed the website through weekly sessions with the founder, Ethan.',
  ],
  chapters: [
    { name: 'Brand Identity', nameZh: '品牌识别' },
    { name: 'Website & Design System', nameZh: '网站与设计系统' },
  ],
  roleTable: [
    ['Role', 'Web Design Lead & Graphic Designer'],
    ['Outcome', 'Live in beta, with a brand spec sheet'],
    ['Team', 'Ethan (founder) and a second designer'],
    ['Responsibilities', 'Brand Identity, Design System, Website Wireframing'],
    ['Timeline', 'About\u00a06\u00a0months\u00a0to\u00a0beta, 2026\u00a0-\u00a0Present'],
  ],
  finished: [
    img('17-hifi-2', 'Close-up of a laptop showing the Campus Culture landing page'),
    img('10-mocked-up-3', 'Phone showing a Campus Culture post on a teal background'),
  ],
  sections: [
    {
      title: 'Brand Identity',
      blocks: [
        {
          type: 'media', side: 'left',
          img: img('02-scattered', 'Two Campus Culture Instagram grids showing posts with Blob in different styles'),
          heading: 'Scattered, Not Systematic',
          text: ['Blob exists as a vessel for the brand, meant to carry community, friendliness and reliability into everything Campus Culture makes. When I came on, that purpose was already there, but the execution wasn\'t. Blob was being added onto assets rather than built into them. The real challenge was working out how to manipulate different media formats (posts, stories, print) so Blob felt native to each one rather than pasted on top. On top of that, the palette carried a yellow that didn\'t fit the identity, and there was nothing to guide any of these decisions beyond a spec sheet that existed in name only.'],
        },
        {
          type: 'media', side: 'right',
          img: img('03-directing-before-after', 'White post with a plain Blob before the spec sheet, next to a teal post with orange shapes after it'),
          heading: 'Directing Without a Document',
          text: ['I was also directing a second designer, briefing her work and reviewing it, without anything shared between us to point to. I led the visual identity while also working on the website, so my own output naturally stayed consistent with itself. Hers had no reason to match mine without something we both worked from. It was not a skill gap. It was a coordination gap.'],
        },
        {
          type: 'images',
          imgs: [
            img('04-spec-sheet', 'Instagram post style guide with type usage, colours, logo and Blob usage'),
            img('05-blob-library', 'Library of Blob characters with different expressions'),
          ],
        },
        { type: 'h2', text: 'Making It Cohere' },
        { type: 'p', text: ['I redid the spec sheet to match the direction we were heading toward. A colour palette labelled by role. A type scale. Core components. A texture library. The Blob library organised by expression. One of the rules to come out of it was a shape-based contrasting background, using blob shapes, circles or stars behind text or Blob to create visual separation.'] },
        { type: 'h2', text: 'Consistent, Not Uniform' },
        {
          type: 'images',
          imgs: [
            img('06-consistent-before', 'Before the spec: three posts in different styles, labelled Before, Mine and Second Designer'),
            img('07-consistent-after', 'After the spec: my post next to a post by the second designer'),
          ],
          captions: ['Before', 'After'],
        },
        { type: 'p', text: ['Before the spec, her posts were flat and mismatched against mine, two visibly different design voices under one brand. After it, you can still tell who designed what, but the work now reads as one consistent identity.'] },
        { type: 'h2', text: 'Mocked-Up Content' },
        {
          type: 'images',
          imgs: [
            img('08-mocked-up-1', 'Campus Culture posts shown on a phone and floating panels'),
            img('09-mocked-up-2', 'Three Campus Culture Instagram posts side by side'),
            img('11-mocked-up-4', 'Phones showing a Campus Culture post titled 3 Uni Survival Tips'),
          ],
        },
        {
          type: 'criteria',
          title: 'Where the Brand Stands',
          centerTitle: true,
          items: [
            { title: 'Applied, Not Just Filed', text: 'The spec sheet exists now, but the work ahead is applying it actively, not just having it on file. Consistency has to be built through use, not assumed from documentation alone.' },
            { title: 'Next Steps', text: 'New Blobs will be created using the established formula, building on the current library rather than starting fresh each time, so the character grows more accurate and controlled as it expands.' },
            { title: 'A Spec for Non-Designers', text: 'I built the sheet so a non-designer like Ethan could use it without me. He hasn\'t had to yet, so that part is still untested.' },
          ],
        },
      ],
    },
    {
      title: 'Website & Design System',
      blocks: [
        {
          type: 'media', side: 'left',
          img: drawn('spec', 'Ethan\'s spec for one page, all in words: the heading, the supporting copy and the buttons, with seven PDFs attached', {
            title: 'A page spec from Ethan', foot: 'With seven PDFs attached',
            k1: 'Heading', v1: 'Keep Your Campus Community in the Loop',
            k2: 'Supporting copy', v2: 'Share important updates, opportunities and information with students at your university through Campus Culture.',
            k3: 'Buttons', v3: 'Post an Announcement and Manage Announcements, with a smaller Register Your Organisation option.',
          }),
          heading: 'Written, Not Designed',
          text: ['Ethan generated the page specs for Partnerships, Waitlist and Club Partnerships as text, section by section. He knows the platform, but not design, so the only context I had for each page was a text-based description of what he wanted.'],
        },
        {
          type: 'media', side: 'right',
          img: img('13-written-script', 'Original Campus Culture homepage next to the updated one, which adds a fuller menu and a beta banner with Blob'),
          heading: 'Built From a Written Script',
          text: ['Working from Ethan\'s specs meant more than executing someone else\'s plan. I had to catch structural problems he could not see, like the duplicate buttons and the overwhelming information density, while also building toward a different strategy than the one his specs assumed. He had written a text-only funnel to the app. I believed the website needed to be a destination in its own right. Making that case meant translating his intent into something buildable, without simply overriding it.'],
        },
        { type: 'h2', text: 'Changing Format, Not Formula' },
        {
          type: 'images',
          imgs: [
            img('14-format-original', 'Original Campus Culture design system with colours, typography, spacing, icons, components and cards'),
            img('15-format-redesign', 'Redesigned Campus Culture design system with colours, typography, components, icons and states'),
          ],
          captions: ['Before', 'After'],
        },
        {
          type: 'cols',
          cols: [
            { text: ['Competitor analysis on Circula, MyUniClub, Quad and Campusverse showed all four were app-first, treating their websites as advertisements funnelling users toward the app. I argued Campus Culture\'s website should double as a hub instead, building app functions like club pages, following clubs, and news feeds directly into the site. Ethan agreed and rewrote the site script around it.'] },
            { text: ['Long subsections, mostly ones that would have needed a lot of skimming, were compressed into clickable media cards. Content that used to live on a separate linked page now sits as a card that navigates through to it.'] },
          ],
        },
        { type: 'h2', text: 'High Fidelity Prototypes' },
        {
          type: 'images',
          imgs: [
            img('16-hifi-1', 'Laptop on a dark desk showing the Campus Culture website'),
            img('18-hifi-3', 'Laptop on a white desk showing the Campus Culture careers page'),
            img('19-hifi-4', 'Campus Culture careers page on a long curved sheet running from a laptop over a dark block'),
          ],
        },
        {
          type: 'criteria',
          title: 'Where the Website Stands',
          centerTitle: true,
          items: [
            { title: 'Live, Tested Internally', text: 'The website is live in beta. Testing so far has been internal, focused mainly on visual design and user experience.' },
            { title: 'Next Steps', text: 'The next step is a full launch out of beta, then running real testing against it, specifically A/B testing this version against the old site to see which one actually performs better.' },
            { title: 'A Spec Is a Starting Point', text: 'The real lesson was that a written spec is a starting point, not a ceiling. Ethan\'s specs told me what he wanted, but the work was in finding what the site actually needed and making that case in a way he could agree with.' },
          ],
        },
        { type: 'callout', title: 'The Takeaway', text: ['Before the spec sheet, Blob was decoration. Now he forms the basis of the format he\'s used in.'] },
      ],
    },
  ],
};

export default study;
