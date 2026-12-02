/**
 * 字体规范
 *
 * 来源：「AI Agent Design Tokens」既有字号、行高、字重与 10 个文本角色，数值原样保留。
 * 结构与颜色一致，分两层：
 *   - 原始尺度（Primitive）：字体族、字号、行高、字重，只记录数值。
 *   - 文本角色（Semantic）：字号 + 行高 + 字重 成套引用，组件和页面只用角色。
 */

/** 字体族（v1 新增：旧版写「由宿主产品配置」，这里给出默认值，产品可整体替换） */
export const fontFamilies = {
  /** 中文优先的系统字体栈：苹果用苹方，Windows 用微软雅黑，不加载网络字体 */
  sans: [
    '-apple-system',
    'BlinkMacSystemFont',
    '"PingFang SC"',
    '"Hiragino Sans GB"',
    '"Microsoft YaHei"',
    '"Segoe UI"',
    '"Helvetica Neue"',
    'Helvetica',
    'Arial',
    'sans-serif',
  ],
  /**
   * 数字（v8 新增）：只用于统计数值和 display 系列的大数字。
   * Windows 上普通字体栈的数字由微软雅黑显示，没有 500；这里把 Windows 11 自带、可变字重的
   * Segoe UI Variable Display 排在前面，数字能显示真正的 500。Windows 10 没有它，退回原字体栈（显示为 400）。
   * 中文字符仍按原字体栈逐字回退到苹方 / 微软雅黑。
   */
  numeric: [
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI Variable Display"',
    '"PingFang SC"',
    '"Hiragino Sans GB"',
    '"Microsoft YaHei"',
    '"Segoe UI"',
    '"Helvetica Neue"',
    'Helvetica',
    'Arial',
    'sans-serif',
  ],
  /** 等宽：代码、ID、日志 */
  mono: ['"SF Mono"', 'SFMono-Regular', 'Menlo', 'Consolas', '"Liberation Mono"', 'monospace'],
} as const;

export type FontFamilyName = keyof typeof fontFamilies;

/**
 * 原始字号（px）
 * v2：补上 13（紧凑正文）、28，并参照 Arco 的展示字号补到 36、48，最大 48。
 */
export const fontSizes = [12, 13, 14, 16, 18, 20, 24, 28, 32, 36, 48] as const;
export type FontSize = (typeof fontSizes)[number];

/**
 * 原始行高（px）
 * 行高规则：行高 = 字号 + 7，结果是单数再加 1（即不小于「字号 + 7」的最小偶数）。
 *   偶数字号等于「字号 + 8」（与 Ant Design、TDesign、Arco 标题一致），奇数字号 13 → 20。
 * 两个有意的例外：
 *   - body-large 16 / 26（+10，1.6 倍）：长文阅读要更松，WCAG 1.4.8 建议段落行距 ≥ 1.5 倍；
 *   - label-small 12 / 18（+6）：标签、徽标是单行且高度受限，行高收紧。
 */
export const lineHeights = [18, 20, 22, 24, 26, 28, 32, 36, 40, 44, 56] as const;
export type LineHeight = (typeof lineHeights)[number];

/** 原始字重 */
export const fontWeights = { regular: 400, medium: 500, semibold: 600 } as const;
export type FontWeightName = keyof typeof fontWeights;

export interface TextRole {
  size: FontSize;
  lineHeight: LineHeight;
  weight: FontWeightName;
  family?: FontFamilyName;
  /** 数字等宽（表格、指标数字对齐用） */
  tabularNums?: boolean;
  description: string;
}

const role = (size: FontSize, lineHeight: LineHeight, weight: FontWeightName, description: string, extra: Partial<TextRole> = {}): TextRole => ({
  size,
  lineHeight,
  weight,
  description,
  ...extra,
});

/**
 * 文本角色：一个角色 = 一组字号、行高、字重，必须成套使用。
 * v4 按层级重组（参照 Arco 的 display / title / body 分层，数值不变）：
 *   - display  展示数字：32 / 36 / 48，数字等宽
 *   - title    标题：16 / 18 / 20 / 24 / 28，按大小命名 xsmall → xlarge
 *   - body     正文：12 / 13 / 14 / 16，默认正文是 body-medium（14 / 22）
 *   - label    单行紧凑标签：12 / 18
 *   - code     等宽：code-medium 14 / 22（代码块）、code-small 12 / 20（日志、表格 ID）
 *              行内代码不单独设角色，用修饰类 .ds-text-mono 叠加在所在文本上，字号跟随上下文
 * 加粗不再单独做角色，用修饰类 .ds-text-strong（字重 600）叠加在任意角色上。
 * 字重（v8）：标题、正文加粗用 600，保证 Windows 上（微软雅黑没有 500）也能看出层级；
 * 非标题的强调（标签、选中项、表头、大数字）用 500：Mac 上更精致，Windows 退回 400 也可以接受。
 *
 * 使用规则：同一页面标题不超过 3 级；body-compact 只用于高密度表格，不与 body-medium 混在同一区域。
 */
