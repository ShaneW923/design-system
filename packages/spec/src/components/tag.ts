/**
 * 标签 Tag · 规格 v1
 */
import type { ComponentSpec, StateStyle, VariantSpec } from './types';
import type { SemanticName } from '../tokens/semantic';

/** 标签颜色：规范里的 10 个强调色 */
export const tagAccents = [
  { key: 'gray', label: '灰', usage: '默认、中性信息' },
  { key: 'blue', label: '蓝', usage: '进行中、信息' },
  { key: 'green', label: '绿', usage: '成功、已完成、启用' },
  { key: 'orange', label: '橙', usage: '警告、待处理' },
  { key: 'red', label: '红', usage: '失败、异常、停用' },
  { key: 'yellow', label: '黄', usage: '需关注（与橙并用时区分优先级）' },
  { key: 'purple', label: '紫', usage: '分类' },
  { key: 'lime', label: '青柠', usage: '分类' },
  { key: 'cyan', label: '青', usage: '分类' },
  { key: 'magenta', label: '品红', usage: '分类' },
] as const;
export type TagAccent = (typeof tagAccents)[number]['key'];

/**
 * 组件库的 color 取值 → 规范强调色。
 * 组件库有 13 种颜色，其中 arcoblue / orangered / gold / pinkpurple 与相近色合并。
 */
export const tagColorAlias: Record<string, TagAccent> = {
  gray: 'gray',
  blue: 'blue',
  arcoblue: 'blue',
  green: 'green',
  orange: 'orange',
  orangered: 'orange',
  red: 'red',
  gold: 'yellow',
  purple: 'purple',
  pinkpurple: 'purple',
  lime: 'lime',
  cyan: 'cyan',
  magenta: 'magenta',
};

const accent = (k: TagAccent): Record<string, StateStyle> => ({
  light: {
    background: `background.accent-${k}` as SemanticName,
    text: `text.accent-${k}` as SemanticName,
    border: 'transparent',
  },
  bordered: {
    background: `background.accent-${k}` as SemanticName,
    text: `text.accent-${k}` as SemanticName,
    border: `border.accent-${k}` as SemanticName,
  },
});

const variants: VariantSpec[] = [
  {
    key: 'default',
    label: '默认（不设颜色）',
    usage: '筛选条件、已选项、关键词',
    states: {
      light: { background: 'fill.secondary', text: 'text.strong', border: 'transparent' },
      bordered: { background: 'fill.secondary', text: 'text.strong', border: 'border.medium' },
    },
  },
  ...tagAccents.map((a) => ({ key: a.key, label: a.label, usage: a.usage, states: accent(a.key) })),
];

export const tagSpec: ComponentSpec = {
  key: 'tag',
  title: '标签',
  name: 'Tag',
  description: '标记状态、分类或关键词。默认浅底无边框；需要更强的区分时加描边。',
  anatomy: [
    { part: '容器', note: '高度按档位，左右内边距 8（另有 1px 透明边框）' },
    { part: '图标（可选）', note: '与文字间距 4，颜色跟随文字' },
    { part: '关闭按钮（可选）', note: '12px，与文字间距 4' },
  ],
  sizeColumns: [
    { key: 'height', label: '高度' },
    { key: 'paddingX', label: '文字距外沿', note: '含 1px 边框' },
    { key: 'fontSize', label: '字号' },
    { key: 'radius', label: '圆角' },
  ],
  sizes: [
    { size: 'small', label: '小', values: { height: 20, paddingX: 9, fontSize: 12, radius: 4 } },
    { size: 'default', label: '默认', values: { height: 24, paddingX: 9, fontSize: 12, radius: 4 } },
    { size: 'medium', label: '中', values: { height: 28, paddingX: 9, fontSize: 14, radius: 4 } },
    { size: 'large', label: '大', values: { height: 32, paddingX: 9, fontSize: 14, radius: 4 } },
  ],
  states: [
    { key: 'light', label: '浅底' },
    { key: 'bordered', label: '描边' },
  ],
  variants,
  rules: [
    '表格里的状态标签用小号（20）；卡片、详情页用默认（24）。',
    '状态颜色固定：成功绿、警告橙、失败红、进行中蓝；分类标签用紫、青柠、青、品红，不与状态色混用。',
    '一行最多 3 个标签，超出用「+N」收起。',
  ],
  changes: [
    {
      title: '标签字重保持 500（v2）',
      before: '待定：组件库写死 500，Windows 显示为常规体；antd、TDesign、Semi 都是 400',
      after: '保持 500',
      why: '按你的决定：非标题的强调用 500，Mac 上更精致，Windows 退回常规体也可以接受（字体规范 v8）。',
    },
    {
      title: '建立标签规格（v1）',
      before: '使用组件库默认样式',
      after: '四档 20 / 24 / 28 / 32；默认 + 10 个强调色 × 浅底 / 描边',
      why: '尺寸跟随国内主流 B 端设计系统。',
    },
    {
      title: '标签颜色接到规范强调色（v1）',
      before: '组件库标签用它自己的 13 组色板（未经规范调整），与颜色规范里的标签色不一致',
      after: '文字 text.accent-*、底色 background.accent-*、描边 border.accent-*；arcoblue → 蓝、orangered → 橙、gold → 黄、pinkpurple → 紫',
      why: '颜色规范（v5～v6）已经专门为标签调过底色和文字对比度（含黄 / 橙区分），组件也要用这套。',
    },
  ],
  openQuestions: [],
};
