import desktopAssistantImage from '../../assets/tools/cocos-desktop-assistant.webp'
import assistantHome from '../../assets/tools/assistant-01-home.webp'
import assistantExt01 from '../../assets/tools/assistant-02-extinstall-1.webp'
import assistantExt02 from '../../assets/tools/assistant-03-extinstall-2.webp'
import assistantExtFolder from '../../assets/tools/assistant-04-extfolder.webp'
import assistantExtsThree from '../../assets/tools/assistant-05-exts-three.webp'
import assistantEmpty01 from '../../assets/tools/assistant-10-empty-1.webp'
import assistantEmpty02 from '../../assets/tools/assistant-11-empty-2.webp'
import assistantFolderBtn from '../../assets/tools/assistant-12-create-folder-btn.webp'
import assistantFolderResult from '../../assets/tools/assistant-13-folder-result.webp'
import assistantFolderTree from '../../assets/tools/assistant-14-folder-tree.webp'
import assistantSceneDefault from '../../assets/tools/assistant-15-scene-default.webp'
import assistantSceneBtn from '../../assets/tools/assistant-16-create-scene-btn.webp'
import assistantSceneResult from '../../assets/tools/assistant-17-scene-create-result.webp'
import assistantSceneHierarchy from '../../assets/tools/assistant-18-scene-hierarchy.webp'
import assistantSandboxEntry from '../../assets/tools/assistant-19-sandbox-entry.webp'
import assistantSandboxPreview from '../../assets/tools/assistant-20-sandbox-preview.webp'
import assistantImgTabs from '../../assets/tools/assistant-21-img-tabs.webp'
import assistantCompress from '../../assets/tools/assistant-22-compress.webp'
import assistantResize from '../../assets/tools/assistant-23-resize.webp'
import assistantEdit from '../../assets/tools/assistant-24-edit.webp'
import assistantMerge from '../../assets/tools/assistant-25-merge.webp'
import assistantFeedbackUI from '../../assets/tools/assistant-26-feedback-ui.webp'

