export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  category: string;
  tag?: '热门' | 'AI' | '新';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  emoji: string;
}

export const categories: Category[] = [
  { id: 'all', name: '全部工具', icon: 'LayoutGrid', description: '浏览所有可用的工具', emoji: '🧰' },
  { id: 'document', name: '文档转换', icon: 'FileText', description: '多种文档格式之间一键互转', emoji: '📄' },
  { id: 'image', name: '图片工具', icon: 'Image', description: '图片压缩、格式转换、编辑处理', emoji: '🖼️' },
  { id: 'text', name: '文本工具', icon: 'Type', description: '文本格式化、编码转换、对比', emoji: '📝' },
  { id: 'life', name: '生活工具', icon: 'Heart', description: '日常生活中的实用小帮手', emoji: '💚' },
  { id: 'dev', name: '开发工具', icon: 'Code', description: '程序员的效率利器', emoji: '💻' },
  { id: 'encrypt', name: '加密解密', icon: 'Lock', description: '数据加密、哈希计算、编解码', emoji: '🔐' },
  { id: 'media', name: '音视频', icon: 'Video', description: '音频视频的格式转换与处理', emoji: '🎬' },
];

export const tools: Tool[] = [
  // ===== 文档转换 =====
  { id: 'pdf-to-word', name: 'PDF 转 Word', description: '将 PDF 文件快速转换为可编辑的 Word 文档，保留原始排版', icon: 'FileOutput', gradient: 'from-blue-500 to-blue-600', category: 'document', tag: '热门' },
  { id: 'word-to-pdf', name: 'Word 转 PDF', description: '将 Word 文档转换为通用的 PDF 格式，确保跨平台一致性', icon: 'FileInput', gradient: 'from-red-500 to-rose-600', category: 'document' },
  { id: 'md-to-word', name: 'Markdown 转 Word', description: '将 Markdown 文件转换为 Word 文档，支持表格和代码块', icon: 'FileType', gradient: 'from-violet-500 to-purple-600', category: 'document', tag: '热门' },
  { id: 'md-to-pdf', name: 'Markdown 转 PDF', description: '将 Markdown 文件渲染为精美的 PDF 文档', icon: 'FileType2', gradient: 'from-pink-500 to-rose-500', category: 'document' },
  { id: 'excel-to-pdf', name: 'Excel 转 PDF', description: '将 Excel 电子表格转换为 PDF 格式，保持布局', icon: 'Sheet', gradient: 'from-emerald-500 to-green-600', category: 'document' },
  { id: 'ppt-to-pdf', name: 'PPT 转 PDF', description: '将 PowerPoint 演示文稿快速导出为 PDF', icon: 'Presentation', gradient: 'from-amber-500 to-orange-500', category: 'document' },
  { id: 'pdf-merge', name: 'PDF 合并', description: '将多个 PDF 文件合并为一个完整的文档', icon: 'Combine', gradient: 'from-indigo-500 to-blue-600', category: 'document' },
  { id: 'pdf-split', name: 'PDF 拆分', description: '按页码范围将 PDF 文件拆分为多个独立文件', icon: 'Split', gradient: 'from-teal-500 to-cyan-600', category: 'document' },

  // ===== 图片工具 =====
  { id: 'image-compress', name: '图片压缩', description: '智能压缩图片体积，画质几乎无损', icon: 'ImageDown', gradient: 'from-blue-500 to-cyan-500', category: 'image', tag: '热门' },
  { id: 'image-format', name: '图片格式转换', description: 'PNG、JPG、WebP、GIF、SVG 等格式一键互转', icon: 'ImagePlus', gradient: 'from-violet-500 to-purple-600', category: 'image' },
  { id: 'image-resize', name: '图片缩放', description: '自定义图片尺寸，支持等比缩放和批量处理', icon: 'Scaling', gradient: 'from-amber-500 to-orange-500', category: 'image' },
  { id: 'image-crop', name: '图片裁剪', description: '自由裁剪图片，支持预设比例和自定义区域', icon: 'Crop', gradient: 'from-emerald-500 to-green-600', category: 'image' },
  { id: 'image-watermark', name: '图片水印', description: '为图片批量添加文字或图片水印，防止盗用', icon: 'Stamp', gradient: 'from-pink-500 to-rose-600', category: 'image' },
  { id: 'screenshot-beautify', name: '截图美化', description: '为截图添加渐变背景、圆角阴影，一键生成精美效果', icon: 'Sparkles', gradient: 'from-indigo-500 to-violet-600', category: 'image', tag: '新' },
  { id: 'image-to-icon', name: '图标生成器', description: '将图片一键转换为 iOS、Android 所需的全套应用图标', icon: 'AppWindow', gradient: 'from-sky-500 to-blue-600', category: 'image' },
  { id: 'remove-bg', name: 'AI 智能抠图', description: 'AI 一键移除图片背景，精准识别人物和物体轮廓', icon: 'Eraser', gradient: 'from-fuchsia-500 to-purple-600', category: 'image', tag: 'AI' },

  // ===== 文本工具 =====
  { id: 'json-format', name: 'JSON 格式化', description: 'JSON 数据格式化美化、压缩、语法校验，支持树形浏览', icon: 'Braces', gradient: 'from-amber-500 to-yellow-500', category: 'text', tag: '热门' },
  { id: 'base64', name: 'Base64 编解码', description: 'Base64 字符串快速编码与解码，支持文件转换', icon: 'Binary', gradient: 'from-indigo-500 to-violet-600', category: 'text' },
  { id: 'url-encode', name: 'URL 编解码', description: 'URL 特殊字符的编码与解码处理', icon: 'Link', gradient: 'from-blue-500 to-blue-600', category: 'text' },
  { id: 'text-diff', name: '文本对比', description: '高亮显示两段文本之间的差异内容', icon: 'GitCompare', gradient: 'from-emerald-500 to-teal-600', category: 'text' },
  { id: 'word-count', name: '字数统计', description: '精确统计字数、字符数、词数、段落数', icon: 'Hash', gradient: 'from-pink-500 to-rose-500', category: 'text' },
  { id: 'text-replace', name: '批量替换', description: '支持正则表达式的批量文本查找与替换', icon: 'Replace', gradient: 'from-violet-500 to-purple-500', category: 'text' },

  // ===== 生活工具 =====
  { id: 'bmi-calc', name: 'BMI 计算器', description: '输入身高体重，快速计算身体质量指数与健康评估', icon: 'Activity', gradient: 'from-emerald-500 to-green-600', category: 'life' },
  { id: 'unit-convert', name: '单位换算', description: '长度、重量、温度、面积、体积等常用单位换算', icon: 'ArrowLeftRight', gradient: 'from-blue-500 to-indigo-600', category: 'life', tag: '热门' },
  { id: 'color-picker', name: '颜色选择器', description: 'HEX、RGB、HSL 颜色拾取与格式转换', icon: 'Palette', gradient: 'from-amber-400 to-orange-500', category: 'life' },
  { id: 'qr-generate', name: '二维码生成', description: '输入网址或文本，一键生成二维码图片', icon: 'QrCode', gradient: 'from-gray-700 to-gray-900', category: 'life', tag: '热门' },
  { id: 'random-password', name: '密码生成器', description: '自定义规则生成高强度随机安全密码', icon: 'KeyRound', gradient: 'from-red-500 to-rose-600', category: 'life' },
  { id: 'countdown', name: '在线倒计时', description: '简洁优雅的在线倒计时和正计时工具', icon: 'Timer', gradient: 'from-violet-500 to-indigo-600', category: 'life' },
  { id: 'world-clock', name: '世界时钟', description: '查看全球各大城市的当前时间和时差', icon: 'Clock', gradient: 'from-sky-500 to-blue-500', category: 'life' },
  { id: 'loan-calc', name: '房贷计算器', description: '等额本息 / 等额本金，快速计算月供与利息', icon: 'Landmark', gradient: 'from-teal-500 to-emerald-600', category: 'life' },

  // ===== 开发工具 =====
  { id: 'regex-test', name: '正则测试器', description: '在线编写和测试正则表达式，实时高亮匹配结果', icon: 'Regex', gradient: 'from-red-500 to-orange-500', category: 'dev', tag: '热门' },
  { id: 'code-format', name: '代码格式化', description: '支持 JS、CSS、HTML、SQL 等多语言代码格式化', icon: 'Code', gradient: 'from-blue-500 to-cyan-500', category: 'dev' },
  { id: 'timestamp', name: '时间戳转换', description: 'Unix 时间戳与可读日期时间之间的相互转换', icon: 'CalendarClock', gradient: 'from-violet-500 to-purple-600', category: 'dev' },
  { id: 'ip-lookup', name: 'IP 地址查询', description: '查询 IP 地址的地理位置、运营商等详细信息', icon: 'Globe', gradient: 'from-emerald-500 to-green-500', category: 'dev' },
  { id: 'cron-parser', name: 'Cron 表达式', description: '可视化编辑和解析 Cron 定时任务表达式', icon: 'AlarmClock', gradient: 'from-amber-500 to-yellow-600', category: 'dev' },
  { id: 'api-tester', name: 'API 请求测试', description: '在线发送 GET / POST 等 HTTP 请求，调试接口', icon: 'Send', gradient: 'from-pink-500 to-rose-500', category: 'dev', tag: '新' },

  // ===== 加密解密 =====
  { id: 'md5', name: 'MD5 哈希', description: '计算文本或文件的 MD5 哈希摘要值', icon: 'Fingerprint', gradient: 'from-indigo-500 to-blue-600', category: 'encrypt' },
  { id: 'sha', name: 'SHA 哈希', description: '支持 SHA-1、SHA-256、SHA-512 等多种哈希算法', icon: 'ShieldCheck', gradient: 'from-emerald-500 to-teal-500', category: 'encrypt' },
  { id: 'aes', name: 'AES 加解密', description: 'AES 对称加密算法的在线加密与解密工具', icon: 'Shield', gradient: 'from-red-500 to-rose-600', category: 'encrypt', tag: '热门' },
  { id: 'jwt', name: 'JWT 解析器', description: '在线解析和验证 JSON Web Token 的内容', icon: 'Key', gradient: 'from-amber-500 to-orange-600', category: 'encrypt' },
  { id: 'rsa', name: 'RSA 加解密', description: 'RSA 非对称加密算法的在线加密与解密', icon: 'LockKeyhole', gradient: 'from-violet-500 to-indigo-600', category: 'encrypt' },

  // ===== 音视频 =====
  { id: 'video-to-gif', name: '视频转 GIF', description: '截取视频片段，快速转换为 GIF 动图', icon: 'Film', gradient: 'from-pink-500 to-purple-600', category: 'media' },
  { id: 'audio-format', name: '音频格式转换', description: 'MP3、WAV、FLAC、AAC、OGG 等音频格式互转', icon: 'Music', gradient: 'from-blue-500 to-indigo-500', category: 'media' },
  { id: 'video-compress', name: '视频压缩', description: '智能压缩视频文件体积，保持清晰画质', icon: 'MonitorDown', gradient: 'from-emerald-500 to-green-600', category: 'media', tag: '新' },
  { id: 'audio-cut', name: '音频剪辑', description: '在线裁剪音频，支持淡入淡出和多段拼接', icon: 'Scissors', gradient: 'from-amber-500 to-orange-500', category: 'media' },
  { id: 'subtitle-gen', name: 'AI 字幕生成', description: 'AI 智能识别视频语音，自动生成精准字幕文件', icon: 'Subtitles', gradient: 'from-indigo-500 to-violet-600', category: 'media', tag: 'AI' },
];
