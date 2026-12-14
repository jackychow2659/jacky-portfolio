// The ARtikulate onboarding prototype: screens exported from Jacky's Figma file,
// with the tap areas rebuilt from the Figma prototype's links.
// Coordinates are in the 390 x 844 frame.

export interface ProtoHotspot {
  x: number; y: number; w: number; h: number;
  label: string; labelZh: string;
  to?: string;
  back?: true;
  note?: string; noteZh?: string;
}
export interface ProtoScreen {
  id: string; src: string; alt: string; altZh: string;
  guide: string; guideZh: string;
  auto?: { after: number; to: string };
  tapAnywhere?: string;
  end?: true;
  hotspots: ProtoHotspot[];
  /** The blue circle behind the screen: centre x, y and radius in the 390 x 844 frame.
      Blue screens use a radius big enough to cover everything. */
  blob: [number, number, number];
  /** The image is the screen's content only (background keyed out), drawn over the live background */
  cut?: true;
  /** Live motion recreated from the Figma prototype */
  fx?: 'spin' | 'slider' | 'waves';
  /** Pick as many options as you like: taps toggle them, and a Continue button (blue or white)
      appears once one is picked, leading to `next`. `art` fades the illustration out to make room */
  multi?: { next: string; cta: 'blue' | 'white'; art?: true };
}

type Box = [number, number, number, number];
const hs = ([x, y, w, h]: Box, label: string, labelZh: string, to: string): ProtoHotspot => ({ x, y, w, h, label, labelZh, to });
const dead = ([x, y, w, h]: Box, label: string, labelZh: string, note: string, noteZh: string): ProtoHotspot => ({ x, y, w, h, label, labelZh, note, noteZh });
const back = (box: Box = [8, 26, 48, 48]): ProtoHotspot => ({ x: box[0], y: box[1], w: box[2], h: box[3], label: 'Back', labelZh: '返回', back: true });
/** Full-width answer rows (white pills on blue), 56px apart. */
const rows = (top: number, labels: [string, string][], to: string, gap = 56): ProtoHotspot[] =>
  labels.map(([en, zh], i) => hs([26, top + i * gap, 339, 44], en, zh, to));
const src = (id: string) => `/images/artikulate/proto/${id}.webp`;

const continentNote = 'Only Asia is built in this prototype.';
const continentNoteZh = '这个原型只做了亚洲的流程。';
const countryNote = 'Only Hong Kong (Cantonese) is built in this prototype.';
const countryNoteZh = '这个原型只做了香港（粤语）的流程。';

const hobbies: [string, string, Box][] = [
  ['Fashion', '时尚', [24, 210, 104, 37]], ['Gaming', '游戏', [143, 210, 105, 37]], ['Sports', '运动', [263, 210, 94, 37]],
  ['Reading', '阅读', [24, 254, 109, 37]], ['Drawing', '绘画', [148, 254, 112, 37]], ['Yoga', '瑜伽', [275, 254, 79, 37]],
  ['Outdoors', '户外', [24, 298, 119, 37]], ['Design', '设计', [158, 298, 98, 37]], ['Anime', '动漫', [271, 298, 93, 37]],
  ['Chess', '国际象棋', [24, 342, 89, 37]], ['Graphic Design', '平面设计', [128, 342, 173, 37]],
  ['Dance', '舞蹈', [24, 386, 91, 37]], ['Films', '电影', [130, 386, 84, 37]], ['Nail Art', '美甲', [229, 386, 106, 37]],
  ['Music Listening', '听音乐', [24, 430, 174, 37]], ['Editing', '剪辑', [213, 430, 98, 37]],
  ['Pet Care', '宠物护理', [24, 474, 112, 37]], ['Painting', '油画', [151, 474, 109, 37]], ['Figma', 'Figma', [275, 474, 90, 37]],
  ['Studies', '学习', [24, 518, 102, 37]], ['Weight Training', '力量训练', [141, 518, 179, 37]],
  ['Travel', '旅行', [24, 562, 90, 37]], ['Pets', '宠物', [129, 562, 74, 37]], ['Maze', '迷宫', [218, 562, 82, 37]],
  ['Socialising', '社交', [24, 606, 131, 37]], ['Technology', '科技', [170, 606, 138, 37]],
  ['Manga', '漫画', [24, 650, 96, 37]], ['Astrology', '星座', [135, 650, 123, 37]],
];

