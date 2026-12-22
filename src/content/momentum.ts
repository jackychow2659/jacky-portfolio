import type { CaseStudy, Img } from '../data/types';

const img = (name: string, alt: string, extra: Partial<Img> = {}): Img => ({ src: `/images/momentum/momentum-${name}.webp`, alt, ...extra });

const study: CaseStudy = {
  slug: 'momentum',
  title: 'Momentum+',
  label: 'Branding & Web',
  role: 'Web & Brand Designer',
  year: '2026',
  live: 'https://momentumplus.co.nz/',
  description: 'Brand and web design for Momentum+, co-designed with Hannah for founder Troy. I led the web design.',
  hero: img('01-hero', 'Momentum+ website on a laptop and a phone, next to the Momentum+ plus mark'),
  heroBg: '#252727',
  seoDescription: 'Case study: brand identity, wordmark, icon and website design for Momentum+, a design-led furniture platform in New Zealand.',
  roleText: [
    'Momentum+ came to me with its concept already developed. Troy, an architect by trade, had found a gap in the market for high-quality, materials-based, design-led furniture. Pieces without the price or exclusivity that usually comes with "bespoke." I didn\'t originate the problem. What I did was the translation, turning words like "architectural restraint" and "emotionally calm" into decisions you could point at.',
    'Hannah and I co-designed the brand and the website, drafting ideas together and refining each other\'s work. I led the web design and made the final call on what we took to Troy.',
  ],
  chapters: [
    { name: 'The Brief', nameZh: '需求' },
    { name: 'The Constraint', nameZh: '限制' },
    { name: 'Branding', nameZh: '品牌' },
    { name: 'Website', nameZh: '网站' },
    { name: 'Outcome', nameZh: '成果' },
  ],
  roleTable: [
    ['Role', 'Web & Brand Designer'],
    ['Responsibilities', 'Brand Identity, Wordmark, Icon, Design System, Web Design'],
    ['Outcome', 'Live, with the first round of pages built'],
    ['Timeline', '2026 - Present'],
  ],
  sections: [
    {
      title: 'The Brief, and What It Didn\'t Say',
      blocks: [
        {
          type: 'criteria',
          items: [
            { title: 'The Ask', text: 'Conceptual clarity, cohesive visual identity, architectural restraint.' },
            { title: 'The Feel', text: 'Editorial, spatial, emotionally calm. Not commercial or marketplace-driven.' },
            { title: 'The Position', text: 'A contemporary design platform rather than a commerce store.' },
          ],
        },
        { type: 'spacer' },
        {
          type: 'media', side: 'left',
          img: img('02-brief-asked-for', 'Moodboard of logos, type and references gathered during the idea phase'),
          heading: 'What the Brief Asked For',
          text: ['Troy envisioned a site that wouldn\'t take away from the work it held. Consistent typography. Refined whitespace. Image-forward. Material-focused storytelling.'],
        },
        {
          type: 'media', side: 'right',
          img: img('03-bigger-than-storefront', 'Laptop showing the Designer\'s Journal page with a contributor profile', { bg: '#161717' }),
          heading: 'Bigger Than a Storefront',
          text: ['The goal wasn\'t just a storefront. We wanted to build a hub where other designers could publish their work.'],
        },
        {
          type: 'media', side: 'left',
          img: img('04-not-written-down', 'Momentum+ About page printed on a long curved sheet running from a laptop over a concrete block'),
          heading: 'The Part That Wasn\'t Written Down',
          text: ['A brand that hosts other designers\' work has a problem most brands don\'t. It has to be distinctive enough to be a brand, and neutral enough not to flatten whatever it frames. Too much personality and every hosted piece looks like a Momentum+ product. Too little and there\'s no brand at all.'],
        },
        {
          type: 'callout',
          title: 'What Are We Solving?',
          text: ['Not the market gap. Troy had that. The problem I owned was making a brand that could hold its own while framing work that isn\'t its own. That tension shaped almost everything that followed.'],
        },
      ],
    },
    {
      title: 'The Real Constraint',
      blocks: [
        {
          type: 'criteria',
          items: [
            { title: 'Distinctive', text: 'The brand has to be recognisable as itself, or it isn\'t a brand.' },
            { title: 'Neutral', text: 'It has to frame other designers\' work without absorbing it.' },
            { title: 'Calm', text: 'The brief asked for emotional calm and architectural restraint. Both pull against distinctiveness.' },
          ],
        },
        {
          type: 'cols', heading: 'Words Before Shapes',
          cols: [
            { text: ['Before designing anything, we worked with the words themselves, terms that blended momentum and architecture and suggested both concepts at a glance. We used those words as the test for typeface selection. They pushed us toward sharper lines, uniform shaping and straighter angles. That narrowed our lens before a single specimen was created.'] },
            { text: ['Momentum itself stood for two concepts: an object in motion building energy over time, and accumulation, the idea that small decisions compound into something bigger. The + signified wanting no limitation, something further.'] },
          ],
        },
        { type: 'h2', text: 'Concepting' },
        {
          type: 'images',
          imgs: [
            img('05-concepting-1', 'Numbered sheet of M+ logo ideas next to Momentum+ wordmark sketches'),
            img('06-concepting-2', 'Grid of Momentum wordmark variations in different weights and layouts'),
          ],
        },
        { type: 'more', count: 2, label: 'See the low fidelity sketches', phone: true },
        { type: 'h2', text: 'Low Fidelity Ideation' },
        {
          type: 'images',
          imgs: [
            img('07-lofi-1', 'Rough wordmark explorations in black on white'),
            img('08-lofi-2', 'Three numbered wordmark directions with hand-drawn notes'),
          ],
        },
        { type: 'h2', text: 'Our Strongest Concepts' },
        {
          type: 'images',
          imgs: [
            img('09-strongest-1', 'Circular mark with a stool and a small plus'),
            img('10-strongest-2', 'Extruded M with a plus at the top right'),
            img('11-strongest-3', 'Black square with MOMENTUM split over two lines and a plus'),
          ],
        },
      ],
    },
    {
      title: 'Visual Identity / Branding',
      blocks: [
        { type: 'h2', text: 'Identity / The Wordmark' },
        {
          type: 'images',
          imgs: [
            img('12-wordmark-same-weight', 'Momentum+ wordmark three times with the plus at the same weight as the letters'),
            img('13-wordmark-heavier', 'Momentum+ wordmark three times with a heavier plus'),
          ],
        },
        {
          type: 'cols', label: 'Making the + Carry Equal Weight',
          cols: [
            { text: ['Troy wanted one key rule: Momentum and the + had to carry equal weight and value while still reading as one word. We tested the + top-aligned and bottom-aligned first. Both read as "momentum, plus." Middle held closest to a single word, so that stayed. From there the question became weight: could the + sit level with the letterforms rather than beside them?'] },
            { text: ['The solution was optical. Set the + heavier, not for emphasis, but because a plus glyph at the same stroke weight reads lighter than the letterforms next to it. The extra weight is what creates the balance. It\'s set in Be Vietnam Pro at tight tracking, with a baseline rule that terminates as the +.'] },
          ],
        },
        { type: 'h2', text: 'Identity / The Icon' },
        {
          type: 'images',
          imgs: [
            img('14-icon-options-1', 'Three extruded M+ icon options with the plus in different places'),
            img('15-icon-options-2', 'Four extruded M+ icon options with the plus at the top right'),
          ],
        },
        { type: 'p', label: 'Same Rule, Different Answer', text: ['The M+ mark ran through the same criteria and came out somewhere else. Middle alignment, which worked for the wordmark, read as "M, plus" once the word was gone. Top right resolved it.'] },
        { type: 'h2', text: 'The Icon' },
        {
          type: 'images',
          imgs: [
            img('16-icon-white', 'Final M+ icon in black on a white background'),
            img('17-icon-black', 'Final M+ icon in white on a black background'),
          ],
        },
        {
          type: 'cols', label: 'Why This Icon?',
          cols: [
            { text: ['M+ went through ten rounds of ideation. Each explored a different property: minimalism stripped to the least possible detail, architectural drawing lines, weight and angling, the plus incorporated inside the M, linework with transparency, and combinations of those. At the time I rated three of them strongest, on the grounds that they mixed calm, tactile and precise best. None of them became the mark.'] },
            { text: ['Troy proposed going 3D isometric. I\'d pinned references and noted that dimension reads more like an object, which is more relevant to furniture, but the direction was his. What I did was resolve it: stop using drawing lines to describe form and build the form into the character itself. No gradient on the side, the + subtracted from the M in white, geometry kept simple.'] },
          ],
        },
        { type: 'h2', text: 'The Rules' },
        {
          type: 'media', side: 'left',
          img: img('18-rules', 'Logo rules sheet showing clear space, the construction grid, minimum padding and incorrect usage'),
          heading: 'Making It Enforceable',
          text: ['Clear space equal to the height of the M. A construction grid. A minimum of 10px padding between the logo and the edge of its container. Two colours only: primary black and primary white, with four approved backgrounds. Explicit misuse cases: no stretching, no gradients, no angle or perspective. This is the first point in the project where I was building something enforceable rather than making a mark.'],
        },
        { type: 'h2', text: 'Why Blue Stopped Working' },
        {
          type: 'images',
          imgs: [
            img('19-blue-colour-grid', 'Grid of the M+ icon in blues, browns and greens'),
            img('20-blue-wordmark-tests', 'Momentum+ wordmark and icon tested in black, white and several blues'),
          ],
        },
        {
          type: 'cols', label: 'Colour Choices',
          cols: [
            { text: ['Troy and I established five words to form the criteria we would test every concept against. In atomic terms, these were the atoms: calm, tactile, precise, atmospheric, restrained. Each derived either from the architectural background of the project or from the materials themselves. We tested colour first, since colour carries brand identity more directly than anything else. Forest green and a bright blue were visually compelling but held no real meaning.'] },
            { text: ['They distracted from the imagery. Visual overload on the thing we wanted the user to focus on. The blue from the early stages couldn\'t stay. It failed two of the five criteria. Precise: its usage was never consistent, and it started to feel forced rather than intentional, like it was there to make a statement. Restrained: blue creates a sense of calm, but it never felt integrated. The palette that replaced it came out of the website work.'] },
          ],
        },
      ],
    },
    {
      title: 'Visual Identity / Website',
      blocks: [
        { type: 'h2', text: 'Where It Started' },
        { type: 'p', label: 'Our Brief', text: ['Troy wanted the site minimal. Product page, designer\'s journal. He wanted the focus on why we stand out rather than boring the user with fluff. The catalogue and about pages became essential for establishing the brand and what we do.'] },
        { type: 'h2', text: 'Designing Without Copy' },
        {
          type: 'media', side: 'left',
          img: img('22-designing-without-copy', 'Grey wireframes of modular page sections'),
          heading: 'Same Rule, Different Media',
          text: ['The product and the brand were being developed alongside the website, so we had no copy to work with. Only an identity. Everything needed to be modular. Interchangeable sections had to flow, and sizing, responsiveness and accommodation all had to be thought about actively while designing. Only the journal and product page had any basic copy. The rest we designed.'],
        },
        {
          type: 'media', side: 'right',
          img: img('23-twenty-five-versions', 'Twenty-five versions of the landing page testing wordmark size and copy position'),
          heading: 'Twenty-Five Versions of the Same Page',
          text: ['The first iteration was built using one product shot, focusing on wordmark usage. Wordmark large, wordmark split, wordmark cropped. Copy left, copy right, copy stacked. Running that many variants sounds excessive, but it was the fastest way to find out which arrangements held and which only worked at one size.'],
        },
        {
          type: 'media', side: 'left',
          img: img('24-colour-whole-page', 'The landing page tested in green, blue and red'),
          heading: 'Testing Colour as a Whole Page',
          text: [
            'The second and fourth iterations tested colour at full page scale rather than as swatches. A red version, a green version, a blue version. Hannah and I liked the green. Troy liked the blue. Neither matched the direction. The blue created a sense of calm and order but lacked contrast once content sat inside it. The green suggested a connection to nature but got lost when content was applied.',
            'The notes on that sheet list what we were deciding: finish one complete concept, work out colour, decide what pages belong on the home page, and find out which parts of each version Troy responded to rather than which version he preferred.',
          ],
        },
        {
          type: 'media', side: 'right',
          img: img('25-back-to-materials', 'Four versions of the four-section landing page in greys, whites and blacks'),
          heading: 'Back to the Materials',
          text: ['That\'s what sent us back to fundamentals. What is Momentum+ about? The object, the concept, the materials. We sampled hex codes directly from the materials Troy was working with: concrete, machined steel and aluminium. The greys, whites and blacks the site runs on came out of that.'],
        },
        {
          type: 'media', side: 'right',
          img: img('21-furniture', 'Two side tables in brushed aluminium and frosted glass, the materials the palette was sampled from'),
          text: ['The same process led us to texture and gradients, derived from machined steel and its surface. Troy connected it back to one of the five words: tactile. The intent was to create a sense that the site isn\'t a screen but an experience. Sharp angles carry the same reference, the machined edge.'],
        },
        {
          type: 'media', side: 'left',
          img: img('26-four-sections', 'Laptop showing the four-section Momentum+ landing page'),
          heading: 'Four Sections',
          text: ['The four-section landing was the strongest concept early on, and it held. It also scored best against the five words, restrained above all. The + forming the divisions came out of the layout rather than being the reason for it. We kept working on that design, and the mark appeared in the negative space between the quadrants.'],
        },
        {
          type: 'media', side: 'right',
          img: img('27-designers-journal', 'Laptop on stone steps showing the Designer\'s Journal page'),
          heading: 'The Designer\'s Journal',
          text: [
            'This was the hardest page. How much freedom does each contributor get? What sizes can their imagery be? Is it a blog we write or a journal they write? Does it become a virtual museum?',
            'We resolved it as contributor entries rather than articles. Portrait, name, discipline, short description, expandable. Images scale by aspect ratio inside a fixed system, which gave enough variation without opening the layout up. Momentum+ produces the content from the artist\'s work rather than contributors publishing themselves.',
          ],
        },
        {
          type: 'media', side: 'left',
          img: img('28-breakpoints', 'Product catalogue wireframes at four breakpoints, from desktop to mobile'),
          heading: 'Breakpoints',
          text: ['The approach is collapsible columns, which works because each page carries a limited amount of information to begin with. The behaviour is now settled across all four breakpoints.'],
        },
        {
          type: 'media', side: 'right',
          img: img('29-building-it', 'Product page and product catalogue concepts laid out in Framer'),
          heading: 'Building It',
          text: ['The design survived the build. Figma to Framer carried the layers across directly. I also taught Hannah auto layout during this phase, which is what kept it from being much slower.'],
        },
      ],
    },
    {
      title: 'Outcome and Findings',
      blocks: [
        {
          type: 'cols',
          cols: [
            { label: 'Outcomes', text: [
              'The five words became a working rubric for the site: minimalism, sharpness, image-focused, restrained. Minimalism and restraint pull in the same direction, so in practice they act as one rule. By extension, these formed the molecules. We designed systematically. Everything follows these rules and constraints.',
              'Layout put the landing page first. A four-section divided layout was the most on-brand and most effective answer, and it let us introduce the + as an animation forming the divisions. The responsive layout was built across four distinct breakpoints. Leading with a collapsing layout rather than restacking kept the intent and the style guide intact at every size.',
            ] },
            { label: 'Findings', text: [
              'Cards fill their space, use sharp angles, and use negative space to isolate the object. Minimal by design, so the product stays the focus. Type is used sparingly, to guide the eye through the experience. Copy gives context and detail. The product and the imagery lead.',
              'The interesting challenge was where concepts clashed. Restraint wants stillness, tactile wants response. Minimalism wants flatness, the mark is extruded. Balancing those is what produced what we have.',
            ] },
          ],
        },
        { type: 'h2', text: 'High Fidelity Prototypes' },
        {
          type: 'media', side: 'left',
          img: img('30-hifi-main', 'Laptop on a wooden stool showing the Momentum+ landing page'),
          heading: 'Where It Stands',
          text: ['The site is live, though only the first round of pages. There are still a number of smaller pages to build. The design award submission the brief was aimed at is still ahead. Targeted for 2027, currently on hold while logistics are resolved.'],
        },
        {
          type: 'images',
          imgs: [
            img('31-hifi-1', 'Laptop in a dark room showing the Momentum+ about page with a large M'),
            img('34-hifi-4', 'Laptop on a dark desk showing a product page'),
          ],
        },
        {
          type: 'images',
          imgs: [
            img('33-hifi-3', 'Floating laptop against concrete showing the Designer\'s Journal'),
            img('32-hifi-2', 'Hands holding a tablet showing the product catalogue'),
          ],
        },
        {
          type: 'criteria',
          title: 'What I Learnt',
          items: [
            { title: 'Technical', text: 'Material-to-interface translation. Sampling colour and texture from physical materials rather than choosing a palette.' },
            { title: 'Problem Solved', text: 'A brand that frames other designers\' work without flattening it, solved through restraint in palette and type weight rather than visual invention.' },
            { title: 'Reflection', text: 'The position was arrived at, not set. Next time it gets stated upfront and applied deliberately.' },
          ],
        },
      ],
    },
  ],
};

export default study;