export const textRoles = {
  // —— 展示 ——
  'display-large': role(48, 56, 'medium', '超大展示：大屏、核心数字（最大字号）', { tabularNums: true, family: 'numeric' }),
  'display-medium': role(36, 44, 'medium', '看板主指标', { tabularNums: true, family: 'numeric' }),
  'display-small': role(32, 40, 'medium', '卡片内的关键数字', { tabularNums: true, family: 'numeric' }),
  // —— 标题 ——
  'title-xlarge': role(28, 36, 'semibold', '大标题：引导页、空状态'),
  'title-large': role(24, 32, 'semibold', '页面标题'),
  'title-medium': role(20, 28, 'semibold', '大模块标题：看板分区、详情页主区块'),
  'title-small': role(18, 26, 'semibold', '详情页信息分组、看板卡片组标题'),
  'title-xsmall': role(16, 24, 'semibold', '区块标题：卡片、分组；弹窗、抽屉标题（v9）'),
  // —— 正文 ——
  'body-large': role(16, 26, 'regular', '长文阅读：文档、说明页'),
  'body-medium': role(14, 22, 'regular', '默认正文：表格、表单、列表、Agent 回复'),
  'body-compact': role(13, 20, 'regular', '紧凑正文：高密度表格、侧栏列表'),
  'body-small': role(12, 20, 'regular', '辅助说明、时间戳、表单提示'),
  // —— 标签 ——
  'label-small': role(12, 18, 'semibold', '单行紧凑：标签、徽标、表头小字'),
  // —— 代码 ——
  'code-medium': role(14, 22, 'regular', '代码块、配置、接口返回（默认）', { family: 'mono' }),
  'code-small': role(12, 20, 'regular', '日志、表格里的 ID、密集代码块（v5 新增）', { family: 'mono' }),
} as const satisfies Record<string, TextRole>;

/** 分组（展示用） */
export const textRoleGroups: { key: string; title: string; note: string }[] = [
  { key: 'display', title: '展示', note: '大数字，字重 500，用数字字体栈并开启数字等宽。' },
  { key: 'title', title: '标题', note: '按大小命名；同一页面不超过 3 级。' },
  { key: 'body', title: '正文', note: '默认 body-medium；body-compact 只用于高密度表格。' },
  { key: 'label', title: '标签', note: '单行紧凑文字，行高比正文紧。' },
  { key: 'code', title: '代码', note: '等宽字体，两个大小；正文里的行内代码用修饰类 .ds-text-mono，字号跟随所在文本。' },
];

/** 修饰：叠加在任意角色上 */
export const textModifiers = {
  strong: { weight: 'semibold' as FontWeightName, description: '加粗强调（字重 600），替代原 body-strong' },
  mono: { family: 'mono' as FontFamilyName, description: '行内代码：只换成等宽字体，字号、行高跟随所在文本（v5 新增）' },
} as const;

/** v4 之前的角色名 → 现在的写法 */
export const textRoleRenames: Record<string, string> = {
  caption: 'body-small',
  'label-small': 'label-small',
  'body-compact': 'body-compact',
  body: 'body-medium',
  'body-strong': 'body-medium + strong',
  'body-reading': 'body-large',
  'title-section': 'title-xsmall',
  'title-panel': 'title-small',
  'title-module': 'title-medium',
  'title-page': 'title-large',
  'title-large': 'title-xlarge',
  metric: 'display-small',
  display: 'display-medium',
  'display-large': 'display-large',
  code: 'code-medium',
};

export type TextRoleName = keyof typeof textRoles;

/** 'title-page' → '--ds-text-title-page-size' 等 */
export function textRoleVars(name: string) {
  const p = `--ds-text-${name}`;
  return { size: `${p}-size`, lineHeight: `${p}-line-height`, weight: `${p}-weight`, family: `${p}-family` };
}
