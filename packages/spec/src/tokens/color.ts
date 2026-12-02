/**
 * 颜色规范 · 第一层：原始色板（Primitive）
 *
 * 来源：「AI Agent Design Tokens」既有色板。
 * - 11 组不透明十阶色板，06 为色相锚点（彩度最高的一档）。
 * - v6 新增 lime / cyan / magenta：色相取自 Arco 同名色，明度曲线与现有色板一致，补齐绿–蓝、紫–红之间的空缺。
 * - v2 调整：按 OKLCH 明度把彩色 04/05/06、中性 08 拉匀（相邻档明度差约 8～10），
 *   色相不变，01–03 与 07–10 原值保留，07 的白字对比度校准不受影响。旧值见 changes.ts。
 * - v4 状态色跟随国内主流 B 端设计系统的亮度：green / orange 的 06 恢复为 #00B42A / #FF7D00，深色档依次后移，
 *   原来白字 5.4 的那档移到 08，用作状态文字色。brand / red 的 07 仍是白字 5.4 左右的「操作实底」档。
 * - 透明色板见下方 alphaScales：对应透明色由实色自动推导，另有黑/白两组工具透明色。
 * - 这里只放颜色本身，不规定用途；用途在 semantic.ts 里定义。
 */

/** 10 档色阶，下标 0 对应 01 档 */
export type Scale = readonly [string, string, string, string, string, string, string, string, string, string];

export type ThemeMode = 'light' | 'dark';

export const palettes = {
  brand: ['#F4F9FF', '#E3EEFF', '#C2DAFF', '#9CC3FE', '#6BA4FF', '#2E81FD', '#1B66D1', '#094CA9', '#04377E', '#022356'],
  grayblue: ['#F7F8FA', '#F2F3F5', '#E3E7EC', '#C5CAD0', '#A1A8B0', '#848C96', '#656E7A', '#4B535E', '#323A44', '#192027'],
  red: ['#FFF6F5', '#FFE8E5', '#FFCDC7', '#FFA69D', '#FF726A', '#F5212D', '#D11522', '#A60014', '#7C000C', '#540005'],
  orange: ['#FFF7F2', '#FFE9DD', '#FBD0B6', '#F4B28B', '#F99759', '#FF7D00', '#D26603', '#A95100', '#833D00', '#612B00'],
  yellow: ['#FFF7ED', '#F9EBD8', '#EED5B3', '#EEC891', '#F4BA63', '#FAAD14', '#E29B00', '#C48600', '#AB7400', '#996800'],
  lime: ['#F8FBE4', '#ECF5C0', '#D6E994', '#BCD961', '#A0C92C', '#85B808', '#669802', '#4A7800', '#345901', '#213F01'],
  green: ['#EFFCEF', '#DDF3DC', '#BBE3BA', '#8ECC8E', '#5DBE60', '#00B42A', '#039823', '#007B1A', '#005E11', '#00450A'],
  cyan: ['#EAFDFA', '#CAFAF3', '#9BECE4', '#5DD8CF', '#0AC3BF', '#00AEAE', '#028F94', '#057178', '#04545E', '#003A44'],
  purple: ['#F8F8FF', '#EBECFF', '#D5D5FF', '#BAB8FE', '#9C95FD', '#8170F9', '#6857CF', '#5040A7', '#3A2E7D', '#251C55'],
  magenta: ['#FFF6F9', '#FEE7F0', '#FFC9DF', '#FDA0C9', '#F66EB0', '#E73297', '#C4207E', '#9B1262', '#740448', '#4F002F'],
  gray: ['#FAFAFA', '#F5F5F5', '#E7E7E7', '#C9C9C9', '#A7A7A7', '#8B8B8B', '#6D6D6D', '#525252', '#393939', '#1F1F1F'],
} as const satisfies Record<string, Scale>;

export type PaletteName = keyof typeof palettes;

export const paletteNotes: Record<PaletteName, string> = {
  brand: '品牌识别与主要操作',
  grayblue: '默认中性：文字、图标、边框、背景',
  red: '错误 / 失败',
  orange: '警告 / 风险',
  green: '成功 / 完成',
  yellow: '金黄强调 · 不承担普通正文',
  lime: '青柠 · 分类与图表（v6 新增）',
  cyan: '青 · 分类与图表（v6 新增）',
  purple: '特殊能力候选',
  magenta: '品红 · 分类与图表（v6 新增）',
  gray: '通用中性备选 · 不进入语义层',
};

/**
 * 基色
 * - white：纯白。
 * - black：带中性色蓝调的最深色（色相与 grayblue 一致，约 250°），不是纯黑 #000000。
 *   v7 起整套中性色都偏蓝，纯黑会显得发灰发冷，和界面其他深色不统一。
 */
export const baseColors = { white: '#FFFFFF', black: '#020407' } as const;

export type BaseColorName = keyof typeof baseColors;

