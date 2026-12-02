/**
 * 圆角规范
 *
 * 来源：「AI Agent Design Tokens」既有圆角尺度，数值原样保留。
 * 与间距规范同一种结构：只有一层原始数值（按数值命名，--ds-radius-6 = 6px），
 * 不设语义变量，另附场景使用建议。
 */

/** 原始圆角（px）；full 为胶囊（999px） */
export const radiusScale = [0, 2, 4, 6, 8, 12, 16] as const;
export type RadiusValue = (typeof radiusScale)[number] | 'full';

export const RADIUS_FULL = 999;

/** 0 → '--ds-radius-0'；'full' → '--ds-radius-full' */
export function radiusVar(value: RadiusValue): string {
  return `--ds-radius-${value}`;
}

export function radiusPx(value: RadiusValue): number {
  return value === 'full' ? RADIUS_FULL : value;
}

export interface RadiusUsage {
  scene: string;
  value: RadiusValue;
}

/**
 * 场景使用建议：控件默认 4（与 Arco small 映射一致，v2）；越大、越「浮」的表面圆角越大。
 */
export const radiusUsage: { category: string; note: string; items: RadiusUsage[] }[] = [
  {
    category: '控件',
    note: '可交互的小元素。默认 4（含小号控件），大号控件大一档。',
    items: [
      { scene: '默认控件：按钮、输入框、下拉框、标签、复选框（含小号）', value: 4 },
      { scene: '大号控件：大按钮、大输入框', value: 6 },
    ],
  },
  {
    category: '表面',
    note: '承载内容的容器。离页面越「远」（浮在上层）、面积越大，圆角越大。',
    items: [
      { scene: '卡片、面板、表格外框', value: 8 },
      { scene: '浮层：下拉菜单、气泡、弹窗、抽屉', value: 12 },
      { scene: '重点区域：引导卡片、空状态插画区', value: 16 },
    ],
  },
  {
    category: '特殊',
    note: '不属于上面两类的情况。',
    items: [
      { scene: '贴边或连续排列的元素：表格单元格、分段内的中间项', value: 0 },
      { scene: '极小元素：徽标数字底、进度条、滚动条', value: 2 },
      { scene: '胶囊：胶囊标签、开关、计数气泡', value: 'full' },
    ],
  },
];

export const commonRadiusValues: RadiusValue[] = [...new Set(radiusUsage.flatMap((g) => g.items.map((i) => i.value)))];

/**
 * 翻译到 Arco：Arco 的圆角是 CSS 变量（--border-radius-*），可以在运行时覆盖。
 * Arco 的 small 用于按钮、输入框、卡片、标签、提示等（113 处），medium 用于弹窗、下拉浮层等（31 处），large 没有组件引用。
 */
export const arcoRadiusMap = {
  'border-radius-small': 4,
  'border-radius-medium': 12,
  'border-radius-large': 16,
} as const satisfies Record<string, RadiusValue>;
