import type { CaseStudyBody, Img } from '../data/types';
import { drawn } from '../data/drawn';

const img = (name: string, alt: string, extra: Partial<Img> = {}): Img => ({ src: `/images/artikulate/artikulate-${name}.webp`, alt, ...extra });

const study: CaseStudyBody = {
  slug: 'artikulate',
  role: 'App Designer',
  hero: img('01-hero', 'Three ARtikulate app screens on phones, next to the ARtikulate speech bubble logo'),
  heroBg: '#6796EB',
  heroWhiteText: true,
  heroShade: 0.3,   // white text on the band colour alone measured under 4.5:1
  seoDescription: 'Case study: ARtikulate, a capstone language-learning app concept using AR and AI, from research and personas to testing and high fidelity screens.',
  roleText: [
    'This was a solo capstone project, so I handled the research, brand identity and app design myself.',
  ],
  chapters: [
    { name: 'What Nobody Was Solving', nameZh: '没有人在解决的问题' },
    { name: 'Where AR Earns Its Place', nameZh: 'AR 真正有用的地方' },
    { name: 'Three Rounds, One Finding', nameZh: '三轮测试，同一个发现' },
    { name: 'What I Couldn\'t Test', nameZh: '我没能测试的部分' },
  ],
  roleTable: [
    ['Role', 'App Designer'],
    ['Outcome', 'Graded B+. Testing supported the use case'],
    ['Team', 'Solo'],
    ['Responsibilities', 'Brand Identity & App Design'],
    ['Timeline', 'About a year, 2023'],
  ],
  finished: [
    img('39-mockup-1', 'Three floating phones showing language selection, a character writing task and the home screen'),
    img('41-mockup-3', 'Three ARtikulate posters on a wall in sunlight'),
  ],
  film: { src: '/videos/films/nobody-there-60.mp4', phone: '/videos/films/nobody-there-60-phone.mp4', poster: '/videos/films/nobody-there.webp', label: 'A woman on a sofa chats in Mandarin, then the phone showing her pulls back and the sofa is empty: she was only ever in the app', width: 1600, height: 900 },
  sections: [
    {
      title: 'What Nobody Was Solving',
      blocks: [
        {
          type: 'media', side: 'left',
          img: img('02-discover', 'Blue-tinted photo of someone writing in a notebook next to an open book'),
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
          img: img('07-personalisation-v2', 'Three app screens showing how the AI would give speaking and reading feedback'),
          heading: 'How Effective Is Augmented Reality?',
          text: [
            'At the time, no language-learning app was combining AR with AI. Parmaxi and Demetriou\'s 2020 study found that 23.9% of AR programmes studied supported vocabulary acquisition, 12.7% reading, 9.9% speaking and 8.5% writing. AR was already being used to teach vocabulary and reading, which was enough to test it.',
            'AI was the other half: personalised pacing, real-time pronunciation feedback and conversation practice, put in front of the user instead of running in the background for analytics.',
          ],
        },
        {
          type: 'media', side: 'right',
          img: drawn('survey', 'Survey of 25 people, each drawn as a face: would they use an app with AI? 68% very likely, 20% maybe, 12% unlikely', {
            question: 'Would you use an app with AI functionality?', count: '25 people surveyed', yes: 'Very likely', maybe: 'Maybe', no: 'Unlikely',
          }),
          heading: 'Testing for Resistance',
          text: [
            'I surveyed 25 people on whether they\'d use an app with an AI function. Not to gauge enthusiasm, but to check whether it would turn people away. 68% very likely, 20% maybe, 12% unlikely. Low enough resistance to build on.',
          ],
        },
      ],
    },
    {
      title: 'Where AR Earns Its Place',
      blocks: [
        { type: 'h2', text: 'Two Users, Two Objections (Personas)' },
        {
          type: 'cols',
          cols: [
            { label: 'Jerry Thorne', text: ['Jerry, 23, is an Auckland university student who wants a second language on his CV. He found existing apps too gamified and colourful. A kid\'s app. He\'d be embarrassed to use one in public.'] },
            { label: 'Jane Cooper', text: ['Jane works in AI development and is learning Chinese ahead of a move. She wants to see AI used properly rather than hidden in the background. She\'s strongly introverted and only wants to speak once she\'s confident.'] },
          ],
        },
        { type: 'h2', text: 'Mapping the Flow Before Designing Anything' },
        { type: 'wide', img: drawn('flow', 'User flow from registration and language selection, through AR setup and lessons, to module completion, with the steps that use AR and AI picked out', {
          keyAction: 'Action', keyPage: 'Page', keyAi: 'Where AR and AI come in',
          register: 'User registration', language: 'Language selection', preferences: 'Learning preferences for AI to adapt to', settings: 'Settings and personalisation', arSetup: 'AR setup',
          traditional: 'Traditional learning, personalised by AI', progress: 'Progress tracking', arLearning: 'AR language learning', help: 'Help and support', review: 'Review and analysis',
          talk: 'Talk with an AI to practise speaking and writing', done: 'Module completion',
        }) },
        {
          type: 'cols', heading: 'Double Diamond',
          cols: [{ text: ['In the Double Diamond, defining what the solution needs to do comes before designing it, so user flows came first. Building them forced me to work out where AR and AI earned their place rather than being added because they were interesting. Whether users would care about those features at all shaped the flow more than anything else.'] }],
        },
      ],
    },
    {
      title: 'Three Rounds, One Finding',
      blocks: [
        { type: 'h2', text: 'Wireframing' },
        {
          type: 'media', side: 'left',
          img: img('12-wireframing-v2', 'Low fidelity grey wireframes of the main app screens'),
          heading: 'Low Fidelity',
          text: ['I tested with six people each round. This one found two things. The first was volume: "an overwhelming amount of information for such a mobile phone format." The second was sizing, and almost every tester agreed. I hadn\'t noticed because I\'d been designing zoomed in on a desktop.',
            'One piece of feedback supported the idea: the AR conversation feature felt more effective because it doesn\'t just teach grammar and sentence structures.'],
        },
        { type: 'h2', text: 'Colour, and Why Blue' },
        {
          type: 'media', side: 'left',
          img: img('13-colour-blue-v2', 'Mid fidelity app screens in blue and white'),
          heading: 'At mid fidelity I set a 60/30/10 colour rule.',
          text: ['Blue for focus, which matters in an education context, and for trust, which matters more than usual here. AR and AI carry a trust problem, and the interface needed to work against that rather than add to it. White keeps AR overlays crisp and legible. A lighter blue is the accent.'],
        },
        { type: 'h2', text: 'The Illustration Change' },
        {
          type: 'media', side: 'left',
          img: img('14-illustration-change', 'Original screen with Humaaans illustrations next to the updated screen with shigureni illustrations'),
          heading: 'Mid Fidelity',
          text: [
            'Early feedback was that the icons didn\'t blend with the illustrations, so I swapped the whole set from Humaaans by Pablo Stanley to shigureni. I showed both versions in testing, and users agreed the new set felt more playful and more engaging.',
            'The same round found the homepage over-reliant on white, and too many unnecessary pages. User chatting was buried so deep testers didn\'t know it existed until I pointed it out.',
          ],
        },
        { type: 'h2', text: 'The Design System' },
        {
          type: 'viewer',
          imgs: [
            img('15-design-system-1-v5', 'Type scale using Nunito and Inter'),
            img('16-design-system-2-v3', 'Primary, secondary and media buttons in their different states'),
            img('17-design-system-3-v4', 'Input fields in normal, focus, error and disabled states'),
            img('18-design-system-4-v5', 'Colour palette with blues, whites, shadows and a gradient'),
            img('19-design-system-5-v3', 'Icon sizes at 72, 37 and 32 pixels on their grids'),
            img('19-design-system-5b-v2', 'Essential icon set, status icons and loaders'),
            img('20-design-system-6-v3', 'Content cards for speaking, writing, listening, reading, and AR and AI'),
            img('20-design-system-6b-v2', 'Module, progress and study chart cards, with the mobile grid'),
          ],
        },
        { type: 'h2', text: 'Four Flows at High Fidelity' },
        { type: 'label', text: 'Onboarding' },
        { type: 'wide', img: img('21-flow-onboarding-v4', 'Strip of onboarding screens from choosing a language to picking hobbies and interests', { width: 2600, height: 731, phone: { src: '/images/artikulate/artikulate-21-flow-onboarding-phone-v2.webp', width: 1080, height: 1120 } }) },
        { type: 'p', text: ['Try the onboarding yourself below. It follows the Cantonese path, the language I grew up speaking at home.'] },
        { type: 'prototype' },
        { type: 'label', text: 'AR / AI Setup' },
        { type: 'wide', img: img('23-flow-ar-ai-setup-v3', 'Strip of AR and AI setup screens, including scanning the room and setting up voice recognition', { width: 2600, height: 731, phone: { src: '/images/artikulate/artikulate-23-flow-ar-ai-setup-phone-v2.webp', width: 1080, height: 1120 } }) },
        { type: 'label', text: 'AR / AI Tasks' },
        { type: 'wide', img: img('25-flow-ar-ai-tasks-v3', 'Strip of AR and AI task screens with right and wrong answers', { width: 2600, height: 502, phone: { src: '/images/artikulate/artikulate-25-flow-ar-ai-tasks-phone-v2.webp', width: 1047, height: 1308 } }) },
        { type: 'label', text: 'Traditional Learning Tasks' },
        { type: 'wide', img: img('26-flow-traditional-tasks-v3', 'Strip of three tasks: picking the right character, matching pinyin to characters and writing 你 stroke by stroke', { width: 2600, height: 503, phone: { src: '/images/artikulate/artikulate-26-flow-traditional-tasks-phone-v2.webp', width: 1047, height: 1311 } }) },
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
            { text: 'Six people, three tasks: create an account, complete the AI and AR tasks, study using traditional teaching. Seven questions, to check whether other people saw a real use for AR and AI in education too.' },
            { text: 'Most users found the experience enjoyable. One said that if the application existed, it would be a strong competitor against others.' },
          ],
        },
        {
          type: 'callout',
          title: 'The Same Problem, Three Times',
          text: ['The most common feedback was still too much information. It came up at low, mid and high fidelity, and testers found the onboarding a bit too long as well. Either I kept under-fixing it, or the concept wants to hold more than a phone screen comfortably can. Three rounds of the same finding is a signal about the design, not the testers.'],
        },
      ],
    },
    {
      title: 'What I Couldn\'t Test',
      blocks: [
        { type: 'h2', text: 'What Got Built' },
        {
          type: 'media', side: 'left',
          img: img('30-what-got-built-v4', 'Three app screens on phones: choosing a language by region, the dashboard, and an AR role play at a till with answers to choose'),
          heading: 'High-Fi Screens',
          text: ['Language selection by region. A dashboard showing progress, identified weak points, and entry into AR conversation, with writing and speaking scored as percentages. Modules organised by HSK level. AR role-play scenes with responses chosen in the scene.'],
        },
        { type: 'h2', text: 'Bezel' },
        {
          type: 'media', side: 'left',
          img: img('37-bezel-v2', 'AR scene built in Bezel with a 3D figure and Chinese answer options'),
          text: [
            'I tried to build a working AR prototype. Bezel looked perfect: AR functionality inside a Figma-like environment, with Figma integration. But it was in beta, and it couldn\'t be interactive in AR mode. So the part of the concept everything else depended on had to be presented as flat mockups.',
            'That\'s the biggest upset of the project. Test users couldn\'t experience the thing I was asking them to evaluate.',
          ],
        },
        { type: 'h2', text: 'Where It Landed' },
        {
          type: 'media', side: 'left',
          img: img('38-where-it-landed', 'ARtikulate shown on two monitors at the graduation exhibition'),
          heading: 'Academic Result',
          text: [
            'Shown at the graduation exhibition and graded B+, with the feedback that the solution slightly missed the mark.',
            'I agree with that, and Bezel is most of the reason. What the testing did establish is that people could see a use for it. What it couldn\'t establish is whether my execution of it works, because nobody got to use it properly.',
            'It would also rely on a more accurate AI with more data behind it than existed in 2023.',
          ],
        },
        { type: 'h2', text: 'What I\'d Do Differently' },
        {
          type: 'callout',
          title: 'What Could\'ve Changed?',
          text: [
            'Three rounds of testing found the same problem, too much information. When testers keep saying the same thing, it\'s the design that has to change, so next time I\'d cut before I add.',
            'Bezel had Figma integration, then pivoted its focus to game design. Tools have moved on since 2023, so the part I couldn\'t test then could be tested now.',
          ],
        },
        { type: 'callout', title: 'The Takeaway', text: ['If I picked this up again, I wouldn\'t build more screens. I\'d build one AR scene, ordering a coffee. A few people would practise in it, and a few would practise the same order on a plain screen. The next day, without the phone, I\'d see who could still order.'] },
      ],
    },
  ],
};

export default study;
