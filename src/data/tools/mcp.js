import serviceImage from '../../assets/tools/cocos-mcp-service.webp'
import connectionImage from '../../assets/tools/cocos-mcp-connection.webp'
import settingsImage from '../../assets/tools/cocos-mcp-settings.webp'
import toolsImage from '../../assets/tools/cocos-mcp-tools.webp'
import connectedImage from '../../assets/tools/cocos-mcp-connected.webp'
import mcpInstall01 from '../../assets/tools/mcp-install-01-extensions.webp'
import mcpInstall02 from '../../assets/tools/mcp-install-02-menu.webp'
import mcpInstall03 from '../../assets/tools/mcp-install-03-manager.webp'
import mcpInstall04 from '../../assets/tools/mcp-install-04-open-console.webp'
import mcpInstall05 from '../../assets/tools/mcp-install-05-running.webp'
import mcpConfig01 from '../../assets/tools/mcp-config-01-copy-url.webp'
import mcpConfig02 from '../../assets/tools/mcp-config-02-settings.webp'
import mcpConfig03 from '../../assets/tools/mcp-config-03-plugins.webp'
import mcpConfig04 from '../../assets/tools/mcp-config-04-add-mcp.webp'
import mcpConfig05 from '../../assets/tools/mcp-config-05-form.webp'
import mcpConfig06 from '../../assets/tools/mcp-config-06-waiting.webp'
import mcpConfig07 from '../../assets/tools/mcp-config-07-test.webp'
import mcpConfig08 from '../../assets/tools/mcp-config-08-connected.webp'

export const mcpMedia = {
  serviceImage,
  connectionImage,
  settingsImage,
  toolsImage,
  connectedImage,
}

export const protocolSteps = [
  {
    label: '01 / CONFIG',
    title: '把地址写进项目',
    detail: '控制台生成并写入项目级 Codex 配置。客户端只需要知道本机的 MCP 地址，不需要额外暴露 Cocos 项目文件。',
  },
  {
    label: '02 / CONNECT',
    title: '建立 MCP 会话',
    detail: 'Codex 通过 Streamable HTTP 向 /mcp 发起初始化；扩展记录握手、客户端信息、最近调用与异常状态。',
  },
  {
    label: '03 / CALL',
    title: '把意图翻译为编辑器操作',
    detail: '工具请求进入 Cocos Creator 的 Editor.Message 通道，再由场景、资源和组件接口完成读取或写入。',
  },
  {
    label: '04 / VERIFY',
    title: '回读结果 再给 AI 反馈',
    detail: '写入操作会回读节点、组件或资源确认状态；超时不会直接重试，而是查询该操作的最终结果。',
  },
]

export const capabilityGroups = [
  {
    id: 'scene',
    title: '知道该改哪里',
    tools: 'cocos_scene · cocos_node · cocos_component',
    detail: '读取场景树、节点组件和选择状态。AI 可以用 UUID、层级路径、节点名加范围，或当前选中节点定位目标。',
    result: '路径不存在或名称重名时，返回场景根节点、相近路径和候选项；目标不唯一时不执行写入。',
  },
  {
    id: 'assets',
    title: '找到资源与脚本',
    tools: 'cocos_asset · cocos_prefab · cocos_script',
    detail: '浏览与管理资源、预制体和已导入脚本；支持资源整理、预制体创建与实例化，以及脚本组件挂载。',
    result: '重新导入会等待资源数据库与相关编译状态稳定，再把验证结果和新的编译错误带回调用方。',
  },
  {
    id: 'interaction',
    title: '完成可玩的交互接线',
    tools: 'cocos_button_event · cocos_component',
    detail: '为 cc.Button 配置回调，补齐缺少的组件并修改允许写入的属性，避免 AI 只生成脚本却没有接入场景。',
    result: '重复添加同一事件或重复补同一组件会直接返回“已满足”，不会制造多余配置。',
  },
  {
    id: 'diagnostics',
    title: '让问题有反馈闭环',
    tools: 'cocos_diagnostics · cocos_operation_status',
    detail: '读取项目元信息、编辑器日志和最近错误；日志支持时间筛选与游标增量读取，便于持续定位问题。',
    result: '调用超时后保留原 operationId 查询状态，让 AI 区分“失败”“仍在执行”和“已完成”。',
  },
]

export const toolNames = [
  'cocos_scene',
  'cocos_node',
  'cocos_component',
  'cocos_button_event',
  'cocos_asset',
  'cocos_prefab',
  'cocos_script',
  'cocos_undo_recording',
  'cocos_diagnostics',
  'cocos_operation_status',
]

