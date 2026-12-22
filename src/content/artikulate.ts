import type { CaseStudy, Img } from '../data/types';

const img = (name: string, alt: string, extra: Partial<Img> = {}): Img => ({ src: `/images/artikulate/artikulate-${name}.webp`, alt, ...extra });

const study: CaseStudy = {
  slug: 'artikulate',
  title: 'ARtikulate',
  label: 'Brand Identity & App Design',
  role: 'App Designer',
  year: '2023',
  description: 'Popular language apps teach you words, but rarely how to use them in a real conversation or whether you\'re saying them right. ARtikulate is an app concept for adult learners, using AR for real-life context and AI for pronunciation feedback. It came from my own problem: I grew up speaking Cantonese at home, and the Mandarin I learned at Chinese school had faded.',
  hero: img('01-hero', 'Three ARtikulate app screens on phones, next to the ARtikulate speech bubble logo'),
  heroBg: '#6796EB',
  heroWhiteText: true,
  heroShade: 0.3,   // white text on the band colour alone measured under 4.5:1
  seoDescription: 'Case study: ARtikulate, a capstone language-learning app concept using AR and AI, from research and personas to testing and high fidelity screens.',
  roleText: [
    'This was a solo capstone project, so I handled the research, brand identity and app design myself.',
  ],
  chapters: [
    { name: 'Discover', nameZh: '发现' },
    { name: 'Define', nameZh: '定义' },
    { name: 'Develop', nameZh: '开发' },
    { name: 'Deliver', nameZh: '交付' },
  ],
  roleTable: [
    ['Role', 'App Designer'],
    ['Responsibilities', 'Brand Identity & App Design'],
    ['Outcome', 'Graded B+. Testing supported the use case'],
    ['Timeline', '2023'],
  ],
  sections: [
    {
      title: 'Discover',
      blocks: [
        {
          type: 'media', side: 'left',
          img: img('02-discover', 'Black and white photo of someone writing in a notebook next to an open textbook'),
          heading: 'Where It Started',
          text: ['I tried following traditional learning methods to relearn Mandarin, but always struggled to retain anything long term. What the books taught was rarely contextual. Generalised, lacking depth. On top of that, the test format meant stress, or learning because I had to rather than because I wanted to.'],
        },
        { type: 'h2', text: 'What the Category Was Already Doing' },
        {
          type: 'callout',
          title: 'What Are We Solving?',
          text: ['Three different apps, same two gaps. None of them build context, and none of them assess pronunciation properly. Duolingo leaves it to self-assessment, LingoDeer has no real tools for it, and HiNative outsources it to whichever native speaker happens to answer. Those two gaps are what the AR and AI features were built to close.'],
        },
        { type: 'more', count: 3, label: 'See the three app reviews', phone: true },
        {
          type: 'media', side: 'left',
          img: img('03-duolingo', 'Duolingo owl mascot next to the Duolingo lesson path'),
          heading: 'Duolingo',
          text: ['Teaches isolated characters and words rather than contextual knowledge. Its exercises only sometimes relate to real-life scenarios and conversations, which limits how much of it transfers to actual use. Pronunciation practice relies on self-assessment or basic voice recognition rather than any real assessment of what you\'re saying wrong.'],
        },
        {
          type: 'media', side: 'right',
          img: img('04-lingodeer', 'LingoDeer deer mascot next to the LingoDeer lesson screen'),
          heading: 'LingoDeer',
          text: ['Has inconsistent skill levelling. Repeated material becomes common, and advanced material turns into a hindrance rather than a challenge. Courses are less complete than those of other apps and sometimes cover only part of the route from beginner to proficient. That leaves a grey middle ground where you know the bare minimum and nothing more. It also lacks the tools for comprehensive pronunciation assessment, so accuracy problems in real-time conversation go uncorrected.'],
        },
        {
          type: 'media', side: 'left',
          img: img('05-hinative', 'HiNative mascot next to the HiNative question screen'),
          heading: 'HiNative',
          text: ['Is marketed as a more efficient way to develop knowledge in a language, and that isn\'t wrong. The problem is that a surface-level understanding has to already exist before the app is useful. Questions get answered by a single native speaker carrying their own bias or regional difference, which often leaves users with more questions than they started with. It also offers few less popular languages, gets few responses to some questions and has no direct messaging.'],
        },
        { type: 'h2', text: 'Whether AR Actually Helps' },
        {
          type: 'media', side: 'left',
          img: img('06-ar-research-chart', 'Two charts of first-time language learners who stay or quit, by days since last session and by sessions per week'),
          heading: 'How Effective Is Augmented Reality?',
          text: [
            'At the time, augmented reality was popular as a way to integrate connectivity, but no language-learning app was combining it with AI. I researched the topic and found the existing work limited, which meant conducting my own.',
            'Parmaxi and Demetriou\'s 2020 study found that 23.9% of AR programmes studied supported vocabulary acquisition, 12.7% reading, 9.9% speaking and 8.5% writing. That validated including it.',
          ],
        },
        {
          type: 'media', side: 'right',
          img: img('07-personalisation', 'Three app screens showing how the AI would give speaking and reading feedback'),
          heading: 'How Do We Deal With Personalisation?',
          text: ['Artificial intelligence was the other half, and what it offered was personalisation. Personalised pacing, real-time pronunciation feedback, conversation practice available whenever the user wants it. Existing apps ran AI in the background for analytics rather than putting it in front of the user.'],
        },
        {
          type: 'media', side: 'left',
          img: img('08-survey-chart', 'Donut chart of 25 survey answers: 68% very likely, 20% maybe, 12% unlikely'),
          heading: 'Testing for Resistance',
          text: [
            'I surveyed 25 people on whether they\'d use an app with an AI function. Not to gauge enthusiasm, but to check whether it would turn people away. AR and AI are still new enough that trust is a real barrier.',
            '68% very likely, 20% maybe, 12% unlikely. Low enough resistance to build on.',
          ],
        },
      ],
    },
    {
      title: 'Define',
      blocks: [
        { type: 'h2', text: 'Two Users, Two Objections (Personas)' },
        {
          type: 'media', side: 'left',
          img: img('09-persona-jerry', 'Illustration of Jerry, a bald man with glasses and a beard in a blue blazer'),
          heading: 'Jerry Thorne',
          text: ['Jerry Thorne, 23, is an Auckland university student who wants a second language on his CV. He found traditional methods boring and without real-world application, and found existing apps too gamified and colourful. A kid\'s app. He\'d be embarrassed to use one in public.'],
        },
        {
          type: 'media', side: 'right',
          img: img('10-persona-jane', 'Illustration of Jane, a woman with dark hair in a pink top'),
          heading: 'Jane Cooper',
          text: ['Jane Cooper works in AI development and wants to see the technology she builds used properly rather than hidden in the background. She\'s learning Chinese ahead of a move. She\'s strongly introverted and only wants to speak a second language once she\'s confident in it.'],
        },
        { type: 'h2', text: 'Mapping the Flow Before Designing Anything' },
        {
          type: 'media', side: 'left',
          img: img('11-user-flow', 'User flow diagram from language selection through AR setup, tasks and progress'),
          heading: 'Double Diamond',
          text: [
            'Following the Double Diamond, the step after discovering the problem is defining what the solution needs to do. That meant user flows first.',
            'Building them forced me to work out what was actually worth focusing on, and where AR and AI earned their place rather than being added because they were interesting. Whether users would care about those features at all shaped the flow more than anything else.',
          ],
        },
      ],
    },
    {
      title: 'Develop',
      blocks: [
        { type: 'h2', text: 'Wireframing' },
        {
          type: 'media', side: 'left',
          img: img('12-wireframing', 'Low fidelity grey wireframes of the main app screens'),
          heading: 'Low Fidelity',
          text: ['I focused on the key pages and on the shapes information sits in. Simple, clean, straightforward navigation, strong affordance.',
            'I tested with six people each round. This one found two things. The first was volume: "an overwhelming amount of information for such a mobile phone format." The second was sizing, and almost every tester agreed. I hadn\'t noticed because I\'d been designing zoomed in on a desktop.',
            'One piece of feedback confirmed the premise directly: the AR conversation feature was more effective at teaching another language because it doesn\'t just teach grammar and sentence structures.'],
        },
        { type: 'h2', text: 'Colour, and Why Blue' },
        {
          type: 'media', side: 'left',
          img: img('13-colour-blue', 'Mid fidelity app screens in blue and white'),
          heading: 'At mid fidelity I set a 60/30/10 colour rule.',
          text: ['Blue for tranquillity, concentration and focus, which matters in an education context, and for trust and reliability, which matters more than usual here. AR and AI carry a trust problem. The interface needed to work against that rather than add to it. White for clarity and to keep AR overlays crisp and legible. A lighter blue as accent and for type.'],
        },
        { type: 'h2', text: 'The Illustration Change' },
        {
          type: 'media', side: 'left',
          img: img('14-illustration-change', 'Original screen with Humaaans illustrations next to the updated screen with shigureni illustrations'),
          heading: 'Mid Fidelity',
          text: [
            'Early feedback was that the icons didn\'t blend with the illustrations. I\'d been using Humaaans by Pablo Stanley. I swapped the whole set to shigureni. I\'m a designer, not an illustrator, and given the project\'s time constraints, producing my own illustrations for every iteration wouldn\'t have been realistic.',
            'I showed both versions in testing. Users agreed the new set felt more playful, more engaging, more interesting. It changed the overall design approach, not just the illustrations.',
            'The same round found the homepage over-reliant on white with minimal contrast, and too many unnecessary pages. User chatting was buried so deep testers didn\'t know it existed until I pointed it out. The completion screen carried too much to process for finishing one task.',
          ],
        },
        { type: 'h2', text: 'The Design System' },
        {
          type: 'viewer',
          imgs: [
            img('15-design-system-1', 'Type scale using Nunito and Inter'),
            img('16-design-system-2', 'Primary and secondary buttons and icons in their states'),
            img('17-design-system-3', 'Input fields in normal, focus, error and disabled states'),
            img('18-design-system-4', 'Colour palette with blues, whites, shadows and a gradient'),
            img('19-design-system-5', 'Icon sizes and the essential icon set'),
            img('20-design-system-6', 'Content cards and page-specific cards'),
          ],
        },
        { type: 'h2', text: 'Four Flows at High Fidelity' },
        { type: 'label', text: 'Onboarding' },
        { type: 'wide', img: img('21-flow-onboarding', 'Strip of onboarding screens from language selection to the first lesson', { width: 2600, height: 663 }) },
        { type: 'p', text: ['Try the onboarding yourself below. It follows the Cantonese path, the language I grew up speaking at home.'] },
        { type: 'prototype' },
        {
          type: 'media', side: 'left',
          img: img('22-learning-experience', 'Account setup screens ending on a success screen'),
          heading: 'A Learning Experience',
          text: ['This was my first attempt at creating an entire onboarding setup with this approach. I wanted it to create a sense of connection and a personal touch, which is why there are quite a few steps. Across a few rounds of A/B testing, a small group of testers agreed it was a bit too long.'],
        },
        { type: 'label', text: 'AR / AI Setup' },
        { type: 'wide', img: img('23-flow-ar-ai-setup', 'Strip of AR and AI setup screens, including scanning the room', { width: 2600, height: 867 }) },
        {
          type: 'media', side: 'left',
          img: img('24-only-in-concept', 'Voice recognition setup screens with a microphone and a success tick'),
          heading: 'Only in Concept',
          text: ['Part of it was built in Bezel, and at the time there was no way to open QR codes or create any kind of external link interaction in Figma prototyping, so I simulated what the onboarding would look like visually.'],
        },
        { type: 'label', text: 'AR / AI Tasks' },
        { type: 'wide', img: img('25-flow-ar-ai-tasks', 'Strip of AR and AI task screens with right and wrong answers', { width: 2600, height: 663 }) },
        { type: 'label', text: 'Traditional Learning Tasks' },
        { type: 'wide', img: img('26-flow-traditional-tasks', 'Strip of word matching, pair matching and character writing tasks', { width: 2600, height: 663 }) },
        {
          type: 'cols',
          cols: [
            { text: ['Setup asks the user to stabilise and scan their surroundings, then set up voice recognition for AI conversation practice. It can be turned off entirely if someone only wants the fundamentals.'] },
            { text: ['Privacy needed stating plainly. Most AR and AI apps bury it. This app uses your voice and personalises around your data, and users should know that before they agree to it.'] },
          ],
        },
        { type: 'h2', text: 'Three Tasks, Seven Questions' },
        {
          type: 'images',
          imgs: [
            img('27-testing-1', 'Tester using the prototype on a phone at a desk'),
            img('28-testing-2', 'Tester holding a phone in front of a laptop'),
            img('29-testing-3', 'Close-up of a tester\'s hands on the prototype'),
          ],
        },
        {
          type: 'criteria',
          items: [
            { text: 'High fidelity testing was there to validate the use case of AR and AI in education. I believed they had real-world uses but wasn\'t sure that was the consensus.' },
            { text: 'Six people, three tasks: create an account, complete the AI and AR tasks, study using traditional teaching. Seven questions covering first impressions, progress tracking, navigation, the AR feature specifically, the personalised AI, and whether they\'d recommend it.' },
            { text: 'Most users found the experience enjoyable. One said that if the application existed, it would be a strong competitor against others.' },
          ],
        },
        {
          type: 'callout',
          title: 'The Same Problem, Three Times',
          text: ['The most common feedback was still too much information. It came up at low, mid and high fidelity. Either I kept under-fixing it, or the concept wants to hold more than a phone screen comfortably can. Three rounds of the same finding is a signal about the design, not the testers.'],
        },
      ],
    },
    {
      title: 'Deliver',
      blocks: [
        { type: 'h2', text: 'What Got Built' },
        {
          type: 'media', side: 'left',
          img: img('30-what-got-built', 'High fidelity home screen and dashboard screens'),
          heading: 'High-Fi Screens',
          text: ['Language selection by region. A dashboard showing progress, identified weak points, and entry into AR conversation, with writing and speaking scored as percentages. Modules organised by HSK level. AR role-play scenes with responses chosen in the scene.'],
        },
        {
          type: 'images',
          imgs: [
            img('31-loading-animation', 'Loading animation frames'),
            img('32-returning-user', 'Returning user screens with a welcome back message'),
          ],
        },
        {
          type: 'images',
          imgs: [
            img('33-ar-onboarding', 'AR onboarding screens'),
            img('34-onboarding', 'Onboarding screens'),
          ],
        },
        { type: 'more', count: 1 },
        {
          type: 'images',
          imgs: [
            img('35-tasks-1', 'AI study task and word matching workflow screens'),
            img('36-tasks-2', 'AR user concept, AI user flow, pair matching and writing workflow screens'),
          ],
        },
        { type: 'h2', text: 'Bezel' },
        {
          type: 'media', side: 'left',
          img: img('37-bezel', 'AR scene built in Bezel with a 3D figure and Chinese answer options'),
          heading: 'Bezel Implementation',
          text: [
            'I tried to build a working AR prototype. Bezel was recommended to me, and it looked perfect: AR functionality inside a Figma-like environment, with Figma integration.',
            'It was in beta at the time. Strange bugs, and one that mattered more than the rest: it couldn\'t be interactive in AR mode. So the part of the concept everything else depended on had to be presented as flat mockups.',
            'That\'s the biggest upset of the project, and it\'s why the solution slightly missed the mark. Test users couldn\'t experience the thing I was asking them to evaluate.',
          ],
        },
        { type: 'h2', text: 'Where It Landed' },
        {
          type: 'media', side: 'left',
          img: img('38-where-it-landed', 'ARtikulate shown on two monitors at the graduation exhibition'),
          heading: 'Academic Result',
          text: [
            'Graded, and shown at the graduation exhibition. B+, with the feedback that the solution slightly missed the mark.',
            'I agree with that, and Bezel is most of the reason. What the testing did establish is that the use case holds. What it couldn\'t establish is whether my execution of it works, because nobody got to use it properly.',
            'The solution has real-world potential but would rely on a more accurate and effective AI with more data behind it than existed in 2023.',
          ],
        },
        { type: 'h2', text: 'High Fidelity Mockups' },
        {
          type: 'images',
          imgs: [
            img('39-mockup-1', 'Two floating phones showing a writing task and the home screen'),
            img('40-mockup-2', 'Three phones showing ARtikulate screens on a grey background'),
          ],
        },
        {
          type: 'images',
          imgs: [
            img('41-mockup-3', 'Three ARtikulate posters on a wall in sunlight'),
            img('42-mockup-4', 'Language selection and home screens on large tilted phones'),
          ],
        },
        { type: 'h2', text: 'What I\'d Do Differently' },
        {
          type: 'callout',
          title: 'What Could\'ve Changed?',
          text: [
            'Bezel had Figma integration, then pivoted its focus to game design. Tools have moved on since 2023, so the part I couldn\'t test then could be tested now.',
            'If I picked this up again, I wouldn\'t build more screens. I\'d build one working AR scene and find out whether context in AR does what I claimed it does.',
          ],
        },
      ],
    },
  ],
};

export default study;