/**
 * 透明色板（Alpha）
 *
 * 1. 对应透明色板：每一档都和同名实色一一对应。
 *    亮色：透明色叠在白底上 = 同档实色（数值由实色自动推导，不手工维护）。
 *    暗色：以 06 为基色、按固定透明度叠在暗底上，用于暗色下的浅底、悬停和选中。
 *    只有浅色档位需要透明版：06 以后的透明度已经接近不透明，没有意义。
 * 2. 工具透明色：ink-alpha / white-alpha，用于遮罩、阴影、图片上的叠加，不对应实色。
 *    ink-alpha（墨色）跟随中性色的蓝调：亮色以 grayblue/10 为基色；暗色以基色 black（#020407）为基色
 *    （暗色页面底就是 grayblue/10，用它做遮罩会看不出来）。v7 起替代纯黑的 black-alpha。
 *
 * 用法：文字、图标、承载白字的实底一律用实色；
 *       浅底、悬停、选中、边框、标签在背景不确定（非白底、层层叠加、暗色模式）时用透明色。
 */

/** 哪些色板有对应透明版，以及有几档 */
export const alphaSteps = {
  brand: 5,
  grayblue: 10,
  red: 5,
  orange: 5,
  green: 5,
  yellow: 5,
  lime: 5,
  cyan: 5,
  purple: 5,
  magenta: 5,
} as const satisfies Partial<Record<PaletteName, number>>;

type AlphaSource = keyof typeof alphaSteps;

/** 暗色下对应透明色的透明度（彩色：06 基色；中性：白色基色） */
const darkChromaticAlphas = [0.08, 0.14, 0.22, 0.32, 0.45];
const darkNeutralAlphas = [0.04, 0.06, 0.08, 0.16, 0.24, 0.36, 0.48, 0.64, 0.8, 0.92];

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const rgba = ([r, g, b]: readonly number[], a: number) => `rgba(${r}, ${g}, ${b}, ${Number(a.toFixed(3))})`;

/**
 * 求一个透明色，使它叠在 bg 上的结果等于 target。
 * 取能做到这一点的最小透明度（某个通道刚好到 0 或 255），颜色最「纯」。
 */
export function matchedAlpha(target: string, bg = '#FFFFFF'): string {
  const t = hexToRgb(target);
  const b = hexToRgb(bg);
  let a = 0;
  for (let i = 0; i < 3; i++) {
    const need = t[i] < b[i] ? (b[i] - t[i]) / b[i] : t[i] > b[i] ? (t[i] - b[i]) / (255 - b[i]) : 0;
    a = Math.max(a, need);
  }
  a = Math.ceil(a * 1000) / 1000;
  if (a === 0) return rgba(b, 0);
  const c = t.map((ti, i) => Math.max(0, Math.min(255, Math.round(b[i] - (b[i] - ti) / a))));
  return rgba(c, a);
}

export type AlphaPaletteName = `${AlphaSource}-alpha` | 'ink-alpha' | 'white-alpha';

export interface AlphaScale {
  light: readonly string[];
  dark: readonly string[];
  /** 对应的实色色板；工具透明色为空 */
  source?: AlphaSource;
}

function buildAlphaScales(): Record<AlphaPaletteName, AlphaScale> {
  const out = {} as Record<AlphaPaletteName, AlphaScale>;
  for (const [name, count] of Object.entries(alphaSteps) as [AlphaSource, number][]) {
    const ramp = palettes[name];
    const light = ramp.slice(0, count).map((hex) => matchedAlpha(hex));
    const dark =
      name === 'grayblue'
        ? darkNeutralAlphas.map((a) => rgba([255, 255, 255], a))
        : darkChromaticAlphas.slice(0, count).map((a) => rgba(hexToRgb(ramp[5]), a));
    out[`${name}-alpha`] = { light, dark, source: name };
  }
  const tool = [0.04, 0.06, 0.08, 0.16, 0.24, 0.36, 0.48, 0.64, 0.8, 0.92];
  const inkLight = hexToRgb(palettes.grayblue[9]);
  const inkDark = hexToRgb(baseColors.black);
  out['ink-alpha'] = { light: tool.map((a) => rgba(inkLight, a)), dark: tool.map((a) => rgba(inkDark, a)) };
  out['white-alpha'] = { light: tool.map((a) => rgba([255, 255, 255], a)), dark: tool.map((a) => rgba([255, 255, 255], a)) };
  return out;
}

export const alphaScales = buildAlphaScales();

export function alphaValue(name: AlphaPaletteName, step: number, mode: ThemeMode = 'light'): string {
  const v = alphaScales[name][mode][step - 1];
  if (v === undefined) throw new Error(`${name} 没有第 ${step} 档`);
  return v;
}


/**
 * 功能角色 → 使用哪个色板（翻译到组件库时用）。
 * 想换品牌色：改 brand 色板的值即可。
 */
export const roles = {
  primary: 'brand',
  success: 'green',
  warning: 'orange',
  danger: 'red',
  link: 'brand',
  neutral: 'grayblue',
} as const satisfies Record<string, PaletteName>;

export type Role = keyof typeof roles;
