/**
 * 阴影规范
 *
 * 旧版没有阴影规范，这里按你的决定从 Arco 出发：
 *   - 档位与数值沿用 Arco 的 3 档（2/5、4/10、8/20，即向下偏移 / 模糊）；
 *   - 颜色改用带中性色蓝调的墨色（与 ink-alpha 同一基色），不用纯黑；
 *   - 结构与间距、圆角一致：几档数值 + 场景使用建议，不设语义变量；
 *   - Arco 组件的阴影在套件里逐个覆盖成规范阴影。
 */
import { baseColors, palettes, type ThemeMode } from './color';

export type ShadowLevel = 1 | 2 | 3;
export type ShadowDirection = 'down' | 'up';

/** 每档的偏移与模糊（px），与 Arco @shadow1 / 2 / 3 一致 */
export const shadowLevels: Record<ShadowLevel, { offset: number; blur: number }> = {
  1: { offset: 2, blur: 5 },
  2: { offset: 4, blur: 10 },
  3: { offset: 8, blur: 20 },
};

/**
 * 阴影颜色：墨色。
 * 亮色：基色 grayblue/10，10%（与 Arco 的 10% 相同，只是带蓝调）；
 * 暗色：基色 black（#020407），36%。暗色背景本身很深，10% 的阴影几乎看不见，需要更高的不透明度。
 */
export const shadowColor: Record<ThemeMode, { base: string; alpha: number }> = {
  light: { base: palettes.grayblue[9], alpha: 0.1 },
  dark: { base: baseColors.black, alpha: 0.36 },
};

function rgba(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

export function shadowValue(level: ShadowLevel, mode: ThemeMode, direction: ShadowDirection = 'down'): string {
  const { offset, blur } = shadowLevels[level];
  const { base, alpha } = shadowColor[mode];
  return `0 ${direction === 'up' ? -offset : offset}px ${blur}px ${rgba(base, alpha)}`;
}

/** 1 → '--ds-shadow-1'；向上 → '--ds-shadow-1-up' */
export function shadowVar(level: ShadowLevel, direction: ShadowDirection = 'down'): string {
  return `--ds-shadow-${level}${direction === 'up' ? '-up' : ''}`;
}

/**
 * 滚动提示内阴影（表格固定列边缘），偏移与模糊沿用 Arco，颜色改为墨色（v2）。
 * 亮色 15%（与 Arco 原值相同），暗色 50%。
 */
export const scrollShadowAlpha: Record<ThemeMode, number> = { light: 0.15, dark: 0.5 };

export type ScrollShadowSide = 'start' | 'end';

/** start：内容从左侧滚走时出现在左边缘；end：出现在右边缘 */
export function scrollShadowValue(side: ScrollShadowSide, mode: ThemeMode): string {
  return `inset ${side === 'start' ? 6 : -6}px 0 8px -3px ${rgba(shadowColor[mode].base, scrollShadowAlpha[mode])}`;
}

export function scrollShadowVar(side: ScrollShadowSide): string {
  return `--ds-shadow-scroll-${side}`;
}

export interface ShadowUsage {
  scene: string;
  level: ShadowLevel | 0;
  direction?: ShadowDirection;
}

/** 场景使用建议：离页面越「远」，阴影越深 */
export const shadowUsage: { category: string; note: string; items: ShadowUsage[] }[] = [
  {
    category: '贴近页面',
    note: '静止在页面上的元素默认不加阴影，用边框区分；只在悬停、吸顶等需要「浮起一点」时用 1 档。',
    items: [
      { scene: '卡片、面板（静止）：不加阴影，用边框', level: 0 },
      { scene: '卡片悬停、可拖拽元素拿起', level: 1 },
      { scene: '吸顶表头、日期 / 时间选择面板、表格筛选面板', level: 1 },
      { scene: '吸底操作栏（阴影向上）', level: 1, direction: 'up' },
    ],
  },
  {
    category: '浮层',
    note: '浮在内容上方、由操作临时弹出的元素。',
    items: [
      { scene: '下拉菜单、选择器浮层、气泡卡片、文字提示', level: 2 },
      { scene: '全局消息（Message）', level: 2 },
    ],
  },
  {
    category: '远离页面',
    note: '层级最高、没有遮罩衬托的浮层。',
    items: [
      { scene: '通知（Notification）、颜色选择器面板', level: 3 },
      { scene: '弹窗、抽屉：有遮罩时不加阴影（与 Arco 一致）', level: 0 },
    ],
  },
];

/** Arco 表格固定列的滚动提示内阴影 → 规范滚动阴影（构建时自动扫描 arco.css 覆盖） */
export const arcoScrollShadowMap: Record<string, ScrollShadowSide> = {
  'inset 6px 0 8px -3px rgba(0, 0, 0, 0.15)': 'start',
  'inset -6px 0 8px -3px rgba(0, 0, 0, 0.15)': 'end',
};

/** Arco 编译后 CSS 里的阴影值 → 规范档位（构建时自动扫描 arco.css 覆盖） */
export const arcoShadowMap: Record<string, ShadowLevel> = {
  '0 2px 5px rgba(0, 0, 0, 0.1)': 1,
  '0 2px 5px 0 rgba(0, 0, 0, 0.08)': 1,
  '0 4px 10px rgba(0, 0, 0, 0.1)': 2,
  '0 4px 12px rgba(0, 0, 0, 0.15)': 3,
  '0 8px 20px 0 rgba(0, 0, 0, 0.1)': 3,
};
