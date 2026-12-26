import type { CaseStudyBody, Img } from '../data/types';

const img = (name: string, alt: string, extra: Partial<Img> = {}): Img => ({ src: `/images/personal-website/personal-website-${name}.webp`, alt, ...extra });

const study: CaseStudyBody = {
  slug: 'personal-website',
  role: 'Web Designer',
  hero: img('01-v2-hero', 'This portfolio website shown on two laptops'),
  heroBg: '#2F2F2F',
  seoDescription: 'Case study: auditing and rebuilding this portfolio in Figma with variables, auto layout, a type scale and a spacing system.',
  roleText: [
    'This site is my own brief. I designed it, audited it after the first round of feedback, wrote the spec it now runs on, and rebuilt it in Figma with variables and auto layout. Claude Code handles the build, but every design decision is mine.',
  ],
  chapters: [
    { name: 'No System, No Speed', nameZh: '没有系统，就没有速度' },
    { name: 'Learning the System', nameZh: '边搭建边学习' },
    { name: 'Audit, Spec, Build, Test', nameZh: '审查、规范、搭建、测试' },
    { name: 'Where We Are Now', nameZh: '现在的进展' },
  ],
  roleTable: [
    ['Role', 'Web Designer'],
    ['Outcome', 'Live, running on its own design system'],
    ['Team', 'Solo, built with Claude Code'],
    ['Responsibilities', 'Design System, Type Scale & Spacing, Figma Components, Case Study Template, Copy Structuring, User Testing'],
    ['Timeline', 'July 2026 - Present'],
  ],
  // The site itself, both ways: a visitor only ever sees one of the two
  finished: [
    img('16-desktop-v3', 'The My Projects page on desktop, with full-width project bands'),
    img('17-phones-v3', 'Three phone screens: the home page, the Momentum+ case study and the open menu'),
  ],
  sections: [
    {
      title: 'No System, No Speed',
      blocks: [
        {
          type: 'media', side: 'left',
          img: img('02-no-system', 'Three pages from the first draft of this site, before the system'),
          heading: 'Where It Started',
          text: [
            'After my first draft, something about the bigger picture felt off. I couldn\'t pin it on one thing, but the type hierarchy and the spacing both seemed to need changing. I took it to my design peers, and their feedback helped me work out where to start. The hierarchy was the clearest problem. Some headers sat at thinner weights than the subheadings beneath them, and others were only slightly larger, so the levels barely read as levels. Fixing that page by page would mean fixing it again on every page, so the next iteration needed a system behind it. I had worked within systems and written spec sheets before, but never built one in Figma with variables. That gap meant a learning curve was built into fixing the inconsistencies.',
            'A designer I know gave the most specific feedback. His first round named four problems: a Campus Culture block failed WCAG contrast (teal on teal, about 1.48:1), sections sat too close together, heading and paragraph colours were inconsistent, and The Problem section\'s header and paragraph didn\'t line up with its image. He also recommended the WebAIM contrast checker as a standard part of the workflow.',
          ],
        },
      ],
    },
    {
      title: 'Learning the System While Building It',
      blocks: [
        {
          type: 'images',
          imgs: [
            img('03-learning-before', 'Figma layers panel before: unnamed, deeply nested frames'),
            img('04-learning-after', 'Figma after: named layers, variables and text styles'),
          ],
          captions: ['Before', 'After'],
        },
        {
          type: 'cols', heading: 'How Auto Layout & Variables Helped',
          cols: [
            { text: [
              'It clicked halfway through building the Momentum+ page, while making components. I understood how to make them functional rather than just fit the page. That sped up the process, since I no longer adjusted every box by hand, and it let me design with responsiveness in mind. I didn\'t want to use that skill on one project and leave it there, so I carried it over to my portfolio. The site is meant to show my current skill level and my ability to take a concept through to a working design. It was also a low-risk place to push the skill further. My first iteration was built with auto layout alone, and it showed: spacing errors, type that was too heavy and no responsive thinking.',
              'Auto layout came out of a practical need. On Momentum+, Hannah was stronger in Framer and I was stronger in Figma, so we needed something between the two. A plugin existed that bridged them, but it was built entirely on auto layout. I had used auto layout before, but only in the literal sense: I built pages and layouts, then used it to tidy and even them out. I taught Hannah what I knew, which wasn\'t much, and that showed me how little I understood. It sent me down a rabbit hole of learning how auto layout is meant to be used.',
            ] },
            { text: [
              'The layers were a mess too. Child layers were left unnamed, and they were nested to make things work rather than to scale. I was cutting corners instead of thinking about how the layers should be arranged. Variables were the second learning curve. Coming from simpler systems, variables felt alienating at first. Defining every detail gave me freedom and control, but it took longer to learn.',
              'Learning it properly was harder than I expected. Videos only got me so far. The real difficulty was nesting layers correctly, understanding how that structure translates to code, and knowing when to use fill and when to use hug, then defining those parameters for every section. It was frustrating, and plenty of times a plain rectangle would have been quicker.',
            ] },
          ],
        },
      ],
    },
    {
      title: 'Audit, Spec, Build, Test',
      blocks: [
        { type: 'h2', text: 'Auditing' },
        {
          type: 'media', side: 'left',
          img: img('05-contrast-checker', 'WebAIM contrast checker showing #575757 on #1E1E1E at 2.3:1, failing WCAG AA'),
          text: ['I started the audit by visually inspecting the areas that looked most inconsistent: spacing, gaps and the order of the type hierarchy. Measuring them turned a feeling into numbers. There were seven text sizes and vertical padding that jumped between 64, 59, 35 and 0. Horizontal padding was either 0 or 240, gaps between sections were 0 on every section but one, and the About Me page had no spacing at all. The #575757 body text measured about 2.3:1 against the #1E1E1E background, below the 4.5:1 WCAG AA minimum for body text.'],
        },
        {
          type: 'images',
          imgs: [
            img('06-audit-the-problem', 'The Problem section from the first draft, with its text not lining up with the image'),
            img('07-audit-problem-grid', 'First draft Problem boxes and buttons in inconsistent sizes'),
            img('08-audit-how-i-started', 'How I Started block from the first draft with oversized type'),
          ],
        },
        { type: 'h2', text: 'Writing the Spec' },
        {
          type: 'cols',
          cols: [
            { text: ['The spec started from the principle that the site should stay in the background and let the work speak for itself. Too many weights and sizes pull attention onto less important details, so I limited both. For type, I chose Nunito Sans. The sizes started from the generic type scale in Figma\'s interface. I was advised to use multiples of 4, since it\'s a number that divides evenly and a lot can be built from it. I applied it for consistency, which left five sizes: 48, 32, 24, 20 and 16.'] },
            { text: ['Spacing runs separately, on a base unit of 8. Spacing has four steps: 96 between sections, 48 for headers, 24 between blocks and 16 for tight groups. #575757 is now used only for strokes, and muted text uses #999999. I tested a wider range of weights and cut it down to three: Bold for h1 and h2, Semibold for h3, and Regular for body and captions. Extra Light and Light failed the visibility test on Campus Culture. Paired with a very light colour, the thin strokes made the text almost unreadable. Medium wasn\'t bad; it just had no job once hierarchy came from the heavier weights and colour. Black didn\'t fit, because Bold and Semibold already covered everything I needed.'] },
          ],
        },
        { type: 'h2', text: 'Building It' },
        { type: 'p', text: ['The rebuild took a little under a week, around five days, going back and forth organising variables, creating variants, building a proper type scale and testing colour.'] },
        { type: 'h2', text: 'The Redesign' },
        {
          type: 'images',
          imgs: [
            img('09-redesign-before', 'Momentum+ case study page before the redesign'),
            img('10-redesign-after', 'Momentum+ case study page after the redesign'),
          ],
          captions: ['Before', 'After'],
        },
        { type: 'h2', text: 'Testing It' },
        {
          type: 'media', side: 'left',
          img: img('11-validating', 'Campus Culture case study page built on the new system'),
          text: [
            'To test it, I showed the new version to about five people, the same ones who had flagged the problems in my first draft. I ran a simplified A/B comparison: I showed them the original, then after a short gap showed the new iteration, to see whether they could spot the difference, not just visually but in the journey. The most common response was that it was clearer where to look. Because they knew what to look for, I treated this as a sanity check rather than an unbiased test.',
            'The system held up when I tested it late. While writing this case study, I found h2 was still at 30, a leftover from my first draft, which broke my own multiples-of-4 rule. I changed it to 32. Because h2 is a variable and the layouts are built with fill and hug, every h2 updated at once and nothing broke.',
            'What surprised me was how smooth it felt. Having built simpler systems before, this felt like a step up rather than a huge challenge.',
          ],
        },
        {
          type: 'media', side: 'right',
          img: img('12-ai-used-wrong', 'List of rules for how Claude works with me: give critical feedback, argue out gaps, leave design decisions to me'),
          heading: 'Where My AI Rules Went Wrong',
          text: [
            'I used Claude throughout the spec phase, but my first approach was wrong. With little prompting experience, I gave it a hard rule: never comment on the design, only flag negatives, and rate everything against my own rubric. The rubric centred on hierarchy, which largely dictated spacing, and on systematic design, meaning existing components were used unless a new one was clearly warranted. It turned out to be too rigid. Anything that didn\'t match exactly got flagged, so at times I was designing to satisfy the rubric instead of designing the way I wanted.',
            'I changed the delivery. When Claude flagged something, I could argue my reasoning, and that reasoning stayed on hand as context for the next flag. If the same argument kept coming up, that was a pattern, which pointed to a problem in the rubric itself, and I could ask Claude to loosen that criterion. Some flags I accepted, like cutting Light. Some I pushed back on. When I raised using motion to let type become part of the design, it broke the rules in my rubric. Once the system was settled, motion fit inside it. It\'s now live, and the case study titles build themselves in as each page opens. The design decisions stay mine.',
          ],
        },
        { type: 'more', count: 2, label: 'See AI checks and first concept', phone: true },
        {
          type: 'media', side: 'left',
          img: img('14-concept-revised', 'Conversation with Claude about scaling imagery by aspect ratio'),
          text: ['Claude also worked as a visibility check. I\'d send screenshots of the section I was working on, and it would apply general WCAG rules and tell me where text was hard to read. I also ran colour pairs through the WebAIM contrast checker from that first round of feedback.'],
        },
        {
          type: 'media', side: 'right',
          img: img('13-original-concept', 'First draft page of empty image boxes, next to the revised Momentum+ page with real text and logo sketches'),
          heading: 'The Original Concept, Revised and Improved',
          text: ['The original design used very little type. The idea was clean, distinct media boxes, and the weights suited that style. As the project developed, it became clear that case studies and written discussion of the work would be the norm, so the type system had to carry far more than I first planned for.'],
        },
      ],
    },
    {
      title: 'What Changed & Where We Are Now',
      blocks: [
        { type: 'h2', text: 'How It\'s Looking' },
        {
          type: 'media', side: 'left',
          img: img('15-how-its-looking', 'The first draft of the Momentum+ case study page next to the rebuilt page'),
          heading: 'Fixing Inconsistencies & Review',
          text: [
            'The old site had seven text sizes and vertical padding that jumped between four values. The new one runs on five type sizes and a spacing scale built on a base of 8. The most visible result is the scaling of type and spacing, and the hierarchy is noticeable as soon as you land on the site.',
            'The people who reviewed my first draft liked the new version, both visually and functionally. They also hit pain points in navigation. I can\'t say whether those were real problems or a product of how I worded the test, so that is still unchecked.',
          ],
        },
        { type: 'h3', text: 'Key Takeaways' },
        {
          type: 'live', piece: 'variables',
          label: 'Muted text is fixed on four pages one at a time. Then the h2 variable goes from 30 to 32 and the headings on all four pages change at once',
          words: { variables: 'Variables', none: 'None yet', before: 'Page by page', after: 'One variable, every page', momentum: 'Concepting', campus: 'Making It Cohere', artikulate: 'Wireframing', website: 'Auditing' },
          text: [
            'The main lesson is to build the system before the website. The limits of the old file were human, not software. A file built without a system was slower to check, harder to keep consistent, had no quick way to make global changes and had no readable structure. A good system gives me modular blocks that fit whatever context they land in. Global changes are easy, colours can be adjusted across the whole site at once, and the work gets done faster.',
          ],
          rest: [
            'The designer\'s first round of feedback gave me a clear list of what to work on. His second round found nothing of substance, which I take as a sign the structure held up. The navigation pain points from the wider group of testers are still open. With the main frame redesigned, there was a formula to follow, and how to organise and apply it was left to me.',
          ],
        },
        { type: 'h2', text: 'Motion' },
        {
          type: 'live', piece: 'mockup',
          label: "Jacky's cursor draws a second mock-up, links the two and sets the easing between them. Then Claude's cursor plays the move on the site",
          words: { first: 'Mock-up 1', second: 'Mock-up 2', live: 'On the site', kind: 'Web & Graphics' },
          text: ['I wanted the site finished before adding motion, but I couldn\'t predict what motion it needed until I saw it move, so I started designing motion before the site was done. The idea stayed the same: projects first, motion second. What changed was realising the website is one of my case studies too, and on this case study, the motion is part of the project.', 'The motion speaks Figma\'s language, but it wasn\'t all made in Figma. I mocked ideas up there, then gave Claude examples of how I wanted them to move and directed it from there. The site borrows that language: cursors with name tags, selection boxes, frames drawn corner to corner, text typed in line by line. The cursors are me; Hannah, who I designed Momentum+ with; and Claude in orange. Hannah\'s cursor draws the frame, and mine drops the image in. Figma\'s checkerboard for an empty frame holds the space until the image lands.'],
        },
        { type: 'video', clip: { src: '/videos/personal-website/motion-hero.mp4', poster: '/videos/personal-website/motion-hero.webp', label: 'The Momentum+ title typing in and its tags landing', width: 1800, height: 762 } },
        {
          type: 'live', piece: 'rule',
          label: 'A line of text eases up to a red line and stops on it. A picture, a tag and an arrow go a little past theirs and settle back. The curve of each is drawn beside it',
          words: { stops: 'Stops where it belongs', tag: 'Tag', text: 'Text', objects: 'Objects' },
          text: ['One rule: objects have give, text doesn\'t. Anything you read, and anything as wide as the screen, eases in on the same two curves and stops where it belongs. Tags, images and arrows behave more like objects, so they land on a spring, and the further one travels, the less it bounces. Anything you press springs too: a pressed card or band darkens in a deeper shade of its own colour as its picture eases in, then springs back on release, after Apple\'s touch feedback. On desktop, cards and images also borrow Figma\'s blue hover outline. Consistency won over anything that only looked good on its own. With reduced motion turned on, nothing moves: each part simply fades in.'],
          rest: ['The home page opens with my seal, 周 (Chow), stamped onto a sheet that slides away as the page drops in. The paper grain started with an earlier pencil sketch of the seal and now runs across the whole site. On ARtikulate, the onboarding prototype rebuilds my Figma Smart Animate from a screen recording, so people can tap through it instead of reading about it.'],
        },
        { type: 'videos', clips: [
          { src: '/videos/personal-website/motion-frame.mp4', poster: '/videos/personal-website/motion-frame.webp', label: "Hannah's cursor draws a frame over Figma's checkerboard, then Jacky's cursor drops the image in", caption: 'Hannah draws the frame, I drop the image in', width: 1200, height: 800 },
          { src: '/videos/personal-website/motion-intro.mp4', poster: '/videos/personal-website/motion-intro.webp', label: 'On a phone, the 周 seal is stamped onto a pale sheet, then the home page drops in and the first project card draws itself in', caption: 'The seal intro', width: 1200, height: 800 },
          { src: '/videos/personal-website/motion-proto.mp4', poster: '/videos/personal-website/motion-proto.webp', label: 'The ARtikulate onboarding prototype, from the welcome screen to choosing Hong Kong', caption: 'The ARtikulate prototype', width: 1200, height: 800 },
        ] },
        { type: 'h2', text: 'My Future Goals' },
        {
          type: 'criteria',
          items: [
            { title: 'Live, Not Finished', text: 'The site is live at jackychowdesign.com, rough edges included. The logo came last: a seal built from 周, my family name, drawn so the seal is also a frame. It\'s on trial in the nav and the intro while I live with it. The site now also has a Simplified Chinese version, and motion on mobile and desktop.' },
            { title: 'Mobile, Built Differently', text: 'Mobile turned out differently to how I planned it. Instead of designing every layout in Figma first, I reviewed the live site on my phone and directed the changes one at a time: the project bands, the case study headers, image carousels and collapsible sections. The decisions were still mine, but they were made in the browser, so my next step is bringing Figma back in line with what\'s live.' },
            { title: 'What Comes Next', text: 'Next, I want to add more case studies and extend my brand through cards and a fuller identity.' },
          ],
        },
        { type: 'callout', title: 'The Takeaway', text: ['Build the system before the website. When one heading size turned out wrong late on, changing a single variable fixed it on every page.'] },
      ],
    },
  ],
};

export default study;