// How each screen is drawn: its blue circle, and for most screens a content-only image
// (background keyed out) so the background can move between screens the way Smart Animate does.
const LOOK: Record<string, { blob: [number, number, number]; cut?: string; fx?: ProtoScreen['fx']; multi?: ProtoScreen['multi'] }> = {
  load: { blob: [426.8, -0.8, 0], cut: 'load', fx: 'spin' },
  welcome: { blob: [426.8, -0.8, 175.4], cut: 'welcome' },
  continent: { blob: [465, -39, 1000], cut: 'continent' },
  asia: { blob: [465, -39, 136.5], cut: 'asia' },
  know: { blob: [465, -39, 1000], cut: 'know' },
  practice: { blob: [465, -39, 1000], cut: 'practice' },
  level: { blob: [465, -39, 1000], cut: 'level' },
  goals: { blob: [465, -39, 1000], cut: 'goals', multi: { next: 'time', cta: 'white', art: true } },
  time: { blob: [465, -39, 1000], cut: 'time' },
  know2: { blob: [465, -39, 1000], cut: 'know2' },
  when: { blob: [465, -39, 136.5], cut: 'when', fx: 'slider' },
  hobbies: { blob: [465, -39, 136.5], cut: 'hobbies', multi: { next: 'age', cta: 'blue' } },
  age: { blob: [465, -39, 1000], cut: 'age' },
  success: { blob: [465, -39, 1000], cut: 'success' },
  ar: { blob: [465, -39, 136.5], cut: 'ar' },
  arno: { blob: [465, -39, 1000], cut: 'arno' },
  ai: { blob: [465, -39, 136.5], cut: 'ai' },
  aino: { blob: [465, -39, 1000], cut: 'aino' },
  voice: { blob: [465, -39, 136.5], cut: 'voice' },
  listen: { blob: [465, -39, 1000], cut: 'listen', fx: 'waves' },
  aiok: { blob: [465, -39, 136.5], cut: 'aiok' },
  reg: { blob: [465, -39, 136.5], cut: 'reg' },
  returning: { blob: [465, -39, 1000], cut: 'back' },
  armove: { blob: [465, -39, 136.5] },
  armove2: { blob: [465, -39, 136.5] },
  arhold: { blob: [465, -39, 136.5] },
  ardone: { blob: [465, -39, 136.5] },
  home: { blob: [465, -39, 1000] },
};

