/**
 * 颜色规范 · 第二层：语义色（Semantic）
 *
 * 结构沿用旧版：text / icon / border / fill / background 五类。
 * 组件和页面只能使用这一层，不直接用 brand.07、grayblue.03 这类原始色。
 *
 * 引用写法：
 *   'grayblue.10'       不透明色板.档位
 *   'grayblue-alpha.3'  对应透明色板.档位（亮/暗取值不同，见 color.ts）
 *   'ink-alpha.7'       工具透明色.档位
 *   'white' / 'black'   基色
 *   '#11161C'           必要时直接写值（仅暗色背景少量使用）
 *
 * 对比度原则（面向 B 端企业）：
 *   信息必须看得清 —— 正文、辅助说明、表格内容、操作按钮、状态文字保持 WCAG AA（文字 ≥ 4.5，占位符 ≥ 3）；
 *   装饰性色块可以跟随主流亮度 —— 成功 / 警告 / 危险实底与图标不强制 AA。
 *   若客户有无障碍要求（政府 / 国企采购、海外公共采购等），把 fill.success / fill.warning 改为 08 或改用深色文字即可。
 *
 * 规则（相对旧版的优化见 changes.ts）：
 *   1. 06 是色相锚点，用于图标、边框、焦点。
 *   2. 主要操作（brand）实底为 07 / 08 / 09（默认 / 悬停 / 按下），白字对比度 ≥ 4.5。
 *      状态实底（成功 / 警告 / 危险）跟随国内主流 B 端设计系统，用更亮的 06 / 07 / 08，接受白字对比度低于 4.5。
 *      green / orange 的状态文字用 08，red 用 07。
 *   3. 文字、图标、承载白字的实底一律用实色；
 *      浅底、悬停、选中、边框、标签用对应透明色（在白底上与实色完全一致，叠在其他背景上也自然）。
 *   4. 暗色模式不新增实色色板：文字用浅灰实色，状态色改用更亮的 05。
 */
import type { AlphaPaletteName, BaseColorName, PaletteName } from './color';

type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type ColorRef =
  | `${PaletteName}.${Step}`
  | `${AlphaPaletteName}.${Step}`
  | BaseColorName
  | `#${string}`;

export interface SemanticToken {
  /** 用途说明 */
  description: string;
  light: ColorRef;
  dark: ColorRef;
}

const t = (light: ColorRef, dark: ColorRef, description: string): SemanticToken => ({ light, dark, description });

