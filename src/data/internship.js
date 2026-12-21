import yoozooLogo from '../assets/internship/yoozoo.webp'
import xingxingLogo from '../assets/internship/xingxing-huyu.webp'
import qiliLogo from '../assets/internship/qili-zaowu.webp'

// 实习总览指标
export const internshipStats = [
  { value: '3 段', label: '游戏公司实习' },
  { value: '100+', label: '交付 Playable' },
  { value: '3–5 款', label: '自研提效工具' },
  { value: '3 小时', label: '最快单款 0→1' },
]

// 实习经历（按时间倒序排列：越靠近今天越靠上）
export const internships = [
  {
    id: 'yoozoo',
    order: '03',
    current: true,
    stage: '当前在岗 · 创意策划',
    company: '游族网络股份有限公司',
    shortName: '游族网络',
    role: 'Playable 创意策划',
    period: '2026.10 – 至今',
    duration: '在岗',
    location: '上海',
    project: '100+ 试玩交付 · Playable 工作台',
    logo: yoozooLogo,
    logoBg: '#f97316',
    isSmallLogo: false,
    accent: '#ea580c',
    accentSoft: '#fff3ec',
    summary:
      '负责 Playable 创意策划与 0→1 独立落地，交付 100+ 款试玩广告与 3–5 款工具，自研工作台大幅加速多渠道迭代',
    metrics: [
      { value: '100+', label: '交付 Playable' },
      { value: '3 小时', label: '最快单款落地' },
      { value: '3–5 款', label: '自研工具' },
      { value: '4+ 渠道', label: '全平台覆盖' },
    ],
    responsibilities: [
      '独立完成从创意策划、美术到代码落地的全链路交付，最快 3 小时产出一款试玩广告',
      '主导自研 Playable 工作台，整合开发、打包、时间轴与内存压缩功能',
      '覆盖 AppLovin、TikTok、Facebook、微信小游戏等主流渠道规格与适配',
      '沉淀个人 Vibe Coding 工作流，用 AI 稳定加速创意验证与商业包交付',
    ],
    gains: [
      {
        title: '策划与落地一体化',
        desc: '既有创意视角也有开发底子，好点子不用干等排期，当天就能做成可玩版本',
      },
      {
        title: '平台化工具视野',
        desc: '把打包、时间轴、压包等重复环节收进自研工作台，持续压缩迭代成本',
      },
      {
        title: '多渠道交付经验',
        desc: '熟知各主流海外与国内广告平台的包体、交互和过审要求',
      },
    ],
    channels: ['AppLovin', 'TikTok', 'Facebook', '微信小游戏'],
    tags: ['Playable 创意策划', '100+ 试玩', 'Playable 工作台', 'Vibe Coding'],
    links: [
      { label: '体验在线试玩作品', to: '/play', primary: true },
      { label: '查看自研工具矩阵', to: '/tools', primary: false },
    ],
  },
  {
    id: 'xingxing-huyu',
    order: '02',
    current: false,
    stage: '全流程研发 · 工具提效',
    company: '福州猩猩互娱网络科技有限公司',
    shortName: '猩猩互娱',
    role: 'Cocos 游戏开发',
    period: '2026.07 – 2026.09',
    duration: '3 个月',
    location: '福州',
    project: '试玩广告全流程 · 自研 MCP',
    logo: xingxingLogo,
    logoBg: '#f9d22d',
    isSmallLogo: false,
    accent: '#0d8a72',
    accentSoft: '#e5f6f2',
    summary:
      '全流程对接策划、美术与测试并交付 10+ 开发任务，用 AI 自研 MCP 工具推广至全员使用，团队提效约 50%',
    metrics: [
      { value: '10+', label: '完成任务' },
      { value: '50%', label: '团队提效' },
      { value: '全员使用', label: 'MCP 覆盖' },
      { value: '多渠道', label: 'Cocos 打包' },
    ],
    responsibilities: [
      '全流程参与团队游戏与试玩广告开发，累计完成 10+ 个开发任务',
      '直接对接策划、美术与测试，高效完成需求拆解、资源接入与回归修复',
      '用 AI 自研 MCP 提效工具，团队同事全部在用，整体提效约 50%',
      '掌握游戏与试玩广告全流程研发，熟悉 Cocos 各渠道打包与压包规则',
    ],
    gains: [
      {
        title: '跨职能协同',
        desc: '摸透策划、美术、测试各自的关注点，沟通和推进效率明显提升',
      },
      {
        title: 'AI 提效落地',
        desc: '从真实痛点做出全团队天天在用的 MCP 工具，建立工程化提效思维',
      },
      {
        title: '全流程视野',
        desc: '打通从立项开发、效果打磨到各渠道合规打包的完整闭环',
      },
    ],
    channels: [],
    tags: ['Cocos 开发', '自研 MCP', '提效 50%', '试玩全流程'],
    links: [
      { label: '查看自研 MCP 工具', to: '/tools', primary: true },
      { label: '体验试玩作品', to: '/play', primary: false },
    ],
  },
  {
    id: 'qili-zaowu',
    order: '01',
    current: false,
    stage: '夯实基础 · 团队研发',
    company: '武汉奇力造物网络科技有限责任公司',
    shortName: '奇力造物',
    role: 'Cocos 游戏开发',
    period: '2026.01 – 2026.03',
    duration: '3 个月',
    location: '武汉',
    project: '《鼠宝冲冲冲》研发',
    logo: qiliLogo,
    logoBg: '#1d0d10',
    isSmallLogo: false,
    accent: '#c26a2a',
    accentSoft: '#fdf4ec',
    summary:
      '深度参与《鼠宝冲冲冲》团队研发，系统打通 Cocos Creator 引擎、TypeScript 编码与 Git 多人协作流程',
    metrics: [
      { value: '鼠宝冲冲冲', label: '参与项目' },
      { value: 'Cocos', label: '引擎实践' },
      { value: 'TypeScript', label: '规范编码' },
      { value: 'Git Flow', label: '团队协作' },
    ],
    responsibilities: [
      '深度参与《鼠宝冲冲冲》项目研发，跟进界面搭建、逻辑编写与日常联调',
      '系统学习 Cocos Creator 节点、组件生命周期、预制体与 UI 适配',
      '扎实掌握 TypeScript 语言特性与项目编码规范，养成模块拆分习惯',
      '完整实践 Git 团队协作流，熟练处理分支开发、规范提交与合并冲突',
    ],
    gains: [
      {
        title: '引擎基本功',
        desc: '打牢 Cocos 开发链路，能独立完成常用场景搭建与基础表现调优',
      },
      {
        title: '代码规范意识',
        desc: '建立类型思维和组件化结构，明显减少低级报错与返工',
      },
      {
        title: '商业协作节奏',
        desc: '熟悉真实项目的分支管理、版本迭代与问题排查方式',
      },
    ],
    channels: [],
    tags: ['Cocos 开发', 'TypeScript', 'Git 协作', '《鼠宝冲冲冲》'],
    links: [],
  },
]

// 三阶段成长跃迁（从 01 到 03）
export const growthComparison = [
  {
    phase: '01 · 2026.01 – 03',
    company: '武汉奇力造物',
    title: '打牢 Cocos 开发基础',
    points: [
      '掌握 Cocos Creator 引擎与组件体系',
      '建立 TypeScript 与 Git 团队协作习惯',
      '深度参与《鼠宝冲冲冲》版本迭代',
    ],
  },
  {
    phase: '02 · 2026.07 – 09',
    company: '福州猩猩互娱',
    title: '全流程协作与 MCP 提效',
    points: [
      '对接策划美术测试 交付 10+ 任务',
      '自研 MCP 全员使用 提效约 50%',
      '掌握试玩广告全流程与多渠道打包',
    ],
  },
  {
    phase: '03 · 2026.10 – 至今',
    company: '游族网络',
    title: '转型 Playable 创意策划',
    points: [
      '独立交付 100+ 试玩与 3–5 款工具',
      '自研工作台 打通打包时间轴与压包',
      '最快 3 小时完成单款 0→1 独立闭环',
    ],
  },
]
