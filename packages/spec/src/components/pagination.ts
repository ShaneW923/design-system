/**
 * 分页 Pagination · 规格 v1
 */
import type { ComponentSpec } from './types';

/** 每页条数选项与默认值 */
export const paginationPageSizes = [10, 20, 50, 100] as const;
export const paginationDefaultPageSize = 20;
/** 页数超过这个值才显示「前往」跳转 */
export const paginationJumperThreshold = 10;

export const paginationSpec: ComponentSpec = {
  key: 'pagination',
  title: '分页',
  name: 'Pagination',
  description: '在多页数据之间切换。统一小号 28；页码无边框，当前页浅品牌底。表格下方「共 N 条」在最左，页码等在最右。',
  anatomy: [
    { part: '共 {N} 条', note: '始终显示；在表格下方时放在最左' },
    { part: '页码 + 上一页 / 下一页', note: '始终显示（只有一页时也显示）；页码之间 8' },
    { part: '每页条数', note: '10 / 20 / 50 / 100 条/页，默认 20；列表页显示' },
    { part: '前往 [ ] 页', note: '页数超过 10 页时显示' },
  ],
  sizeColumns: [
    { key: 'height', label: '高度', note: '页码、每页条数、跳转输入框相同' },
    { key: 'minWidth', label: '页码最小宽度' },
    { key: 'gap', label: '页码间距' },
    { key: 'radius', label: '圆角' },
    { key: 'textRole', label: '文本角色' },
    { key: 'marginTop', label: '与表格间距' },
  ],
  sizes: [{ size: 'small', label: '小（统一）', values: { height: 28, minWidth: 28, gap: 8, radius: 4, textRole: 'body-medium', marginTop: 16 } }],
  states: [
    { key: 'default', label: '默认' },
    { key: 'hover', label: '悬停' },
    { key: 'disabled', label: '禁用' },
  ],
  variants: [
    {
      key: 'item',
      label: '页码',
      usage: '',
      states: {
        default: { background: 'transparent', text: 'text.medium' },
        hover: { background: 'fill.tertiary', text: 'text.medium' },
        disabled: { background: 'transparent', text: 'text.disabled' },
      },
    },
    {
      key: 'current',
      label: '当前页',
      usage: '',
      states: {
        default: { background: 'fill.selected', text: 'text.selected' },
      },
    },
  ],
  rules: [
    '分页统一用小号 28，不随表格密度变化；与筛选栏同一高度。',
    '表格下方、间距 16：「共 {N} 条」在最左，页码、每页条数、跳转在最右。',
    '页码和上一页 / 下一页始终显示，只有一页时也显示，不让分页忽隐忽现。',
    '每页条数 10 / 20 / 50 / 100，默认 20；页数超过 10 页时显示「前往 [ ] 页」。',
    '弹窗、抽屉、卡片里的小列表用简洁分页：上一页 / 下一页 + 当前页 / 总页数，不显示每页条数和跳转。',
    '翻页后回到表格顶部；筛选条件变化时回到第 1 页。',
  ],
  changes: [
    {
      title: '页码无边框、当前页浅品牌底（v1）',
      before: '组件库当前页用信息浅底（fill.info-weak，比选中色深一档）',
      after: '当前页 fill.selected + text.selected；悬停 fill.tertiary；页码无边框',
      why: '按你的决定：与填充式控件风格统一，表格下方不出现一排带框小方块（Arco、Semi 的做法）；当前页与表格勾选行用同一个选中色。',
    },
    {
      title: '统一小号 28（v1）',
      before: '组件库表格分页跟表格 size 走，默认 32',
      after: '统一 28，不随表格密度变化',
      why: '你 Figma 里的做法；分页是辅助操作，比主体控件小一档，与筛选栏同高。',
    },
    {
      title: '总条数放最左，默认每页 20 条（v1）',
      before: '组件库总条数紧挨页码在右侧；默认每页 10 条，选项 10～50',
      after: '「共 {N} 条」在最左；每页 10 / 20 / 50 / 100，默认 20；超过 10 页显示跳转',
      why: '左右两端对齐是你 Figma 的排法；B 端列表 10 条一般放不满一屏。',
    },
  ],
  openQuestions: [],
};