export const semantic = {
  // —— 文字 ——
  'text.ultrastrong': t('grayblue.10', 'grayblue.2', '页面标题、关键数字'),
  'text.strong': t('grayblue.9', 'grayblue.3', '正文、输入内容'),
  'text.medium': t('grayblue.8', 'grayblue.4', '次要正文、表头'),
  'text.weak': t('grayblue.7', 'grayblue.5', '辅助说明、时间戳'),
  'text.placeholder': t('grayblue.6', 'grayblue.6', '输入框占位符（替代旧版 ultraweak）'),
  'text.disabled': t('grayblue.4', 'grayblue.7', '禁用文字'),
  'text.on-solid': t('white', 'white', '实底上的文字（按钮、徽标）；亮暗都为白色'),
  'text.on-solid-disabled': t('white', '#FFFFFF4D', '禁用实底上的文字；暗色为 30% 白（v8 新增）'),
  'text.inverse': t('white', 'grayblue.2', '反色背景（background.inverse，如 tooltip、toast）上的文字（v11：暗色改为浅字）'),
  'text.selected': t('brand.7', 'brand.5', '选中项文字（菜单、页签、列表）'),
  'text.link': t('brand.7', 'brand.5', '链接'),
  'text.link-hover': t('brand.8', 'brand.4', '链接悬停'),
  'text.link-active': t('brand.9', 'brand.3', '链接按下；线框 / 文字按钮按下（v8 新增）'),
  'text.error': t('red.7', 'red.5', '错误提示文字'),
  'text.success': t('green.8', 'green.5', '成功提示文字'),
  'text.warning': t('orange.8', 'orange.5', '警告提示文字'),
  'text.info': t('brand.7', 'brand.5', '信息提示文字'),

  // —— 图标 ——
  'icon.ultrastrong': t('grayblue.10', 'grayblue.2', '最强图标'),
  'icon.strong': t('grayblue.9', 'grayblue.3', '与正文同级的图标'),
  'icon.medium': t('grayblue.7', 'grayblue.5', '常规功能图标'),
  'icon.weak': t('grayblue.6', 'grayblue.6', '弱化图标（旧版 05 → 06，达到 3:1）'),
  'icon.disabled': t('grayblue.4', 'grayblue.7', '禁用图标'),
  'icon.on-solid': t('white', 'white', '实底上的图标；亮暗都为白色'),
  'icon.inverse': t('white', 'grayblue.2', '反色背景上的图标（v11：暗色改为浅色）'),
  'icon.selected': t('brand.6', 'brand.5', '选中项图标'),
  'icon.brand': t('brand.6', 'brand.5', '品牌图标'),
  'icon.error': t('red.6', 'red.5', '错误图标'),
  'icon.success': t('green.6', 'green.5', '成功图标'),
  'icon.warning': t('orange.6', 'orange.5', '警告图标'),
  'icon.info': t('brand.6', 'brand.5', '信息图标'),

  // —— 边框 ——
  'border.strong': t('grayblue-alpha.4', 'grayblue-alpha.5', '强调边框、悬停边框（亮色 = grayblue/04）'),
  'border.medium': t('grayblue-alpha.3', 'grayblue-alpha.4', '常规边框（输入框、卡片；亮色 = grayblue/03）'),
  'border.weak': t('grayblue-alpha.2', 'grayblue-alpha.3', '分割线（亮色 = grayblue/02）'),
  'border.focus': t('brand.6', 'brand.5', '焦点'),
  'border.error': t('red.6', 'red.5', '错误'),
  'border.success': t('green.6', 'green.5', '成功'),
  'border.warning': t('orange.6', 'orange.5', '警告'),
  'border.info': t('brand.6', 'brand.5', '信息'),
  'border.selected': t('brand.6', 'brand.5', '选中项边框（卡片、选项块）'),
  'border.disabled': t('grayblue-alpha.4', 'grayblue-alpha.3', '禁用'),

  // —— 填充 ——
  'fill.primary': t('brand.7', 'brand.7', '主要操作'),
  'fill.primary-hover': t('brand.8', 'brand.8', '主要操作 · 悬停'),
  'fill.primary-active': t('brand.9', 'brand.9', '主要操作 · 按下'),
  'fill.primary-disabled': t('brand.3', '#1B66D180', '主要操作 · 禁用：浅品牌色；暗色为 brand/07 的 50%（v8）'),
  'fill.secondary': t('grayblue-alpha.2', 'grayblue-alpha.3', '次要操作、输入框底色'),
  'fill.secondary-hover': t('grayblue-alpha.3', 'grayblue-alpha.4', '次要操作 · 悬停'),
  'fill.secondary-active': t('grayblue-alpha.4', 'grayblue-alpha.5', '次要操作 · 按下'),
  'fill.tertiary': t('grayblue-alpha.1', 'grayblue-alpha.1', '最弱填充'),
  'fill.tertiary-hover': t('grayblue-alpha.2', 'grayblue-alpha.2', '最弱填充 · 悬停'),
  'fill.ghost': t('white', 'grayblue.10', '幽灵按钮底色'),
  'fill.ghost-hover': t('grayblue-alpha.1', 'grayblue-alpha.2', '幽灵按钮 · 悬停'),
  'fill.ghost-active': t('grayblue-alpha.2', 'grayblue-alpha.3', '幽灵按钮 · 按下'),
  'fill.overlay-weak': t('grayblue-alpha.1', 'grayblue-alpha.1', '叠加 · 弱'),
  'fill.overlay-medium': t('grayblue-alpha.2', 'grayblue-alpha.2', '叠加 · 中'),
  'fill.overlay-strong': t('grayblue-alpha.3', 'grayblue-alpha.3', '叠加 · 强'),
  'fill.error': t('red.6', 'red.6', '危险实底（06，白字 4.09）'),
  'fill.error-hover': t('red.7', 'red.7', '危险实底 · 悬停'),
  'fill.error-active': t('red.8', 'red.8', '危险实底 · 按下'),
  'fill.error-disabled': t('red.3', '#F5212D80', '危险实底 · 禁用：亮 red/03，暗色为 red/06 的 50%（v8 新增）'),
  'fill.error-weak': t('red-alpha.2', 'red-alpha.3', '错误浅底（v9：亮 01→02、暗 01→03）'),
  'fill.error-weak-hover': t('red-alpha.3', 'red-alpha.4', '错误浅底 · 悬停（v9：亮 03、暗 04）'),
  'fill.success': t('green.6', 'green.6', '成功实底（06，白字 2.78）'),
  'fill.success-hover': t('green.7', 'green.7', '成功实底 · 悬停'),
  'fill.success-active': t('green.8', 'green.8', '成功实底 · 按下'),
  'fill.success-weak': t('green-alpha.2', 'green-alpha.3', '成功浅底（v9：亮 01→02、暗 01→03）'),
  'fill.warning': t('orange.6', 'orange.6', '警告实底（06，白字 2.57）'),
  'fill.warning-hover': t('orange.7', 'orange.7', '警告实底 · 悬停'),
  'fill.warning-active': t('orange.8', 'orange.8', '警告实底 · 按下'),
  'fill.warning-weak': t('orange-alpha.2', 'orange-alpha.3', '警告浅底（v9：亮 01→02、暗 01→03）'),
  'fill.warning-weak-hover': t('orange-alpha.3', 'orange-alpha.4', '警告浅底 · 悬停（v9：亮 03、暗 04）'),
  'fill.info': t('brand.7', 'brand.7', '信息实底（与主要操作一致）'),
  'fill.info-hover': t('brand.8', 'brand.8', '信息实底 · 悬停'),
  'fill.info-active': t('brand.9', 'brand.9', '信息实底 · 按下'),
  'fill.info-weak': t('brand-alpha.2', 'brand-alpha.3', '信息浅底（v9：亮 01→02、暗 01→03）'),
  'fill.disabled': t('grayblue-alpha.3', 'grayblue-alpha.3', '禁用填充'),
  'fill.selected': t('brand-alpha.1', 'brand-alpha.2', '选中（列表行、菜单项）'),
  'fill.checked-disabled': t('brand.4', '#1B66D180', '选中的多选框、单选框禁用时的底色，配白色勾 / 圆点（v10 新增）'),
  'fill.knob': t('white', 'grayblue.1', '开关、滑块的圆点；暗色略降亮度（v8 新增）'),
  'fill.selected-hover': t('brand-alpha.2', 'brand-alpha.3', '选中 · 悬停'),

  // —— 背景 ——
  'background.primary': t('white', 'grayblue.10', '主背景：卡片、面板、内容区'),
  'background.secondary': t('grayblue.1', '#11161C', '次背景：页面底、侧栏'),
  'background.tertiary': t('grayblue.2', 'grayblue.9', '第三背景：分组、嵌套区'),
  'background.elevated': t('white', '#232A33', '浮层：下拉、弹窗、气泡'),
  'background.inverse': t('grayblue.10', 'grayblue.9', '强调浮层底色：tooltip、toast、深色气泡；暗色下仍是深底，比卡片亮一档（v11）'),
  'background.mask': t('ink-alpha.7', 'ink-alpha.8', '遮罩（带中性色蓝调）'),
  'background.error': t('red-alpha.1', 'red-alpha.1', '错误区块底色'),
  'background.success': t('green-alpha.1', 'green-alpha.1', '成功区块底色'),
  'background.warning': t('orange-alpha.1', 'orange-alpha.1', '警告区块底色'),
  'background.info': t('brand-alpha.1', 'brand-alpha.1', '信息区块底色'),

  // —— 分类色（标签、审批状态、头像、分组）——
  // 浅底用对应透明色；文字取能在浅底上达到 4.5 的档位。
  // 黄 / 橙标签靠文字色相区分（各主流规范的做法）：橙字偏红棕，黄字偏金棕；
  // yellow 色板最深档只在最浅的底上达到 4.5，所以黄色标签用 01 档浅底
  'text.accent-blue': t('brand.8', 'brand.4', '蓝色标签文字'),
  'text.accent-green': t('green.9', 'green.4', '绿色标签文字'),
  'text.accent-orange': t('orange.9', 'orange.4', '橙色标签文字'),
  'text.accent-red': t('red.8', 'red.4', '红色标签文字'),
  'text.accent-yellow': t('yellow.10', 'yellow.4', '黄色标签文字（金棕，与橙色标签的红棕字区分）'),
  'text.accent-purple': t('purple.8', 'purple.4', '紫色标签文字'),
  'text.accent-lime': t('lime.9', 'lime.4', '青柠色标签文字'),
  'text.accent-cyan': t('cyan.9', 'cyan.4', '青色标签文字'),
  'text.accent-magenta': t('magenta.8', 'magenta.4', '品红色标签文字'),
  'text.accent-gray': t('grayblue.8', 'grayblue.3', '灰色标签文字'),
  'background.accent-blue': t('brand-alpha.2', 'brand-alpha.2', '蓝色标签底'),
  'background.accent-green': t('green-alpha.2', 'green-alpha.2', '绿色标签底'),
  'background.accent-orange': t('orange-alpha.2', 'orange-alpha.2', '橙色标签底'),
  'background.accent-red': t('red-alpha.2', 'red-alpha.2', '红色标签底'),
  'background.accent-yellow': t('yellow-alpha.1', 'yellow-alpha.2', '黄色标签底（用 01 档，保证金棕字达到 4.5）'),
  'background.accent-purple': t('purple-alpha.2', 'purple-alpha.2', '紫色标签底'),
  'background.accent-lime': t('lime-alpha.2', 'lime-alpha.2', '青柠色标签底'),
  'background.accent-cyan': t('cyan-alpha.2', 'cyan-alpha.2', '青色标签底'),
  'background.accent-magenta': t('magenta-alpha.2', 'magenta-alpha.2', '品红色标签底'),
  'background.accent-gray': t('grayblue-alpha.2', 'grayblue-alpha.2', '灰色标签底'),
  'border.accent-blue': t('brand-alpha.3', 'brand-alpha.3', '蓝色描边标签'),
  'border.accent-green': t('green-alpha.3', 'green-alpha.3', '绿色描边标签'),
  'border.accent-orange': t('orange-alpha.3', 'orange-alpha.3', '橙色描边标签'),
  'border.accent-red': t('red-alpha.3', 'red-alpha.3', '红色描边标签'),
  'border.accent-yellow': t('yellow-alpha.3', 'yellow-alpha.3', '黄色描边标签'),
  'border.accent-purple': t('purple-alpha.3', 'purple-alpha.3', '紫色描边标签'),
  'border.accent-lime': t('lime-alpha.3', 'lime-alpha.3', '青柠色描边标签'),
  'border.accent-cyan': t('cyan-alpha.3', 'cyan-alpha.3', '青色描边标签'),
  'border.accent-magenta': t('magenta-alpha.3', 'magenta-alpha.3', '品红色描边标签'),
  'border.accent-gray': t('grayblue-alpha.3', 'grayblue-alpha.3', '灰色描边标签'),

  // v12（2026-12-10 已定）：顺序色用于连续强度；暗色以更亮表达更高数值。
  'chart.sequential-1': t('brand.1', 'brand.10', '强度 1，低值'),
  'chart.sequential-2': t('brand.2', 'brand.9', '强度 2'),
  'chart.sequential-3': t('brand.3', 'brand.8', '强度 3'),
  'chart.sequential-4': t('brand.4', 'brand.6', '强度 4'),
  'chart.sequential-5': t('brand.6', 'brand.4', '强度 5'),
  'chart.sequential-6': t('brand.8', 'brand.2', '强度 6，高值'),

  // —— 图表分类色：按顺序分配给系列，不循环；超过 8 个系列合并为「其他」或拆图 ——
  // 已用 dataviz 校验：亮 / 暗色下色盲区分度 ΔE ≥ 12.5 / 11.4，正常视觉 ≥ 25.4 / 20.2
  // 散点图、地图、小多图这类任意两色都可能相邻的图，只用前 3 色
  'chart.categorical-1': t('brand.6', 'brand.6', '系列 1'),
  'chart.categorical-2': t('orange.8', 'orange.8', '系列 2'),
  'chart.categorical-3': t('green.6', 'green.6', '系列 3（亮色下对白底 2.78，需配数据标签或表格视图）'),
  'chart.categorical-4': t('purple.6', 'purple.6', '系列 4'),
  'chart.categorical-5': t('red.8', 'red.7', '系列 5'),
  'chart.categorical-6': t('yellow.8', 'yellow.8', '系列 6'),
  'chart.categorical-7': t('magenta.6', 'magenta.6', '系列 7（v6 新增）'),
  'chart.categorical-8': t('lime.7', 'lime.7', '系列 8（v6 新增）'),
} as const satisfies Record<string, SemanticToken>;

export type SemanticName = keyof typeof semantic;

export const semanticGroups: { key: string; title: string; note: string }[] = [
  { key: 'text', title: '文字', note: '对比度按 background.primary 计算；正文至少 4.5，占位符为 3:1。' },
  { key: 'icon', title: '图标', note: '有含义的图标需达到 3:1。成功 / 警告图标跟随国内主流 B 端设计系统用 06（2.78 / 2.57），依赖旁边的文字传达含义。' },
  { key: 'border', title: '边框', note: '常规边框用对应透明色：白底上等于 grayblue 实色，叠在其他背景上也自然。' },
  { key: 'fill', title: '填充', note: '实底类显示白字在其上的对比度。成功 / 警告 / 危险实底跟随国内主流 B 端设计系统用亮色 06，白字对比度低于 4.5 属于有意取舍。' },
  { key: 'background', title: '背景', note: '页面与区域背景；accent-* 为分类标签底色。' },
  { key: 'chart', title: '图表', note: '分类图表色按顺序分配给系列，颜色跟随系列本身，不随排序变化；状态色（成功 / 警告 / 危险）不作为普通系列使用。' },
];
