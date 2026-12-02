/**
 * 表格 Table · 规格 v1
 */
import type { ComponentSpec } from './types';

/** 表格密度：三档，默认适中 */
export const tableDensities = {
  compact: { label: '紧凑', rowHeight: 38, paddingX: 8, textRole: 'body-compact', lineHeight: 20, usage: '高密度数据：日志、明细、对账' },
  default: { label: '适中', rowHeight: 46, paddingX: 12, textRole: 'body-medium', lineHeight: 22, usage: '默认：列表页、管理后台' },
  loose: { label: '宽松', rowHeight: 54, paddingX: 16, textRole: 'body-medium', lineHeight: 22, usage: '行数少、内容需要呼吸感：配置项、看板里的表格' },
} as const;
export type TableDensity = keyof typeof tableDensities;
export const tableDensityOrder: TableDensity[] = ['compact', 'default', 'loose'];

/** 选择列、展开列的固定宽度 */
export const tableFixedColumnWidth = 40;

export const tableSpec: ComponentSpec = {
  key: 'table',
  title: '表格',
  name: 'Table',
  description: '展示、比较、批量处理同一类数据。三档密度，默认适中（46）；只有行之间的横线，放在白色卡片里，不加外框。',
  anatomy: [
    { part: '表头', note: '灰底 fill.secondary，文字 text.strong，字重 500；与内容同字号、同行高' },
    { part: '单元格', note: '行高含 1px 分割线；左右内边距随密度 8 / 12 / 16；文字单行，超出省略，悬停显示完整内容' },
    { part: '分割线', note: '默认只有行之间的横线（border.medium）；交叉表格、逐格对比、可编辑表格加竖线' },
    { part: '选择列 / 展开列', note: '固定宽 40，内容居中' },
    { part: '操作列', note: '文字按钮，迷你或小号；最多 3 个，超出收进「更多」；横向滚动时固定在右侧' },
  ],
  sizeColumns: [
    { key: 'rowHeight', label: '行高', note: '含 1px 分割线，表头相同' },
    { key: 'paddingX', label: '左右内边距' },
    { key: 'textRole', label: '文本角色' },
    { key: 'arco', label: '组件库写法' },
  ],
  sizes: [
    { size: 'compact', label: '紧凑', values: { rowHeight: 38, paddingX: 8, textRole: 'body-compact', arco: 'density="compact"（或 size="small"）' } },
    { size: 'default', label: '适中（默认）', values: { rowHeight: 46, paddingX: 12, textRole: 'body-medium', arco: '默认' } },
    { size: 'loose', label: '宽松', values: { rowHeight: 54, paddingX: 16, textRole: 'body-medium', arco: 'density="loose"' } },
  ],
  states: [
    { key: 'default', label: '默认' },
    { key: 'hover', label: '悬停' },
  ],
  variants: [
    {
      key: 'header',
      label: '表头',
      usage: '',
      states: {
        default: { background: 'fill.secondary', text: 'text.strong', border: 'border.medium' },
      },
    },
    {
      key: 'row',
      label: '内容行',
      usage: '',
      states: {
        default: { background: 'background.primary', text: 'text.strong', border: 'border.medium' },
        hover: { background: 'fill.tertiary', text: 'text.strong' },
      },
    },
    {
      key: 'checked',
      label: '勾选的行',
      usage: '多选框勾选后，整行浅品牌色',
      states: {
        default: { background: 'fill.selected' },
        hover: { background: 'fill.selected-hover' },
      },
    },
    {
      key: 'stripe',
      label: '斑马纹（偶数行）',
      usage: '列多、需要横向滚动的宽表',
      states: {
        default: { background: 'fill.tertiary' },
        hover: { background: 'fill.tertiary-hover' },
      },
    },
    {
      key: 'expand',
      label: '展开内容',
      usage: '展开行下方的详情区',
      states: {
        default: { background: 'fill.tertiary' },
      },
    },
  ],
  rules: [
    '默认只有行之间的横线、没有外框：表格放在白色卡片里，卡片就是容器。交叉表格、逐格对比、可编辑表格加竖线；列多需横向滚动的宽表加斑马纹（保留横线）。',
    '悬停高亮始终开启；排序列不改底色，只靠表头排序图标变品牌色。',
    '文字左对齐；数字、金额右对齐，表头跟随；状态标签、操作列左对齐。',
    '默认单行，超出省略并在悬停时显示完整内容；需要完整展示的列（如备注）最多 2 行。',
    '操作列用文字按钮（迷你或小号），最多 3 个，超出收进「更多」；危险操作放最后或收进「更多」；横向滚动时固定在右侧。',
    '状态用小号标签（20）；人员用头像 + 姓名；空值显示「-」。',
    '紧凑档用 body-compact（13 / 20），只在高密度表格里用，不和适中档的表格并排出现。',
  ],
  changes: [
    {
      title: '三档行高 38 / 46 / 54，默认 46（v1）',
      before: '组件库四档 24 / 33 / 37 / 41，默认 41，比主流方案密一档',
      after: '紧凑 38、适中 46（默认）、宽松 54，均含 1px 分割线；紧凑档用 body-compact',
      why: '与你 Figma 里的表格一致，也与 antd、TDesign、Semi 的三档（39 / 47 / 55）基本相同；适中档里放 32 的控件上下各留 7px。',
    },
    {
      title: '左右内边距随密度 8 / 12 / 16（v1）',
      before: '组件库四档都是 16',
      after: '紧凑 8、适中 12、宽松 16',
      why: '你 Figma 里的数值；紧凑档同时变矮、变窄，同样宽度能多放列（antd、TDesign 也随档位变化）。',
    },
    {
      title: '表头接到语义色（v1）',
      before: '表头底色、文字、分割线用组件库自己的灰（neutral-2 / gray-10 / neutral-3），不随规范变化',
      after: '底色 fill.secondary，文字 text.strong，字重 500；分割线 border.medium',
      why: '按你的决定：灰底深字（与 Arco、你的 Figma 一致）；字重 500 让表头不显得太重。亮色数值与原来几乎相同，暗色与其他填充统一。',
    },
    {
      title: '默认去掉外框（v1）',
      before: '组件库默认有外框',
      after: '默认只有横线；竖线、斑马纹按场景开启',
      why: '表格放在白色卡片里，再加外框是双层框；antd、TDesign、Semi 和你的 Figma 默认都没有外框。',
    },
    {
      title: '勾选的行改为浅品牌色（v1）',
      before: '组件库勾选多行后整行不变色，只能看多选框；悬停、斑马纹、排序列都是同一个最浅灰',
      after: '勾选 fill.selected（悬停 fill.selected-hover）；斑马纹行悬停加深为 fill.tertiary-hover；排序列不改底色',
      why: 'antd、TDesign 的做法，一眼看出选了哪些行；减少同一种灰叠在一起时悬停看不出来的情况。',
    },
  ],
  openQuestions: [],
};
