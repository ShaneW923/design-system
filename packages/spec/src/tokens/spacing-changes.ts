/**
 * 间距规范：相对旧版的改动、待决问题，以及主流方案对照数据（取自各方案官方包）。
 */
import type { ColorChange } from './changes';

export const spacingChanges: ColorChange[] = [
  {
    title: '表单项之间改为 20（v4）',
    before: '场景建议写「表单项之间 16」，组件库表单项实际是 20',
    after: '表单项之间 20，跟随组件库；「卡片内的分组」仍为 16',
    why: '按你的决定（做表单模板时确认）：组件库出错时让错误文字占用这 20px，出错前后页面不跳动；改成 16 反而要覆盖组件库，并让错误文字更挤。',
  },
  {
    title: '去掉语义间距，改为场景使用建议（v3）',
    before: '4 组 12 个语义间距变量（inline / stack / inset / layout）',
    after: '只保留原始尺度；另写一份按场景的使用建议（组件内部、组件之间、容器内边距、页面布局），直接给出数值',
    why: '间距的关键是数值够用、取值一致；与 Arco、IBM Carbon、GitHub Primer 一样只保留一层数值。场景建议保留了「什么情况用多少」的参考，但不增加额外的变量名。',
  },
  {
    title: '原始间距完全采用 Arco 的尺度（v2）',
    before: '13 档：0 / 2 / 4 / 6 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64',
    after: '23 档，与 Arco 的 @spacing-none、spacing-1 … spacing-22 一一对应：新增 10、36、56、60、72、80、84、96、100、120；仍按数值命名（--ds-space-16 = Arco spacing-7）',
    why: '组件库是 Arco，原始尺度与它完全一致后，自己写的组件和 Arco 组件用的是同一套间距；Arco 的间距是编译进 CSS 的 Less 变量，数值一致就不存在翻译问题。语义间距的 12 个数值都在新尺度里，保持不变。',
  },
  {
    title: '原始间距改为数值命名',
    before: '旧版原始间距叫 spacing/0、spacing/2 …，语义间距叫 spacing/inline/tight 等',
    after: '原始：--ds-space-16；语义：--ds-space-inline-tight。数值与旧版完全一致',
    why: '与字体的原始尺度同一种命名方式（数值命名，语义放在上层），GitHub Primer（base-size-16）也是这样。',
  },
];

export const spacingOpenQuestions: string[] = [];

export interface SpaceSystem {
  name: string;
  source: string;
  values: number[];
  naming: string;
}

export const spaceSystems: SpaceSystem[] = [
  { name: 'Arco Design', source: 'global.less @spacing-*', values: [0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 36, 40, 48, 56, 60, 64, 72, 80, 84, 96, 100, 120], naming: '序号：spacing-1 … spacing-22' },
  { name: 'Ant Design 5', source: 'seed sizeUnit 4 × sizeStep 4 → genSizeMapToken', values: [4, 8, 12, 16, 20, 24, 32, 48], naming: '尺码：sizeXXS … sizeXXL，再派生 padding / margin' },
  { name: 'Semi Design', source: 'variables.scss $spacing-*', values: [0, 2, 4, 8, 12, 16, 20, 24, 32, 40], naming: '松紧：super-tight … super-loose' },
  { name: 'TDesign', source: 'tdesign.css --td-size-*', values: [2, 4, 6, 8, 12, 16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72], naming: '序号 size-1 … 16，再派生 comp-margin / paddingLR / paddingTB' },
  { name: 'IBM Carbon', source: '@carbon/layout spacing', values: [2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160], naming: '序号：spacing-01 … 13' },
  { name: 'Atlassian', source: '@atlaskit/tokens space', values: [0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80], naming: '数值 ÷ 8 × 100：space.100 = 8px；另有 gap 语义' },
  { name: 'GitHub Primer', source: '@primer/primitives base/size', values: [2, 4, 6, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 64, 80, 96, 112, 128], naming: '数值：base-size-16' },
];
