export const profile = {
  name: '梨花詩',
  enName: 'Lihua Shi',
  role: 'Playable 创意策划',
  status: '大四 · 2027 届',
  intent: 'Playable 创意策划',
  location: '游族网络实习中',
  email: '2926044894@qq.com',
  tagline: '有两段 Cocos 开发功底，现在专注 Playable 创意策划与 0→1 独立落地',
  summary: '懂策划、懂美术表达、也懂代码落地，借助 AI 工作流把好点子快速做成能跑量的试玩广告',
}

export const navItems = [
  { label: '首页', anchor: 'top', page: 'home' },
  { label: '工具', anchor: null, page: 'tools' },
  { label: '游戏', anchor: null, page: 'play' },
  { label: '实习', anchor: null, page: 'internship' },
]

export const basics = [
  { label: '当前', value: '游族网络 · 在岗' },
  { label: '岗位', value: 'Playable 创意策划' },
  { label: '经历', value: '三段实习经历' },
  { label: 'AI 消耗', value: '1,000W+ Tokens' },
]

export const heroTags = [
  'Playable 策划',
  'Cocos Creator',
  'Vibe Coding',
  'TypeScript',
  '多渠道试玩',
  '自研工作台',
]

// 首页 AI 订阅与重度使用凭证
export const aiSubscriptions = [
  { name: 'Gemini Pro', vendor: 'Google 官方订阅', tag: 'PRO' },
  { name: 'ChatGPT Plus', vendor: 'OpenAI 官方订阅', tag: 'PLUS' },
]

export const aiHighlights = [
  {
    value: '1,000W+',
    label: '累计 AI Tokens',
    desc: '长期重度实战沉淀，协作节奏稳定',
  },
  {
    value: '100+',
    label: '交付 Playable 试玩',
    desc: '覆盖 AppLovin、TikTok、Facebook、微信',
  },
  {
    value: '3 小时',
    label: '最快单款 0→1',
    desc: '创意、美术到开发打包独立闭环',
  },
]

export const aiWorkflowPoints = [
  '自研 Vibe Coding 工作流，串起创意拆解、美术与代码落地',
  '自研 Playable 工作台，整合开发、打包、时间轴与压包',
  '兼顾策划爽点与工程质量，按商业交付标准快速迭代',
]

// 首页展示的实习经历摘要（按时间倒序，最新在最上面）
export const experiences = [
  {
    id: 'exp-yoozoo',
    period: '2026.10 – 至今',
    title: '游族网络 · Playable 创意策划',
    desc: '交付 100+ 款试玩与 3–5 款工具，自研工作台，最快 3 小时完成单款 0→1 落地',
    tags: ['创意策划', '100+ 试玩', 'Playable 工作台', 'Vibe Coding'],
  },
  {
    id: 'exp-xingxing',
    period: '2026.07 – 2026.09',
    title: '福州猩猩互娱 · Cocos 游戏开发',
    desc: '完成 10+ 开发任务，自研 MCP 全员使用提效 50%，掌握多渠道打包规则',
    tags: ['Cocos 开发', '自研 MCP', '提效 50%'],
  },
  {
    id: 'exp-qili',
    period: '2026.01 – 2026.03',
    title: '武汉奇力造物 · Cocos 游戏开发',
    desc: '参与《鼠宝冲冲冲》研发，打牢 Cocos、TypeScript 与 Git 协作基础',
    tags: ['Cocos 开发', 'TypeScript', 'Git 协作'],
  },
]

export const processSteps = [
  { step: '01', title: '看见玩法', desc: '前 3 秒用清晰目标让人看懂要干什么' },
  { step: '02', title: '动手有反馈', desc: '第一次操作就有触感、音效和视觉奖励' },
  { step: '03', title: '留一个钩子', desc: '在最爽的地方收尾，把差一点赢变成转化' },
]

// 首页展示的自研工具数量（避免首页为了读 .length 而加载整包 tools 数据）
// 增删 src/data/tools/index.js 里的工具时请同步更新此处
export const showcaseToolCount = 5

// 首页精选代表作（彩虹炮阵 1.28MB 3D 精品试玩置顶）
export const featuredWorkIds = ['rainbow-cannon', 'vegetable-ninja', 'balls', 'pindou']

// 封面标题偏上的作品，在 1.15 / 1:1 裁切时上移取景，防止标题被切掉
export const topCropWorkIds = new Set([
  'rainbow-cannon',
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
