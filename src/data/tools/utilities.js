import sandboxConsoleImage from '../../assets/tools/playable-sandbox-console.webp'
import imageCompressorImage from '../../assets/tools/image-compressor.webp'

export const sandboxTool = {
  id: 'playable-sandbox',
  index: '03',
  navTitle: '试玩广告沙盒',
  eyebrow: 'PLAYABLE AD SANDBOX',
  title: '试玩广告',
  accent: '验证沙盒',
  description: '把试玩素材放进渠道和机型语境中预览：切换广告渠道、设备规格、方向与安全区域，并观察 SDK 初始化和交互事件。',
  tags: ['渠道模拟', '设备预览', '安全区域', '事件面板'],
  image: sandboxConsoleImage,
  alt: '试玩广告沙盒界面，包含广告渠道、设备机型、手机预览和事件操作台',
  caption: '渠道、机型、手机预览和事件面板同步呈现。',
  theme: 'sandbox',
  detailTitle: '试玩广告沙盒',
  details: [
    ['渠道语境', '切换 AppLovin、Google Ads、ironSource、Unity Ads、TikTok、Snapchat 与 Meta 等投放环境。'],
    ['设备预览', '用真实手机比例检查横竖屏、安全区域和试玩素材的首屏表现。'],
    ['事件观察', '查看 SDK 初始化与广告事件，并在本地验证打开、点击和退出等交互。'],
  ],
}

export const compressorTool = {
  id: 'image-compressor',
  index: '04',
  navTitle: '像素压缩',
  eyebrow: 'LOCAL IMAGE UTILITY',
  title: '图片压缩',
  accent: '本地处理',
  description: '面向游戏素材处理的本地图片工具：压缩、调整尺寸、编辑、合并与智能抠图都收进同一界面，并保留 PNG 与 WebP 的透明通道。',
  tags: ['压缩图片', '调整尺寸', '保留透明', '本地处理'],
  image: imageCompressorImage,
  alt: '像素压缩工具界面，展示压缩强度、图片上传和导出设置',
  caption: '素材处理在本机完成，保留透明通道与导出控制。',
  theme: 'compressor',
  detailTitle: '像素压缩',
  details: [
    ['素材压缩', '针对 JPG、PNG 和 WebP 输出做体积优化，同时保持图片尺寸可控。'],
    ['透明通道', '保留 PNG 与 WebP 的透明信息，适配游戏 UI、图标和叠层素材。'],
    ['常用处理', '把尺寸调整、编辑、合并与智能抠图整合为同一套本地素材流程。'],
  ],
}
