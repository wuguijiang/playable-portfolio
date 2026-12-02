import zhilingqiuLogoImage from '../../assets/tools/zhilingqiu-logo.webp'
import zhilingqiuManagerImage from '../../assets/tools/zhilingqiu-manager.webp'
import zhilingqiuBallImage from '../../assets/tools/zhilingqiu-ball.webp'

export const zhilingqiuTool = {
  id: 'zhilingqiu',
  index: '05',
  navTitle: '指令球小扣',
  eyebrow: 'PROMPT CLIPBOARD / FLOATING BALL',
  title: '高频提示词',
  accent: '悬浮球直达',
  description: '面向 Cocos + Codex + MCP 开发流程的轻量提示词剪贴板工具。以透明置顶悬浮球常驻桌面，开发者无需切换窗口即可快速调用常用提示词，单击即写入系统剪贴板，按 Ctrl+V 粘贴到 Codex 对话框中使用。',
  tags: ['悬浮球剪贴板', '提示词管理', 'Codex 辅助', 'MCP 工作流'],
  image: zhilingqiuLogoImage,
  alt: '指令球小扣 Logo 与工具首页展示',
  caption: '透明置顶悬浮球，一键复制高频提示词直达 Codex。',
  theme: 'zhilingqiu',
  detailTitle: '指令球小扣',
  details: [
    ['透明置顶悬浮球', '以无边框透明窗口常驻桌面最上层，支持自由拖动并自动记忆位置，双击快速打开管理窗口。'],
    ['快捷提示词面板', '鼠标移入悬浮球即自动展开面板，根据悬浮球位置智能选择展开方向，单击提示词即写入系统剪贴板。'],
    ['提示词管理窗口', '三栏布局：左侧分组导航 + 中间提示词列表 + 右侧编辑面板，支持搜索、新建、编辑、分组拖拽排序与使用统计。'],
    ['数据导入导出', '支持导出全部提示词为 JSON 备份与团队共享，支持从 JSON 导入替换整个资料库，数据全部本地持久化。'],
  ],
  managerImage: zhilingqiuManagerImage,
  ballImage: zhilingqiuBallImage,
  coreFeatures: [
    {
      title: '透明置顶悬浮球',
      items: [
        '悬浮球以透明无边框窗口形式常驻桌面最上层，不遮挡编辑器内容',
        '支持自由拖动到屏幕任意位置，松手后自动记住位置并在下次启动时恢复',
        '双击悬浮球可快速打开提示词管理窗口',
        '主窗口最小化或关闭后，悬浮球自动恢复显示',
      ],
    },
    {
      title: '快捷提示词面板',
      items: [
        '鼠标移入悬浮球即自动展开提示词面板，无需点击',
        '面板根据悬浮球位置智能选择展开方向（左、右、上、下），避免超出屏幕边界',
        '面板默认显示 6 条常用提示词，超出部分可滚动查看',
        '单击任意提示词即写入系统剪贴板，面板底部显示"已复制，可回到 Codex 按 Ctrl+V 粘贴"提示',
        '鼠标移开后面板自动收起，延迟设计避免误触关闭',
      ],
    },
    {
      title: '提示词管理窗口',
      items: [
        '三栏布局：左侧分组导航 + 中间提示词列表 + 右侧编辑面板',
        '支持提示词的新建、编辑、删除、复制操作',
        '提示词分组管理：支持按分组筛选、新建自定义分组',
        '左侧分组支持拖拽排序，顺序本地持久化保存',
        '提示词搜索：支持按标题、内容、分组关键词搜索（快捷键 Ctrl+K 聚焦搜索框）',
        '收藏功能：标记为常用的提示词会显示在悬浮球快捷面板中',
        '使用次数统计：记录每条提示词的使用次数和最后使用时间',
        '排序号管理：修改排序号后自动重新编号，支持精确控制提示词顺序',
      ],
    },
    {
      title: '数据导入导出',
      items: [
        '支持将全部提示词导出为 JSON 文件，方便备份和团队共享',
        '支持从 JSON 文件导入提示词，支持替换整个资料库',
        '所有数据本地持久化存储，不需要账号或服务端',
      ],
    },
  ],
  builtinPrompts: [
    { order: '01', title: '测试 MCP', group: 'MCP', favorite: true },
    { order: '02', title: '编辑器优先规范', group: 'Cocos', favorite: true },
    { order: '03', title: '脚本与资源引用规范', group: 'Cocos', favorite: true },
    { order: '04', title: '项目整理执行规范', group: '项目整理', favorite: true },
  ],
  techStack: [
    { component: '桌面框架', tech: 'Electron', desc: '跨平台桌面应用基础，提供多窗口、系统托盘、剪贴板 API' },
    { component: '前端框架', tech: 'Vue 3 + TypeScript', desc: '响应式 UI，类型安全' },
    { component: '构建工具', tech: 'Vite', desc: '快速开发服务器和生产构建' },
    { component: '图标库', tech: 'Lucide', desc: '轻量 SVG 图标' },
    { component: '打包工具', tech: 'electron-builder', desc: 'Windows NSIS 安装程序生成' },
  ],
  windowArch: [
    { window: '主窗口', duty: '提示词管理界面', feature: '优先启动，关闭/最小化后自动恢复悬浮球' },
    { window: '悬浮球窗口', duty: '透明置顶小球', feature: '无边框透明，始终置顶，不显示在任务栏' },
    { window: '面板窗口', duty: '快捷提示词列表', feature: '按需展开，智能定位，延迟加载' },
  ],
  efficiency: {
    cocos: [
      { title: '编辑器优先', desc: '单击"编辑器优先规范"提示词，Codex 会优先通过 MCP 在编辑器内完成节点创建、组件挂载和属性配置，避免运行时动态创建' },
      { title: '引用规范', desc: '使用"脚本与资源引用规范"提示词，强制通过 @property 绑定引用，杜绝节点名称查找和硬编码资源路径' },
      { title: '安全整理', desc: '使用"项目整理执行规范"提示词，分阶段整理项目并逐项等待人工确认，不破坏现有玩法' },
      { title: '连接自检', desc: '使用"测试 MCP"提示词，快速验证 MCP 连接与会话状态，排查端口占用和会话失效问题' },
    ],
    codex: [
      { title: '无需切换窗口', desc: '悬浮球常驻桌面，在 Cocos 编辑器和 Codex 对话框之间无需切换窗口即可调用提示词' },
      { title: '一键复制粘贴', desc: '单击提示词即写入剪贴板，在 Codex 对话框按 Ctrl+V 即可粘贴，比手动输入节省数倍时间' },
      { title: '提示词复用', desc: '高频指令（如"测试 MCP"、"编辑器优先规范"）沉淀为固定条目，避免每次手动输入' },
      { title: '使用统计', desc: '通过使用次数追踪高频指令，优化提示词管理策略' },
    ],
  },
  faq: [
    { question: '悬浮球不显示？', answers: ['主窗口可能正在显示：双击系统托盘图标或关闭主窗口即可恢复悬浮球', '首次启动延迟：主窗口启动后约 900ms 才预热悬浮球窗口，请稍候', '位置超出屏幕：悬浮球位置会自动校正到屏幕可视范围内'] },
    { question: '快捷面板为空？', answers: ['快捷面板只显示标记为"常用"的提示词。在管理窗口中，编辑提示词时勾选"显示在悬浮球"选项即可将其加入快捷面板。'] },
    { question: '如何备份提示词？', answers: ['在管理窗口左下角点击"导出"按钮，可将全部提示词导出为 JSON 文件。需要恢复时点击"导入"按钮选择 JSON 文件即可。'] },
    { question: '数据存储在哪里？', answers: ['所有数据存储在本地，不需要账号或服务端。提示词数据存储在应用的 localStorage 中，窗口位置存储在 userData 目录的 window-state.json 文件中。卸载应用时如需保留数据，请先导出备份。'] },
  ],
  usageSteps: [
    {
      title: '悬浮球操作',
      items: [
        ['鼠标移入', '自动展开快捷提示词面板'],
        ['单击提示词', '将提示词内容写入系统剪贴板'],
        ['双击悬浮球', '打开提示词管理窗口'],
        ['拖动悬浮球', '移动到屏幕任意位置，松手后自动记忆'],
      ],
    },
    {
      title: '快捷面板使用流程',
      items: [
        ['Step 1', '将鼠标移到悬浮球上，面板自动展开'],
        ['Step 2', '面板中显示已收藏的常用提示词，按排序号排列'],
        ['Step 3', '点击需要的提示词，面板底部会显示"已复制"确认'],
        ['Step 4', '切换到 Codex 对话框，按 Ctrl+V 粘贴提示词'],
        ['Step 5', '将鼠标移开悬浮球和面板，面板自动收起'],
      ],
    },
  ],
}
