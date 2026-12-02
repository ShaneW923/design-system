/**
 * spec → Arco 主题
 *
 * 这是「翻译层」：spec 只描述颜色本身和用途，这里负责把它写成 Arco 认识的格式。
 * 主要翻译点：
 *   - Arco 的色板变量要求 RGB 三元组（'27,102,209'）。
 *   - Arco 约定 6 = 默认、5 = 悬停、7 = 按下，且悬停更亮；
 *     我们的规则是 07 默认、08 悬停、09 按下（悬停更暗）。
 *     所以 Arco 的 5/6/7 不直接取色板档位，而是取 spec 的 fill.*、fill.*-hover、fill.*-active。
 *   - Arco 暗色模式的色板是反转的（1 最暗），这里同样反转输出。
 *
 * 运行：pnpm tokens
 */
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  palettes,
  roles,
  semantic,
  resolveSemantic,
  semanticVar,
  type PaletteName,
  type SemanticName,
  type ThemeMode,
  fontFamilies,
  fontSizes,
  fontWeights,
  lineHeights,
  textRoles,
  textRoleVars,
  textModifiers,
  spaceScale,
  spaceVar,
  radiusScale,
  radiusVar,
  RADIUS_FULL,
  arcoRadiusMap,
  shadowLevels,
  shadowValue,
  shadowVar,
  arcoShadowMap,
  arcoScrollShadowMap,
  scrollShadowValue,
  scrollShadowVar,
  type ShadowLevel,
  type TextRoleName,
} from '@ds/spec';

import { componentsCss } from './arco-components';

const here = dirname(fileURLToPath(import.meta.url));
const outFile = resolve(here, '../../kits/react-arco/src/theme/tokens.generated.css');

/** '#1B66D1' → '27,102,209' */
function hexToRgbTriple(hex: string): string {
  if (!hex.startsWith('#')) throw new Error(`Arco 色板只接受不透明色，收到：${hex}`);
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(',');
}

interface ArcoPaletteSpec {
  palette: PaletteName;
  /** Arco 第 5 / 6 / 7 档对应的 spec 语义色：[悬停, 默认, 按下] */
  states?: [SemanticName, SemanticName, SemanticName];
  /** 只覆盖第 6 档 */
  base?: SemanticName;
}

const arcoPalettes: Record<string, ArcoPaletteSpec> = {
  primary: { palette: roles.primary, states: ['fill.primary-hover', 'fill.primary', 'fill.primary-active'] },
  danger: { palette: roles.danger, states: ['fill.error-hover', 'fill.error', 'fill.error-active'] },
  success: { palette: roles.success, states: ['fill.success-hover', 'fill.success', 'fill.success-active'] },
  warning: { palette: roles.warning, states: ['fill.warning-hover', 'fill.warning', 'fill.warning-active'] },
  link: { palette: roles.link, base: 'text.link' },
  gray: { palette: roles.neutral },
};

/** Arco 的语义变量 ← spec 语义色 */
const arcoSemanticVars: Record<string, SemanticName> = {
  'color-text-1': 'text.strong',
  'color-text-2': 'text.medium',
  'color-text-3': 'text.weak',
  'color-text-4': 'text.disabled',
  'color-bg-1': 'background.primary',
  'color-bg-2': 'background.primary',
  'color-bg-3': 'background.elevated',
  'color-bg-4': 'background.elevated',
  'color-bg-5': 'background.elevated',
  'color-bg-popup': 'background.elevated',
  'color-fill-1': 'fill.tertiary',
  'color-fill-2': 'fill.secondary',
  'color-fill-3': 'fill.secondary-hover',
  'color-fill-4': 'fill.secondary-active',
  'color-border-1': 'border.weak',
  'color-border-2': 'border.medium',
  'color-border-3': 'border.strong',
  'color-border-4': 'border.strong',
  'color-mask-bg': 'background.mask',
  // 总览例外（2026-11-27）：浅色菜单底、文字提示底
  'color-menu-light-bg': 'background.primary',
  'color-tooltip-bg': 'background.inverse',
  // 次要按钮（组件规格 v1）
  'color-secondary': 'fill.secondary',
  'color-secondary-hover': 'fill.secondary-hover',
  'color-secondary-active': 'fill.secondary-active',
  'color-secondary-disabled': 'fill.tertiary',
  // 禁用实底（v8）：数值与组件库原来相同，改为由语义色控制
  'color-primary-light-3': 'fill.primary-disabled',
  'color-danger-light-3': 'fill.error-disabled',
  // 错误 / 警告浅底的悬停（输入类校验悬停、状态按钮悬停）
  'color-danger-light-2': 'fill.error-weak-hover',
  'color-warning-light-2': 'fill.warning-weak-hover',
  // Arco 的提示条、标签、选中态浅底 → spec 的状态浅底（对应透明色）
  'color-primary-light-1': 'fill.info-weak',
  'color-link-light-1': 'fill.info-weak',
  'color-danger-light-1': 'fill.error-weak',
  'color-success-light-1': 'fill.success-weak',
  'color-warning-light-1': 'fill.warning-weak',
};

