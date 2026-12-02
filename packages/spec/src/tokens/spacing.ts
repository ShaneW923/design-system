/**
 * 间距规范
 *
 * 只有一层原始尺度，与 Arco 的 @spacing-* 一一对应（v2），按数值命名（--ds-space-16 = 16px = Arco spacing-7）。
 * v3 去掉语义间距变量，改为「场景使用建议」：组件和页面直接用数值，按建议取值。
 */

/** 原始间距（px），与 Arco global.less 的 @spacing-none、@spacing-1 … @spacing-22 一一对应 */
export const spaceScale = [0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 36, 40, 48, 56, 60, 64, 72, 80, 84, 96, 100, 120] as const;

/** 原始间距在 Arco 里的名字（0 → spacing-none，2 → spacing-1 …） */
export function arcoSpacingName(value: number): string {
  const i = spaceScale.indexOf(value as SpaceValue);
  return i <= 0 ? 'spacing-none' : `spacing-${i}`;
}
export type SpaceValue = (typeof spaceScale)[number];

/**
 * 场景使用建议（v3）：不再设语义间距变量，直接用原始数值，按下面的场景取值。
 * 常用值是 2 / 4 / 6 / 8 / 12 / 16，页面布局再用 20 / 24 / 32 / 48；其余数值为与 Arco 保持一致而保留，平时不用。
 */
export interface SpaceUsage {
  scene: string;
  value: SpaceValue;
}

export const spaceUsage: { category: string; note: string; items: SpaceUsage[] }[] = [
  {
    category: '组件内部',
    note: '控件、标签、图标与文字之间的细小距离。',
    items: [
      { scene: '对齐微调：图标与角标、文字基线修正', value: 2 },
      { scene: '图标与文字之间、标签文字与关闭图标', value: 4 },
      { scene: '紧凑标签、徽标的左右内边距', value: 6 },
    ],
  },
  {
    category: '组件之间',
    note: '同一区域内相邻的控件、列表项。',
    items: [
      { scene: '按钮组、标签组、并排的表单控件', value: 8 },
      { scene: '表单标签与输入框（上下排列）、标题与说明', value: 8 },
      { scene: '工具栏分组、筛选项之间', value: 12 },
      { scene: '列表项、段落之间', value: 12 },
      { scene: '卡片内的分组', value: 16 },
      { scene: '表单项之间（跟随组件库；出错时错误文字占用这段间距，页面不跳动）', value: 20 },
    ],
  },
  {
    category: '容器内边距',
    note: '容器边缘到内容的距离。',
    items: [
      { scene: '表格单元格、小气泡、紧凑面板', value: 8 },
      { scene: '卡片、下拉面板', value: 16 },
      { scene: '弹窗、抽屉、页面内容区', value: 24 },
    ],
  },
  {
    category: '页面布局',
    note: '页面级的分栏与分区。',
    items: [
      { scene: '区块标题与区块内容', value: 20 },
      { scene: '栅格列间隔', value: 24 },
      { scene: '页面内区块之间', value: 32 },
      { scene: '页面主要分区之间', value: 48 },
    ],
  },
];

/** 使用建议里出现的数值，即常用值 */
export const commonSpaceValues: SpaceValue[] = [...new Set(spaceUsage.flatMap((g) => g.items.map((i) => i.value)))].sort((a, b) => a - b);

/** 原始值 16 → '--ds-space-16' */
export function spaceVar(value: number): string {
  return `--ds-space-${value}`;
}
