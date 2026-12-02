/**
 * 控件尺寸 · 主流方案对照。数值取自各方案官方 npm 包（采集时间 2026-11-27）。
 */
import type { SizeSystemRow } from './types';

export const sizeSystems: SizeSystemRow[] = [
  { name: 'Arco Design 2.66', source: 'global.less @size-mini / small / default / large', tiers: '24 / 28 / 32 / 36', note: '四档；按钮左右内边距 11 / 15 / 15 / 19（+1 边框）；迷你 12 号字，其余 14' },
  { name: 'Ant Design 5.29', source: 'seed controlHeight 32 × 0.75 / 1 / 1.25', tiers: '24 / 32 / 40', note: '三档；按钮内边距 7 / 15 / 15（+1 边框）；字号 14 / 14 / 16' },
  { name: 'TDesign React 1.19', source: '_size.less --td-comp-size-xs / m / xl', tiers: '24 / 32 / 40', note: '三档；按钮内边距 8 / 16 / 24；字号 12 / 14 / 16' },
  { name: 'Semi Design 2.105', source: 'variables.scss $height-control-*', tiers: '24 / 32 / 40', note: '三档；按钮内边距默认 12、大号 16' },
];