function paletteSteps(spec: ArcoPaletteSpec, mode: ThemeMode): string[] {
  const ramp: string[] = [...palettes[spec.palette]];
  const steps = mode === 'dark' ? ramp.reverse() : ramp;
  if (spec.states) {
    const [hover, base, active] = spec.states.map((n) => resolveSemantic(n, mode));
    steps[4] = hover;
    steps[5] = base;
    steps[6] = active;
  }
  if (spec.base) steps[5] = resolveSemantic(spec.base, mode);
  return steps;
}

function block(mode: ThemeMode): string {
  const lines: string[] = [];

  lines.push('  /* —— 色板（Arco 要求 RGB 三元组；5/6/7 = 悬停/默认/按下）—— */');
  for (const [prefix, spec] of Object.entries(arcoPalettes)) {
    paletteSteps(spec, mode).forEach((hex, i) => {
      lines.push(`  --${prefix}-${i + 1}: ${hexToRgbTriple(hex)};`);
    });
  }

  lines.push('', '  /* —— spec 语义色（自己写的组件用这些）—— */');
  for (const name of Object.keys(semantic) as SemanticName[]) {
    lines.push(`  ${semanticVar(name)}: ${resolveSemantic(name, mode)};`);
  }

  lines.push('', '  /* —— Arco 语义变量 → spec 语义色 —— */');
  for (const [arcoVar, name] of Object.entries(arcoSemanticVars)) {
    lines.push(`  --${arcoVar}: var(${semanticVar(name)});`);
  }

  return lines.join('\n');
}

// 用 `html body` 提高优先级，保证覆盖 arco.css 里 `body` 上的默认值
/**
 * 字体：与主题无关，输出到 :root。
 * Arco 的字号是编译进 CSS 的 Less 变量（不是 CSS 变量），当前数值与 Arco 默认值一致，所以这里只设字体族。
 */
function typographyCss(): string {
  const v: string[] = [];
  for (const [name, stack] of Object.entries(fontFamilies)) v.push(`  --ds-font-family-${name}: ${stack.join(', ')};`);
  for (const s of fontSizes) v.push(`  --ds-font-size-${s}: ${s}px;`);
  for (const l of lineHeights) v.push(`  --ds-line-height-${l}: ${l}px;`);
  for (const [name, w] of Object.entries(fontWeights)) v.push(`  --ds-font-weight-${name}: ${w};`);
  v.push('');
  const classes: string[] = [];
  for (const name of Object.keys(textRoles) as TextRoleName[]) {
    const r = textRoles[name];
    const vars = textRoleVars(name);
    v.push(`  ${vars.size}: var(--ds-font-size-${r.size});`);
    v.push(`  ${vars.lineHeight}: var(--ds-line-height-${r.lineHeight});`);
    v.push(`  ${vars.weight}: var(--ds-font-weight-${r.weight});`);
    v.push(`  ${vars.family}: var(--ds-font-family-${'family' in r ? r.family : 'sans'});`);
    classes.push(
      `.ds-text-${name} {\n` +
        `  font-family: var(${vars.family});\n` +
        `  font-size: var(${vars.size});\n` +
        `  line-height: var(${vars.lineHeight});\n` +
        `  font-weight: var(${vars.weight});\n` +
        ('tabularNums' in r && r.tabularNums ? '  font-variant-numeric: tabular-nums;\n' : '') +
        '}',
    );
  }
  for (const [name, m] of Object.entries(textModifiers)) {
    const decl =
      'weight' in m
        ? `  font-weight: var(--ds-font-weight-${m.weight});`
        : `  font-family: var(--ds-font-family-${m.family});`;
    classes.push(`/* 修饰：叠加在任意角色上 */\n.ds-text-${name} {\n${decl}\n}`);
  }
  return `:root {\n${v.join('\n')}\n}\n\n/* 全局字体族：Arco 组件继承 body */\nbody {\n  font-family: var(--ds-font-family-sans);\n}\n\n/* 文本角色：一个类 = 字号 + 行高 + 字重成套 */\n${classes.join('\n\n')}\n`;
}