export const assistantTool = {
  id: 'desktop-assistant',
  index: '02',
  navTitle: 'Cocos MCP 助手',
  eyebrow: 'COCOS DESKTOP ASSISTANT',
  title: '项目与 MCP',
  accent: '桌面控制台',
  description: '面向已打开 Cocos 项目的桌面控制台：集中查看项目、扩展、端口和 MCP 健康状态，把安装、连接测试、诊断和操作日志放在一处。',
  tags: ['项目发现', '扩展安装', 'MCP 诊断', '操作日志'],
  image: desktopAssistantImage,
  alt: 'Cocos MCP 助手桌面界面，包含已打开项目、扩展安装、诊断和操作日志',
  caption: '从项目发现到 MCP 健康状态，集中在同一个桌面控制台。',
  theme: 'assistant',
  detailTitle: 'Cocos MCP 助手',
  details: [
    ['已打开的 Cocos', '发现并汇总正在运行的 Cocos 项目，直接看到项目名、服务端口和进程状态。'],
    ['扩展与诊断', '把扩展安装、端口检测、连接测试和健康检查收进同一工作流。'],
    ['操作日志', '记录执行过程，方便回看项目发现、安装、检测和修复结果。'],
  ],
  homeOverview: {
    image: assistantHome,
    caption: 'Cocos MCP 助手 v3.1 界面：左侧项目列表 + 端口/ID状态、右侧结构工具三步法（检查现状 → 一键创建 → 对比验证），底部一键分析 / 批量诊断。',
  },
  scanProject: {
    impl: '工具通过 Windows 进程信息扫描正在运行的 CocosCreator.exe 和 CocosDashboard.exe，从启动参数中读取项目路径；随后检查项目是否包含 assets 目录，以及 project.json 或 settings 目录。',
    steps: [
      '在 Cocos Creator 中打开目标项目。',
      '启动「Cocos MCP 助手」。',
      '点击底部的「刷新项目」。',
      '在左侧项目列表中选择目标项目。',
      '在右侧「概览」查看扩展状态、MCP 端口、监听状态和健康状态。',
    ],
  },
  extInstall: {
    impl: '工具会将内置的 cocos-mcp-server、pa-framework-plugin、super-html 三个扩展安装到项目的 extensions 目录。安装时先复制到临时目录并校验入口文件和依赖，全部成功后再切换；失败时会回滚，避免破坏原有扩展。',
    installSteps: [
      '在左侧选择项目。',
      '打开「扩展安装」页。',
      '点击「安装三个扩展」。',
    ],
    gallery: [
      { src: assistantExt01, cap: '① 选中「扩展安装」导航 → 点击「安装三个扩展」（MCP服务 + PA框架 + HTML5构建插件）' },
      { src: assistantExt02, cap: '② 安装完成提示：三个扩展已安装到指定路径，需在 Cocos 引擎内手动启动服务器' },
    ],
    postInstall: [
      { src: assistantExtFolder, cap: '③ 项目根目录下出现 extensions 文件夹' },
      { src: assistantExtsThree, cap: '④ extensions 文件夹内包含三个插件：cocos-mcp-server / pa-framework-plugin / super-html' },
    ],
  },
  folderCreate: {
    impl: '仅当 assets 目录为空时，工具会创建标准目录：GameRes、resources、scene、scripts；其中 GameRes 下还会创建 anim、audio、effect、font、materials、models、spine 等分类目录。若已有资源，工具不会改动。',
    steps: [
      '先使用「检测空项目」确认 assets 为「空」。',
      '点击「创建资源文件夹」。',
      '在结果窗口确认已创建的目录。',
      '回到 Cocos Creator 资源管理器复查目录树（GameRes / resources / scene / scripts 等）。',
      '点击「输出当前项目结构」复查结果。',
    ],
    gallery: [
      { src: assistantEmpty01, cap: '① 第1步·检查现状 → 点击「检测空项目」' },
      { src: assistantEmpty02, cap: '② 分层检测结果：场景与资源相互独立' },
      { src: assistantFolderBtn, cap: '③ 第2步·一键创建 → 点击「创建资源文件夹」' },
      { src: assistantFolderResult, cap: '④ 创建结果：已创建 12 个标准资源目录' },
      { src: assistantFolderTree, cap: '⑤ Cocos Creator 中 assets/ 下资源文件夹层级' },
    ],
    note: '自定义资源文件夹将在 v1.1 版本上线。',
  },
  sceneTemplate: {
    impl: '工具通过 MCP 在空场景中创建标准节点层级，并为 UI 节点添加 cc.UITransform。默认结构包括 UI_3D、UI_2D、UIBegin、UIEnd、UIGame、AudioManager、GameManager 等节点。',
    steps: [
      '确保 MCP 服务已连接。',
      '确认当前场景为空或仅包含引擎默认节点（Canvas + Camera）。',
      '在「结构工具」页点击「创建场景模板」。',
      '回到 Cocos Creator 的层级管理器，确认 Canvas/UI_3D、UI_2D/UIBegin/UIEnd/UIGame 以及 AudioManager、GameManager 等节点已生成。',
      '点击「输出当前场景结构」进行复查。',
    ],
    gallery: [
      { src: assistantSceneDefault, cap: '① 场景示例：scene-2d 仅含 Canvas + Camera（引擎默认）' },
      { src: assistantSceneBtn, cap: '② 结构工具页点击「创建场景模板」' },
      { src: assistantSceneResult, cap: '③ 创建结果：10 个规范节点 + MCP 预检通过' },
      { src: assistantSceneHierarchy, cap: '④ Cocos 层级管理器中 UI_3D / UI_2D / UIBegin / UIEnd / UIGame / AudioManager / GameManager 已生成' },
    ],
  },
  sandbox: {
    impl: '试玩广告沙盒页面作为静态网页资源内嵌在桌面程序中。点击功能后，程序自动寻找一个可用的本机端口，通过 HttpListener 启动本地 HTTP 服务，并在默认浏览器中打开沙盒页面。页面资源（HTML/JS/CSS/图片）由程序直接提供；服务仅允许读取内置资源，并拦截非法路径访问。',
    steps: '点击底部「广告沙盒」，浏览器会自动打开预览页面：左侧渠道/机型设置（横竖屏切换、拖入 html 文件入口）、中间手机预览、右侧控制台面板。',
    gallery: [
      { src: assistantSandboxEntry, cap: '① 首页底部 → 点击「广告沙盒」按钮' },
      { src: assistantSandboxPreview, cap: '② 沙盒预览页：设置面板 + 手机预览 + 控制台' },
    ],
  },
  imageEditor: {
    impl: '图片压缩工具同样以内嵌网页方式发布。桌面程序启动本地 HTTP 服务并打开浏览器页面，页面在浏览器侧完成图片处理。工具内置 WebAssembly 图像编码资源，可使用 JPEG / PNG / WebP 编码；服务额外配置了跨域隔离响应头，使网页能够正常使用需要共享内存能力的 WebAssembly 图像处理模块。',
    tabs: ['压缩图片', '像素压缩', '调整图片大小', '编辑图片', '合并图片', '智能抠图'],
    features: [
      {
        name: '批量压缩图片',
        impl: '支持批量导入 JPG / PNG / WebP，提供三档压缩强度（轻度保画质 / 推荐平衡 / 极限压体积）。压缩后保持原始格式和像素尺寸；PNG / WebP 保留透明通道。后台 Worker 并发处理，根据 CPU 核心数自动调节并发数量。',
        steps: ['进入「压缩图片」页面。', '拖入图片或点击「选择图片」批量添加。', '选择轻度 / 推荐 / 极限。', '设置命名方式和输出位置。', '点击「开始压缩」。', '结果区单张或打包下载。'],
        image: assistantCompress,
      },
      {
        name: '调整图片大小',
        impl: '支持按像素或按比例批量调整宽高，可锁定原始比例（填宽自动算高）。支持超过 200% 的放大比例，并保持 JPG / PNG / WebP 的原格式输出。',
        settings: ['调整方式：按像素 / 按比例', '宽度和高度', '缩放百分比', '是否锁定原始比例', '导出文件名是否追加尺寸信息', '自动下载或输出到指定文件夹'],
        image: assistantResize,
      },
      {
        name: '图片编辑',
        impl: '浏览器本地图片编辑画布，对单张图片进行裁切、旋转、翻转、缩放、位置调整、色彩调整、滤镜和水印处理，再导出编辑后的图片。',
        settings: ['裁切比例与裁切位置', '旋转 90° 及水平/垂直翻转', '缩放与位移', '亮度 / 对比度 / 饱和度 / 模糊 / 圆角', '滤镜：原图 / 暖色 / 黑白 / 柔和等', '文字与水印', 'Logo 水印', '背景：透明或纯色', '导出尺寸和 JPG / PNG / WebP 格式'],
        image: assistantEdit,
      },
      {
        name: '合并图片',
        impl: '把多张图片按预设布局排版到同一张画布中，生成拼图或广告素材组合图。可设置画布比例、图片适配方式、间距、边距和背景。',
        settings: ['拼图布局：并排 / 上下 / 三连 / 四连 / 四宫格 / 六宫格 / 七拼 / 八宫格 / 九宫格', '画布比例：横版 / 竖版 / 自定义', '图片适配：完整显示 / 填满画布', '排版参数：顺序 / 间距 / 外边距', '背景：透明 / 白 / 黑 / 浅灰 / 蓝 / 自定义色', '统一导出命名和下载方式'],
        image: assistantMerge,
      },
      {
        name: '智能抠图',
        impl: '此功能效果不佳，建议使用 koukoutu.com。',
      },
    ],
    tabsImage: assistantImgTabs,
  },
  diagnostics: {
    impl: '工具会读取当前所选 Cocos 项目的扩展目录、MCP 配置和端口状态，并自动执行 8 项检查：项目扩展目录、MCP 扩展目录、package.json 解析、关键文件 dist/main.js、mcp-server.json 配置、端口监听、/health 连通性和 /mcp 连通性。诊断结果以通过 / 缺失 / 监听中 / 失败状态集中展示，便于快速定位问题。首页的「连接测试」可单独验证 /health 与 /mcp，适合在安装扩展或启动服务器后立即复查。',
    steps: [
      '在首页选择需要检查的 Cocos 项目。',
      '点击底部「一键诊断」，等待 8 项检查完成。',
      '查看诊断报告中的状态和详细路径，按失败项修复扩展、配置或端口问题。',
      '在 Cocos Creator 的 MCP 面板启动服务器。',
      '返回首页点击「连接测试」，确认 /health 与 /mcp 均可正常访问。',
    ],
  },
  aiRules: {
    impl: 'AI 规范用于保存团队常用的自定义规则，例如代码风格、资源命名、修改边界和验收要求。规则以多条结构化内容保存在当前电脑，并在 AI 反馈转译时自动追加到提示词中。自定义规则与测试反馈助手的固定规则同时生效，但不能覆盖只读查询、安全限制和禁止编造等基础要求。旧版本保存的单段规范也会自动兼容并保留为第一条规则。',
    steps: [
      '点击首页底部「AI规范」。',
      '新增或编辑团队常用规则，每条规则只描述一个明确要求。',
      '保存后关闭窗口，规则会保留在本机。',
      '打开「反馈转译」并发送测试反馈，已保存的规范会自动参与任务整理。',
      '规范发生变化时重新进入「AI规范」修改并保存即可。',
    ],
  },
  aiFeedback: {
    impl: 'AI 反馈转译通过 DeepSeek 多轮对话服务，把测试人员的自然语言反馈整理成 Codex 可以直接执行的标准修改任务。任务默认包含：任务标题、测试反馈、已确认上下文、修改要求、不应修改范围、待 Codex 核查和验收标准，并控制内容精简、聚焦当前问题。选择已打开的 Cocos 项目后，AI 可按需要使用严格只读的项目查询补齐场景、节点、组件、资源、预制体、脚本、配置和构建输出等上下文。窗口支持添加多张截图、从剪贴板粘贴截图、多轮补充、新建对话和复制最后回复。勾选「作为测试反馈发送」时输出 Codex 修改任务；取消勾选切换为普通对话。',
    steps: [
      '点击首页底部「反馈转译」，打开 DeepSeek 测试反馈助手。',
      '在顶部选择当前 Cocos 项目；项目列表变化时点击「刷新」。',
      '首次使用时进入「AI 设置」，填写 API Key，并确认接口地址、模型、图片输入和项目查询设置。',
      '在输入框描述测试问题；需要说明画面时点击「添加截图」，或使用 Ctrl+V 粘贴截图。',
      '保持勾选「作为测试反馈发送」，点击「发送」或回车，等待 AI 读取必要上下文并整理任务。',
      '检查生成的修改要求、核查项和验收标准；需要补充时继续对话。',
      '点击「复制最后回复」，把标准任务交给 Codex 执行；处理其他问题时点击「新对话」。',
    ],
    image: assistantFeedbackUI,
  },
}
