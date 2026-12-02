export const profile = {
  name: '梨花詩',
  enName: 'Lihua Shi',
  role: 'Cocos 游戏开发',
  status: '大四 · 2027 届',
  intent: 'Cocos 游戏开发 · 试玩广告方向',
  location: '在校 · 可实习 / 全职',
  email: '2926044894@qq.com',
  tagline: '把前端与游戏双栈揉在一起，专注 Cocos 试玩广告的互动体验。',
  summary: '前端写 Vue，游戏用 Cocos Creator。习惯用 Codex 提效，把一个清晰的爽点压缩成用户愿意立刻点击的试玩广告。',
}

export const navItems = [
  { label: '首页', anchor: 'top', page: 'home' },
  { label: '工具', anchor: null, page: 'tools' },
  { label: '游戏', anchor: null, page: 'play' },
  { label: '联系', anchor: 'contact', page: 'home' },
]

export const basics = [
  { label: '状态', value: '大四 · 2027 届' },
  { label: '岗位', value: 'Cocos 游戏开发' },
  { label: '方向', value: '试玩广告 / H5 互动' },
  { label: '驻地', value: '可实习 · 可全职' },
]

export const heroTags = [
  'Cocos Creator',
  'TypeScript',
  'Vue 3',
  'Codex',
  'Playable Ads',
]

export const experiences = [
  {
    id: 'exp-playable',
    period: '近期',
    title: 'Cocos 试玩广告 · 个人项目',
    desc: '基于 Cocos Creator 制作多款试玩广告，覆盖 2D / 3D、合成、解压、消除、闯关与模拟经营等玩法。',
    tags: ['Cocos Creator', 'TypeScript', '试玩广告', 'MCP'],
  },
  {
    id: 'exp-web',
    period: '在校',
    title: 'Web 前端开发 · 课程与实践',
    desc: '用 Vue 3 + Vite 搭建过组件库、工具站与互动页面，习惯把 UI 与逻辑拆开。',
    tags: ['Vue 3', 'Vite', 'TypeScript', '组件化'],
  },
]

export const processSteps = [
  { step: '01', title: '看见玩法', desc: '用熟悉物件和清晰目标，让用户一眼看懂要做什么。' },
  { step: '02', title: '动手有反馈', desc: '第一次操作就要有触感、音效、视觉奖励，建立控制感。' },
  { step: '03', title: '留一个钩子', desc: '在最爽的地方停下，把"差一点就赢"变成下载动机。' },
]

// 首页精选代表作，按作品 id 映射到游戏页索引
export const featuredWorkIds = ['vegetable-ninja', 'balls', 'rabbit', 'pindou']

// 封面标题偏上的作品，在 1.15 / 1:1 裁切时上移取景，防止标题被切掉
export const topCropWorkIds = new Set([
  'meow-meow',
  '2048',
  'gobang',
  'tetris',
  'daxigua',
  'xiangqi',
  'rabbit',
  'vegetable-ninja',
  'civilizations-war',
  'balls',
])