/** 间距：与主题无关，输出到 :root。只有原始尺度（与 Arco 一致），没有语义变量 */
function spacingCss(): string {
  const v = spaceScale.map((n) => `  ${spaceVar(n)}: ${n}px;`);
  return `/* 间距 */\n:root {\n${v.join('\n')}\n}\n`;
}

/** 圆角：与主题无关。原始数值输出到 :root；Arco 的 --border-radius-* 是 CSS 变量，在 body 上覆盖成规范值 */
function radiusCss(): string {
  const v = radiusScale.map((n) => `  ${radiusVar(n)}: ${n}px;`);
  v.push(`  ${radiusVar('full')}: ${RADIUS_FULL}px;`);
  const arco = Object.entries(arcoRadiusMap).map(([k, val]) => `  --${k}: var(${radiusVar(val)});`);
  // 共用 small 但使用建议不同的组件：直接覆盖属性（不能在容器上改变量，否则卡片里的按钮也会变）
  const components = [
    `/* 卡片：建议 8（Arco 默认引用 small） */`,
    `.arco-card-bordered {\n  border-radius: var(${radiusVar(8)});\n}`,
    `.arco-card-bordered .arco-card-cover {\n  border-radius: var(${radiusVar(8)}) var(${radiusVar(8)}) 0 0;\n}`,
    `/* 文字提示：属于浮层，建议 12（Arco 默认引用 small） */`,
    `.arco-tooltip-content {\n  border-radius: var(${radiusVar(12)});\n}`,
  ];
  return `/* 圆角 */\n:root {\n${v.join('\n')}\n}\n\n/* Arco 圆角 → 规范值 */\nhtml body {\n${arco.join('\n')}\n}\n\n${components.join('\n')}\n`;
}

/**
 * 阴影：颜色随主题变化，分亮 / 暗两组输出。
 * Arco 的阴影是编译进 CSS 的固定值，这里扫描 arco.css，把用到 Arco 阴影的规则逐条覆盖成规范变量。
 */
const kitRequire = createRequire(resolve(here, '../../kits/react-arco/package.json'));
/** Arco 编译好的样式（去掉注释），用于扫描需要覆盖的规则 */
const arcoCss = readFileSync(kitRequire.resolve('@arco-design/web-react/dist/css/arco.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

function shadowCss(): string {
  const levels = Object.keys(shadowLevels).map(Number) as ShadowLevel[];
  const vars = (mode: ThemeMode) =>
    levels
      .flatMap((l) => [
        `  ${shadowVar(l)}: ${shadowValue(l, mode)};`,
        `  ${shadowVar(l, 'up')}: ${shadowValue(l, mode, 'up')};`,
      ])
      .concat((['start', 'end'] as const).map((side) => `  ${scrollShadowVar(side)}: ${scrollShadowValue(side, mode)};`))
      .join('\n');

  const norm = (v: string) => v.trim().replace(/\s+/g, ' ');
  const map = new Map<string, string>([
    ...Object.entries(arcoShadowMap).map(([k, v]) => [norm(k), shadowVar(v)] as [string, string]),
    ...Object.entries(arcoScrollShadowMap).map(([k, v]) => [norm(k), scrollShadowVar(v)] as [string, string]),
  ]);
  const rules: string[] = [];
  for (const m of arcoCss.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = norm(m[1]);
    if (selector.startsWith('@')) continue;
    for (const d of m[2].matchAll(/box-shadow\s*:\s*([^;]+);/g)) {
      const name = map.get(norm(d[1]));
      if (name) rules.push(`${selector} {\n  box-shadow: var(${name});\n}`);
    }
  }
  return `/* 阴影 */\nhtml body {\n${vars('light')}\n}\n\nhtml body[arco-theme='dark'] {\n${vars('dark')}\n}\n\n/* Arco 阴影 → 规范阴影（自动扫描 arco.css，共 ${rules.length} 条） */\n${rules.join('\n')}\n`;
}

const css = `/* ⚠️ 自动生成，请勿手改。修改 packages/spec 后运行 pnpm tokens */

html body {
${block('light')}
}

html body[arco-theme='dark'] {
${block('dark')}
}

${typographyCss()}
${spacingCss()}
${radiusCss()}
${shadowCss()}
${componentsCss(arcoCss)}
`;

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, css);
console.log(`✓ 已生成 ${outFile.replace(process.cwd() + '/', '')}`);
