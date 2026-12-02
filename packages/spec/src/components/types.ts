/**
 * 组件规格的共用结构。
 *
 * 每个组件规格 = 尺寸表（每档的高度、内边距、文本角色、图标、圆角……）
 *             + 状态颜色表（类型 × 状态，每格写语义色名称）
 *             + 优化说明（版本记录）与「待你决定」。
 * 这里只描述「应该长什么样」，不涉及任何组件库；翻译成 Arco 覆盖样式在 packages/build。
 */
import type { ColorChange } from '../tokens/changes';
import type { SemanticName } from '../tokens/semantic';
import type { TextRoleName } from '../tokens/typography';
import type { RadiusValue } from '../tokens/radius';

/**
 * 控件尺寸档位（v1）：四档，每档差 4px，默认 32。
 * 跟随国内主流 B 端设计系统的四档结构；antd / TDesign / Semi 为三档 24 / 32 / 40。
 */
export const controlSizes = {
  mini: { height: 24, label: '迷你', usage: '表格行内操作、紧凑工具栏、标签内' },
  small: { height: 28, label: '小', usage: '筛选栏、表格工具栏、卡片头部操作' },
  default: { height: 32, label: '默认', usage: '表单、弹窗、页面主体（无特殊理由都用这一档）' },
  large: { height: 36, label: '大', usage: '登录页、引导页、移动端适配的大触控区' },
} as const;
export type ControlSize = keyof typeof controlSizes;
export const controlSizeOrder: ControlSize[] = ['mini', 'small', 'default', 'large'];

/** 每档对应的文本角色：迷你用 12 号，其余 14 号 */
export const controlTextRole: Record<ControlSize, TextRoleName> = {
  mini: 'body-small',
  small: 'body-medium',
  default: 'body-medium',
  large: 'body-medium',
};

/** 每档圆角：与圆角规范一致（默认 4 含小号，大号 6） */
export const controlRadius: Record<ControlSize, RadiusValue> = {
  mini: 4,
  small: 4,
  default: 4,
  large: 6,
};

/**
 * 颜色格：
 *   - 语义色名称（首选）
 *   - 'transparent'
 *   - { arco, label }：暂时没有对应语义色、沿用组件库自身变量的颜色（会列进「待你决定」）
 */
export type ColorValue = SemanticName | 'transparent' | { arco: string; label: string };

export interface StateStyle {
  background?: ColorValue;
  text?: ColorValue;
  border?: ColorValue;
  /** 边框线型，默认实线 */
  borderStyle?: 'solid' | 'dashed';
  /** 图标、勾选标记、开关圆点等 */
  icon?: ColorValue;
  /** 整体不透明度（例如禁用的开关），不写即 1 */
  opacity?: number;
}

export interface StateDef {
  key: string;
  label: string;
}

export interface VariantSpec {
  key: string;
  label: string;
  usage: string;
  states: Record<string, StateStyle>;
}

export interface SizeColumn {
  key: string;
  label: string;
  /** 说明这一列怎么量，例如「含 1px 边框」 */
  note?: string;
}

export interface SizeRow {
  /** 档位名，通常是 ControlSize；开关、标签等有自己的档位 */
  size: string;
  label: string;
  values: Record<string, number | string>;
}

export interface ComponentSpec {
  key: string;
  title: string;
  /** 组件英文名 */
  name: string;
  description: string;
  /** 结构说明：每个部位叫什么 */
  anatomy?: { part: string; note: string }[];
  sizeColumns: SizeColumn[];
  sizes: SizeRow[];
  /** 状态列的顺序和名称 */
  states: StateDef[];
  variants: VariantSpec[];
  /** 使用规则 */
  rules?: string[];
  changes: ColorChange[];
  openQuestions: string[];
}

/** 主流方案对照（取自官方包） */
export interface SizeSystemRow {
  name: string;
  source: string;
  tiers: string;
  note: string;
}
