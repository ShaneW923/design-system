import { alphaScales, alphaValue, baseColors, palettes, type AlphaPaletteName, type PaletteName, type ThemeMode } from './color';
import { semantic, type ColorRef, type SemanticName } from './semantic';

/**
 * 把 'grayblue.10'、'grayblue-alpha.3'、'white' 之类的引用解析成具体色值。
 * 透明色板在亮/暗主题下取值不同，所以需要 mode。
 */
export function resolveRef(ref: ColorRef, mode: ThemeMode = 'light'): string {
  if (ref in baseColors) return baseColors[ref as keyof typeof baseColors];
  const m = /^([a-z-]+)\.(\d+)$/.exec(ref);
  if (!m) return ref;
  const [, name, stepStr] = m;
  const step = Number(stepStr);
  if (name in palettes) return palettes[name as PaletteName][step - 1];
  if (name in alphaScales) return alphaValue(name as AlphaPaletteName, step, mode);
  throw new Error(`未知色板：${name}`);
}

export function resolveSemantic(name: SemanticName, mode: ThemeMode): string {
  return resolveRef(semantic[name][mode], mode);
}

/** 'fill.primary-hover' → '--ds-color-fill-primary-hover' */
export function semanticVar(name: string): string {
  return `--ds-color-${name.replace(/\./g, '-')}`;
}

/** 展示用：'grayblue.10' → 'grayblue/10' */
export function displayRef(ref: ColorRef): string {
  return ref.replace(/\.(\d+)$/, (_, s: string) => `/${s.padStart(2, '0')}`);
}