export const engineeringChoices = [
  {
    title: '只监听本机',
    detail: '服务固定绑定 127.0.0.1，默认端口 3000。这样 AI 可以调用编辑器，但不会把本地 Cocos 控制面暴露到局域网。',
  },
  {
    title: '写操作可追踪',
    detail: '每次写入都要求 operationId，并与首次请求的规范化内容绑定。相同请求可以安全复用，不同请求误用同一 ID 会被拒绝。',
  },
  {
    title: '状态跨重启保留',
    detail: '操作结果会写入项目临时目录的日志，保留 7 天并限制条数。服务重启时未完成的操作会标记为未知，避免盲目二次执行。',
  },
  {
    title: '先保护 再切场景',
    detail: '当前场景未保存时，工具拒绝打开另一场景；节点名称重名、资源找不到、属性没有落盘都会返回结构化错误和恢复建议。',
  },
]

export const mcpTool = {
  id: 'mcp',
  index: '01',
  navTitle: 'Cocos MCP',
  eyebrow: 'COCOS CREATOR EXTENSION / MCP',
  title: '让 AI 进入',
  accent: 'Cocos 编辑器',
  description: 'Cocos MCP 是我独立开发的 Cocos Creator 本地扩展。它把场景、节点、组件、资源和日志封装成可验证的 MCP 工具，让 Codex 能够理解引擎状态、执行编辑操作，并拿到明确的结果反馈。',
  tags: ['TypeScript', 'Streamable HTTP', '127.0.0.1:3100'],
  image: connectedImage,
  alt: 'Cocos MCP 控制台显示服务运行中、Codex 已连接和最近工具调用',
  caption: '服务状态、握手时间、最近调用与错误都留在控制台里。',
  theme: 'mcp',
  projectMeta: {
    name: 'Cocos MCP（cocos-mcp-shi）',
    minVersion: 'Cocos Creator 3.8.6 及以上',
    stack: 'TypeScript · Vue 3 · Model Context Protocol SDK · Streamable HTTP',
  },
  background: [
    { label: '背景', text: '在使用 Codex 等 AI 编程工具开发 Cocos Creator 项目时，单纯修改脚本文件无法覆盖场景节点、组件、资源、预制体和按钮事件等编辑器内操作。本工具通过 MCP 协议将 Codex 与 Cocos Creator 编辑器连接，使 AI 能够在明确边界内读取和修改项目。' },
    { label: '解决的问题', text: '减少人工在编辑器中重复创建节点、挂载组件、配置属性和管理资源的工作，同时解决 AI 写入操作难以确认结果、超时后可能重复执行、节点名称存在歧义等可靠性问题。' },
    { label: '适用人群', text: 'Cocos Creator 游戏开发者、独立开发者、工具链开发者，以及希望构建 AI 辅助游戏开发流程的团队。' },
    { label: '应用场景', text: '场景搭建、节点和组件配置、UI 按钮事件绑定、资源与预制体管理、脚本挂载、项目日志诊断，以及批量或可重复的编辑器操作。' },
  ],
  installImgs: [
    { src: mcpInstall01, cap: 'Step 01 · 把重命名后的 cocos-mcp-shi 放入项目 extensions 目录' },
    { src: mcpInstall02, cap: 'Step 02 · 打开 扩展 > 扩展管理器' },
    { src: mcpInstall03, cap: 'Step 03 · 刷新已安装扩展并启用 cocos-mcp-shi' },
    { src: mcpInstall04, cap: 'Step 04 · 从扩展菜单打开 Cocos MCP 控制台' },
    { src: mcpInstall05, cap: 'Step 05 · 确认本地服务运行，等待 Codex 客户端连接' },
  ],
  installSteps: [
    '解压压缩包后将文件夹重命名为 cocos-mcp-shi，放入项目根目录/extensions/cocos-mcp-shi/（不要多嵌套同名文件夹）。',
    '在 extensions/cocos-mcp-shi/ 目录执行 npm install 与 npm run build，完成依赖安装与扩展编译。',
    '打开 Cocos Creator 扩展 > 扩展管理器 > 已安装扩展，刷新后启用 cocos-mcp-shi。',
    '选择 扩展 > Cocos MCP > Open MCP Console，确认控制台显示服务“运行中”。',
  ],
  configImgs: [
    { src: mcpConfig01, cap: '① 在 Cocos MCP 控制台复制 MCP 服务地址' },
    { src: mcpConfig02, cap: '② 打开 Codex 设置' },
    { src: mcpConfig03, cap: '③ 进入插件设置' },
    { src: mcpConfig04, cap: '④ 切换到 MCP 并选择添加 MCP 服务器' },
    { src: mcpConfig05, cap: '⑤ 填写名称，选择流式 HTTP，粘贴服务地址后保存' },
    { src: mcpConfig06, cap: '⑥ 服务运行但尚未连接时显示等待客户端' },
    { src: mcpConfig07, cap: '⑦ 在 Codex 中询问连接状态，确认会话、工具与调用均成功' },
    { src: mcpConfig08, cap: '⑧ 连接成功后控制台显示 Codex 已连接' },
  ],
  codexConfigToml: '[mcp_servers.cocos_mcp_shi]\nurl = "http://127.0.0.1:3100/mcp"',
  toolsSpec: [
    { name: 'cocos_scene', desc: '检查当前场景与节点树、列出场景资源、安全打开场景、保存活动场景。当前场景有未保存修改时会阻止切换，避免数据丢失。' },
    { name: 'cocos_node', desc: '搜索、检查、创建、更新、移动和删除节点；支持修改名称、启用状态、位置、旋转与缩放，并验证修改是否持久化。' },
    { name: 'cocos_component', desc: '列出、确保存在、添加、移除和配置组件；支持基础类型、枚举、节点引用、资源引用及数组属性。目标状态已经满足时返回 changed=false。' },
    { name: 'cocos_button_event', desc: '为 cc.Button 添加或清空点击事件，支持目标节点、目标组件、处理函数和自定义数据；不会重复添加完全相同的事件。' },
    { name: 'cocos_asset', desc: '浏览和检查资源、解析 UUID 与 URL，并创建文件夹、重新导入、复制、移动、重命名、删除或导入资源；TS 重导入可等待并验证编译结果。' },
    { name: 'cocos_prefab', desc: '列出和检查预制体，从场景节点创建预制体，以及在指定父节点下实例化预制体。' },
    { name: 'cocos_script', desc: '将已被 Cocos 导入的 TypeScript / JavaScript 组件脚本挂载到节点，或移除脚本组件；重复挂载识别为无需修改。' },
    { name: 'cocos_diagnostics', desc: '读取项目元数据、构建器状态、项目日志和编辑器日志；支持按时间、关键词和游标增量读取，快速定位近期错误。' },
    { name: 'cocos_undo_recording', desc: '开始、提交或取消真实的 Cocos 场景撤销记录，便于把多步编辑组织为可撤销操作。' },
    { name: 'cocos_operation_status', desc: '查询写入操作的持久化状态，可等待最多 10 秒获取最终结果。写入超时后应先查询状态，再决定是否重试。' },
  ],
  commonParams: [
    { name: 'action', meaning: '指定工具要执行的动作，例如 inspect、create、set、save 或 delete。' },
    { name: 'operationId', meaning: '写入操作必需的不超过 128 字符的唯一标识，用于幂等控制、超时恢复和状态查询。' },
    { name: 'target', meaning: '语义化节点目标，可使用 uuid、path、name + under 或 selected 四种模式之一。' },
    { name: 'url / targetUrl', meaning: 'Cocos 资源地址。项目资源通常使用 db://assets/ 开头，场景与预制体需使用对应扩展名。' },
    { name: 'waitMs', meaning: '查询操作状态时可选的等待时间，范围为 0 至 10000 毫秒。' },
  ],
  typicalFlow: [
    '先使用 cocos_scene 检查当前场景，确认场景名称、保存状态和节点层级。',
    '使用 cocos_node search 或语义化 target 精确定位目标节点。',
    '执行节点、组件、资源、预制体或事件写入，并为每个独立写入生成唯一 operationId。',
    '检查返回的 verification 信息，确认目标存在、属性已持久化或资源数据库已刷新。',
    '若请求超时，使用原 operationId 调用 cocos_operation_status，确认状态后再决定是否重试。',
    '完成场景修改后调用 cocos_scene save 保存场景。',
  ],
  targetExamples: `{ "target": { "uuid": "node-uuid" } }
{ "target": { "path": "/Canvas/StartButton" } }
{ "target": { "name": "StartButton", "under": "/Canvas" } }
{ "target": { "selected": true } }`,
  consoleReliability: [
    '可停靠的 Vue 控制台支持启动和停止服务、配置端口、自动启动和编辑器请求超时。',
    '控制台可复制或写入 Codex 项目配置，展示真实客户端握手、调用与错误。',
    '支持一键协议自检与项目自检，并可在端口冲突时选择备用端口。',
    '可以启用或禁用单个 MCP 工具；cocos_operation_status 始终保持启用。',
    '操作记录保存在项目临时目录中，默认保留七天，最多保存 1000 条；服务重启后仍可查询已完成和失败的结果。',
  ],
  summary: {
    tech: [
      '语义化节点定位降低了 UUID 依赖。',
      '所有写入执行后验证，减少静默失败。',
      'operationId 解决重复执行和超时恢复问题。',
      '服务仅监听本机地址，降低暴露风险。',
    ],
    next: [
      '补充各工具的实际调用截图。',
      '增加完整场景搭建案例和调用结果。',
      '持续扩展可验证的 Cocos 编辑器能力。',
      '补充常见错误、排查步骤和性能数据。',
    ],
  },
}
