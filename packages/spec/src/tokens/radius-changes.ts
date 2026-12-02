/**
 * 圆角规范：相对旧版的改动、待决问题，以及主流方案对照数据（取自各方案官方包）。
 */
import type { ColorChange } from './changes';

export const radiusChanges: ColorChange[] = [
  {
    title: 'Arco 卡片与文字提示单独对齐（v3）',
    before: 'Arco 的卡片和文字提示共用 small，圆角为 4，与使用建议（卡片 8、浮层 12）不一致',
    after: '在 Arco 套件里单独覆盖：带边框卡片（含封面）8，文字提示 12',
    why: '直接覆盖这两个组件的圆角属性，不在容器上改 --border-radius-small，避免卡片里的按钮、输入框也跟着变成 8。',
  },
  {
    title: '控件默认圆角改为 4（v2）',
    before: '控件：小号 4 / 默认 6 / 大号 8；Arco small 映射为 6',
    after: '控件：默认 4（含小号）/ 大号 6；Arco small 映射为 4',
    why: '按你的决定，控件圆角收回到 4，更接近 Arco 偏方正的观感；小号控件与默认合并为一档，复选框也随之与建议一致。',
  },
  {
    title: '去掉语义圆角，改为数值 + 场景使用建议',
    before: '原始圆角 radius/0～16、full，另有 8 个语义圆角（control/small·default·large、surface/default·floating·featured、none、pill）',
    after: '只保留原始数值：--ds-radius-0 / 2 / 4 / 6 / 8 / 12 / 16 / full；旧语义圆角改写成场景使用建议，数值不变（控件 4 / 6 / 8，表面 8 / 12 / 16）',
    why: '与间距规范同一种结构，按你的决定只保留一层数值。',
  },
  {
    title: 'Arco 组件的圆角同步为规范值',
    before: 'Arco 默认：small 2px（按钮、输入框、卡片、标签等）、medium 4px（弹窗、下拉浮层）、large 8px',
    after: 'small → 6、medium → 12、large → 16',
    why: '控件默认圆角定为 6；Arco 的圆角是 CSS 变量（与字号、间距不同），覆盖后 Arco 组件和自己写的组件圆角一致。medium 主要用于弹窗、下拉浮层，对应「浮层 12」；large 没有组件引用，按顺序映射到 16。',
  },
];

export const radiusOpenQuestions: string[] = [];

export interface RadiusSystem {
  name: string;
  source: string;
  values: (number | string)[];
  control: string;
}

export const radiusSystems: RadiusSystem[] = [
  { name: 'Arco Design', source: 'global.less @border-radius-*', values: [0, 2, 4, 8, '50%'], control: '按钮、输入框 2' },
  { name: 'Ant Design 5', source: 'seed borderRadius 6 + genRadius', values: [2, 4, 6, 8], control: '按钮、输入框 6' },
  { name: 'Semi Design', source: 'global.scss --semi-border-radius-*', values: [3, 6, 12, '50%', 9999], control: '按钮、标签 3' },
  { name: 'TDesign', source: 'tdesign.css --td-radius-*', values: [2, 3, 6, 9, '50%', 999], control: '默认 3' },
  { name: 'Atlassian', source: '@atlaskit/tokens shape', values: [2, 4, 6, 8, 12, 16, 'full'], control: '—' },
  { name: 'GitHub Primer', source: '@primer/primitives border', values: [3, 6, 12, 'full'], control: '默认 6' },
];