const screens: (Omit<ProtoScreen, 'blob'> & Partial<Pick<ProtoScreen, 'blob'>>)[] = [
  // Loading: the spinner turns, then the welcome screen comes in
  { id: 'load', src: src('load'), alt: 'Loading spinner', altZh: '加载动画', guide: 'Opening ARtikulate', guideZh: '正在打开 ARtikulate', auto: { after: 2600, to: 'welcome' }, hotspots: [] },

  {
    id: 'welcome', src: src('welcome'), alt: 'Welcome to ARtikulate, with Sign In and Sign Up buttons', altZh: '欢迎来到 ARtikulate，有登录和注册按钮',
    guide: 'Tap Sign Up to go through onboarding, or Sign In as a returning user.', guideZh: '点击注册体验引导流程，或者以老用户身份登录。',
    hotspots: [
      hs([61, 377, 267, 44], 'Sign In', '登录', 'returning'),
      hs([61, 434, 267, 44], 'Sign Up', '注册', 'continent'),
      dead([220, 488, 104, 20], 'Forgot Password', '忘记密码', 'Password reset isn\'t part of this prototype.', '这个原型不包含重置密码。'),
    ],
  },

  // Language
  {
    id: 'continent', src: src('continent'), alt: 'Please select language you wish to learn, categorised by continent', altZh: '请选择你想学的语言，按大洲分类',
    guide: 'Choose Asia to continue.', guideZh: '选择亚洲继续。',
    hotspots: [
      back(),
      hs([26, 212, 336, 68], 'Asia', '亚洲', 'asia'),
      dead([26, 292, 336, 68], 'Europe', '欧洲', continentNote, continentNoteZh),
      dead([26, 372, 336, 68], 'Africa', '非洲', continentNote, continentNoteZh),
      dead([26, 452, 336, 68], 'Americas', '美洲', continentNote, continentNoteZh),
      dead([26, 532, 336, 68], 'Oceania', '大洋洲', continentNote, continentNoteZh),
    ],
  },
  {
    id: 'asia', src: src('asia'), alt: 'Languages in Asia: China, Hong Kong, Korea, Japan, Vietnam, Malaysia', altZh: '亚洲的语言：中国、香港、韩国、日本、越南、马来西亚',
    guide: 'Choose Hong Kong (Cantonese) to continue.', guideZh: '选择香港（粤语）继续。',
    hotspots: [
      back(),
      dead([27, 212, 336, 68], 'China (Mandarin)', '中国（普通话）', countryNote, countryNoteZh),
      hs([27, 292, 336, 68], 'Hong Kong (Cantonese)', '香港（粤语）', 'know'),
      dead([27, 372, 336, 68], 'Korea', '韩国', countryNote, countryNoteZh),
      dead([27, 452, 336, 68], 'Japan', '日本', countryNote, countryNoteZh),
      dead([27, 532, 336, 68], 'Vietnam', '越南', countryNote, countryNoteZh),
      dead([27, 612, 336, 68], 'Malaysia', '马来西亚', countryNote, countryNoteZh),
    ],
  },
  {
    id: 'know', src: src('know'), alt: 'Did you know: Cantonese is spoken by an estimated 100 million people worldwide', altZh: '你知道吗：全世界估计有 1 亿人说粤语',
    guide: 'Tap anywhere to continue.', guideZh: '点击任意位置继续。', tapAnywhere: 'practice', hotspots: [],
  },

  // Personalisation
  {
    id: 'practice', src: src('practice'), alt: 'What would you like to practice with the AI: Speaking, Reading or Writing', altZh: '你想用 AI 练习什么：口语、阅读或写作',
    guide: 'Pick what you\'d like to practise with the AI.', guideZh: '选择想用 AI 练习的内容。',
    hotspots: [back(), ...rows(205, [['Speaking Practice', '口语练习'], ['Reading Practice', '阅读练习'], ['Writing Practice', '写作练习']], 'level')],
  },
  {
    id: 'level', src: src('level'), alt: 'How is your Chinese (Cantonese)', altZh: '你的中文（粤语）水平如何',
    guide: 'Pick any answer.', guideZh: '选择任意一个答案。',
    hotspots: [back(), ...rows(212, [['Non-existent', '完全不会'], ['I know a little', '会一点'], ['I have learnt in the past', '以前学过']], 'goals')],
  },
  {
    id: 'goals', src: src('goals'), alt: 'What are your goals, select all that apply', altZh: '你的目标是什么，可多选',
    guide: 'Pick as many goals as you like, then tap Continue.', guideZh: '可以选择多个目标，然后点击继续。',
    hotspots: [back(), ...rows(212, [
      ['Have conversations in Chinese', '用中文对话'], ['Speak Chinese fluently', '说流利的中文'], ['Be able to read Chinese', '能读中文'],
      ['Be able to write Chinese', '能写中文'], ['Understand Cantonese culture', '了解粤语文化'], ['Interact with family and friends', '和家人朋友交流'],
      ['Understand the basics', '掌握基础'],
    ], 'time')],
  },
  {
    id: 'time', src: src('time'), alt: 'How much time would you like to practice daily', altZh: '你每天想练习多长时间',
    guide: 'Pick a daily practice time.', guideZh: '选择每天的练习时长。',
    hotspots: [back(), ...rows(212, [['10 minutes a day', '每天 10 分钟'], ['20 minutes a day', '每天 20 分钟'], ['30+ minutes a day', '每天 30 分钟以上']], 'know2')],
  },
  {
    id: 'know2', src: src('know2'), alt: 'Did you know: with 10 minutes a day that\'s 400 words per month', altZh: '你知道吗：每天 10 分钟，一个月就是 400 个单词',
    guide: 'Tap anywhere to continue.', guideZh: '点击任意位置继续。', tapAnywhere: 'when', hotspots: [],
  },
  {
    id: 'when', src: src('when'), alt: 'When would you like to start learning, set to 12:00 AM', altZh: '你想什么时候开始学习，设为上午 12:00',
    guide: 'Drag the slider to pick a time, then tap Continue.', guideZh: '拖动滑块选择时间，然后点击继续。',
    hotspots: [back([18, 20, 44, 44]), hs([27, 704, 335, 51], 'Continue', '继续', 'hobbies')],
  },
  {
    id: 'hobbies', src: src('hobbies'), alt: 'What are some of your hobbies and interests', altZh: '你有哪些爱好和兴趣',
    guide: 'Pick as many hobbies as you like, then tap Continue. It helps the AI personalise tasks.', guideZh: '可以选择多个爱好，然后点击继续。AI 会据此个性化学习任务。',
    hotspots: [back([18, 20, 44, 44]), ...hobbies.map(([en, zh, box]) => hs(box, en, zh, 'age'))],
  },
  {
    id: 'age', src: src('age'), alt: 'How old are you', altZh: '你的年龄',
    guide: 'Pick an age range.', guideZh: '选择年龄段。',
    hotspots: [back(), ...rows(212, [['Under 18', '18 岁以下'], ['18 to 25', '18 至 25 岁'], ['25 to 35', '25 至 35 岁'], ['35 to 45', '35 至 45 岁'], ['45 to 55', '45 至 55 岁'], ['Over 55', '55 岁以上']], 'reg')],
  },
  {
    id: 'success', src: src('success'), alt: 'Success, with a tick and a Continue button', altZh: '成功，带对勾和继续按钮',
    guide: 'Tap Continue.', guideZh: '点击继续。',
    hotspots: [back(), hs([27, 704, 335, 51], 'Continue', '继续', 'ar')],
  },

  // AR setup
  {
    id: 'ar', src: src('ar'), alt: 'Would you like to set up the AR functionalities that this app offers', altZh: '你想设置这个应用的 AR 功能吗',
    guide: 'Set up AR, or choose Set up later.', guideZh: '设置 AR，或者选择稍后设置。',
    hotspots: [back([40, 18, 40, 40]), hs([69, 455, 252, 51], 'Continue', '继续', 'armove'), hs([140, 515, 110, 26], 'Set up later', '稍后设置', 'arno')],
  },
  {
    id: 'arno', src: src('arno'), alt: 'Are you sure you will lose access to our AR features', altZh: '确定要放弃 AR 功能吗',
    guide: 'Skip AR, or go back and set it up.', guideZh: '跳过 AR，或者返回设置。',
    hotspots: [hs([69, 454, 252, 51], 'Yes I am sure', '是的，我确定', 'ai'), hs([96, 514, 200, 26], 'Actually I want to set it up', '我还是想设置', 'armove')],
  },
  {
    id: 'armove', src: src('armove'), alt: 'Camera view of a room: slowly move your device from side to side to scan the surroundings', altZh: '房间的相机画面：慢慢左右移动设备来扫描周围环境',
    guide: 'Scanning the room. The camera is simulated here.', guideZh: '正在扫描房间，这里的相机画面是模拟的。', auto: { after: 2200, to: 'armove2' }, hotspots: [],
  },
  {
    id: 'armove2', src: src('armove2'), alt: 'Scan instructions with a Continue button', altZh: '扫描说明和继续按钮',
    guide: 'Tap Continue.', guideZh: '点击继续。',
    hotspots: [hs([69, 536, 252, 51], 'Continue', '继续', 'arhold')],
  },
  {
    id: 'arhold', src: src('arhold'), alt: 'Keep your device balanced while we scan', altZh: '扫描时请保持设备平稳',
    guide: 'Hold still while it scans.', guideZh: '扫描时保持不动。', auto: { after: 2000, to: 'ardone' }, hotspots: [],
  },
  {
    id: 'ardone', src: src('ardone'), alt: 'Scan complete, with a tick', altZh: '扫描完成，带对勾',
    guide: 'Room scanned.', guideZh: '房间扫描完成。', auto: { after: 1300, to: 'ai' }, hotspots: [],
  },

  // AI setup
  {
    id: 'ai', src: src('ai'), alt: 'Would you also like to set up the AI Chat features', altZh: '你还想设置 AI 聊天功能吗',
    guide: 'Set up AI chat, or choose Set up later.', guideZh: '设置 AI 聊天，或者选择稍后设置。',
    hotspots: [hs([69, 454, 252, 51], 'Continue', '继续', 'voice'), hs([140, 514, 110, 26], 'Set up later', '稍后设置', 'aino')],
  },
  {
    id: 'aino', src: src('aino'), alt: 'Are you sure you will lose access to our AI features', altZh: '确定要放弃 AI 功能吗',
    guide: 'Skip AI chat, or go back and set it up.', guideZh: '跳过 AI 聊天，或者返回设置。',
    hotspots: [hs([69, 454, 252, 51], 'Yes I am sure', '是的，我确定', 'home'), hs([96, 514, 200, 26], 'Actually I want to set it up', '我还是想设置', 'voice')],
  },
  {
    id: 'voice', src: src('voice'), alt: 'Microphone: please repeat these phrases for the AI to recognise your voice', altZh: '麦克风：请重复这些短语，让 AI 识别你的声音',
    guide: 'Tap Continue to start voice setup.', guideZh: '点击继续，开始声音设置。',
    hotspots: [back([18, 20, 44, 44]), hs([69, 665, 252, 51], 'Continue', '继续', 'listen')],
  },
  {
    id: 'listen', src: src('listen'), alt: 'Listening: Hello ARtikulate', altZh: '正在聆听：Hello ARtikulate',
    guide: 'Listening. The microphone is simulated here.', guideZh: '正在聆听，这里的麦克风是模拟的。', auto: { after: 2000, to: 'aiok' }, hotspots: [],
  },
  {
    id: 'aiok', src: src('aiok'), alt: 'Success: our AI will now interact with you in many ways', altZh: '成功：AI 现在会以多种方式与你互动',
    guide: 'Voice set up.', guideZh: '声音设置完成。', auto: { after: 1600, to: 'home' }, hotspots: [],
  },

  // Account
  {
    id: 'reg', src: src('reg'), alt: 'Create new account, with email, Facebook or Google', altZh: '创建新账号，可用邮箱、Facebook 或 Google',
    guide: 'Create the account, or choose Sign up later.', guideZh: '创建账号，或者选择稍后注册。',
    hotspots: [
      back([12, 24, 44, 44]),
      hs([27, 679, 335, 51], 'Continue', '继续', 'success'),
      hs([140, 734, 110, 22], 'Sign up later', '稍后注册', 'success'),
      hs([33, 451, 316, 48], 'Login with Facebook', '用 Facebook 登录', 'success'),
      hs([33, 521, 316, 48], 'Login with Google', '用 Google 登录', 'success'),
    ],
  },

  // Returning user
  { id: 'returning', src: src('back'), alt: 'Welcome back Jane Cooper', altZh: '欢迎回来，Jane Cooper', guide: 'Signing in as a returning user', guideZh: '以老用户身份登录', auto: { after: 1600, to: 'home' }, hotspots: [] },

  {
    id: 'home', src: src('home'), alt: 'Home screen: Welcome back, with lessons for reading, speaking, writing and listening, an AI chatbot and AR conversation', altZh: '主页：欢迎回来，有阅读、口语、写作和听力课程，以及 AI 聊天和 AR 对话',
    guide: 'That\'s onboarding done, ending on the home screen. Restart to try the other path.', guideZh: '引导流程到此结束，最后是主页。重新开始可以体验另一条路径。',
    end: true, hotspots: [],
  },
];

export const proto = {
  start: 'load',
  screens: screens.map((s): ProtoScreen => {
    const l = LOOK[s.id];
    return { ...s, blob: l.blob, ...(l.cut ? { cut: true as const, src: `/images/artikulate/proto/cut/${l.cut}.webp` } : {}), ...(l.fx ? { fx: l.fx } : {}), ...(l.multi ? { multi: l.multi } : {}) };
  }),
};
