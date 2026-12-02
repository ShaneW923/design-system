/**
 * 阴影规范：说明、待决问题，以及主流方案对照数据（取自各方案官方包）。
 */
import type { ColorChange } from './changes';

export const shadowChanges: ColorChange[] = [
  {
    title: '表格固定列滚动阴影改为墨色（v2）',
    before: 'Arco 表格横向滚动时固定列边缘的内阴影：纯黑 15%，暗色下不变',
    after: '--ds-shadow-scroll-start / end：偏移与模糊沿用 Arco（inset ±6px 0 8px -3px），颜色改为墨色，亮色 15%、暗色 50%；Arco 表格的 8 条相关规则由构建自动覆盖',
    why: '与其他阴影同一颜色来源；暗色下提高不透明度，避免在深色表格上看不见。暗色浮层阴影确认保持 36%。',
  },
  {
    title: '新建阴影规范：Arco 的 3 档 + 墨色',
    before: '旧版没有阴影规范；Arco 默认 3 档阴影，颜色为纯黑 10%',
    after: '--ds-shadow-1 / 2 / 3（向下）与 -up（向上）；数值同 Arco，颜色改为墨色：亮色 grayblue/10 10%，暗色 #020407 36%',
    why: '数值与 Arco 一致，自己写的浮层和 Arco 组件观感相同；颜色跟随中性色的蓝调，与遮罩（ink-alpha）一致。',
  },
  {
    title: 'Arco 组件阴影覆盖为规范值',
    before: 'Arco 的阴影是编译进 CSS 的固定值（不能用 CSS 变量覆盖），纯黑，暗色模式下也不变',
    after: '构建时自动扫描 arco.css，把用到 Arco 阴影的组件（下拉、选择器、气泡、文字提示、消息、日期面板、通知等）逐个改为规范变量，暗色模式随之切换',
    why: '与卡片、文字提示圆角的对齐方式相同；自动扫描可以避免手写遗漏，Arco 升级后重新生成即可。',
  },
];

export const shadowOpenQuestions: string[] = [];

export interface ShadowSystem {
  name: string;
  source: string;
  levels: string;
  color: string;
}

export const shadowSystems: ShadowSystem[] = [
  { name: 'Arco Design', source: 'global.less @shadow1～3', levels: '3 档 × 9 个方向：0 2px 5px / 0 4px 10px / 0 8px 20px', color: '纯黑 10%' },
  { name: 'Ant Design 5', source: 'alias boxShadow / Secondary / Tertiary', levels: '3 个，每个 3 层叠加', color: '纯黑 2%～12%' },
  { name: 'Semi Design', source: 'global.scss --semi-shadow-elevated', levels: '1 个：0 0 1px + 0 4px 14px', color: '纯黑 30% / 10%' },
  { name: 'TDesign', source: 'tdesign.css --td-shadow-1～3', levels: '3 档，每档 3 层叠加', color: '纯黑 4%～20%' },
  { name: 'Atlassian', source: '@atlaskit/tokens shadow', levels: 'raised / overflow / overlay', color: '带色调 #1E1F21' },
  { name: 'GitHub Primer', source: '@primer/primitives shadow', levels: 'resting xsmall～medium、floating small～xlarge', color: '带色调 #25292E / #1F2328' },
];
