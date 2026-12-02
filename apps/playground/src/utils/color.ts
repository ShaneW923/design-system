/** 解析 #RRGGBB 或 rgba(r, g, b, a) */
function parse(c: string): [number, number, number, number] {
  if (c.startsWith('#')) {
    const n = parseInt(c.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1];
  }
  const m = c.match(/[\d.]+/g)!.map(Number);
  return [m[0], m[1], m[2], m[3] ?? 1];
}

/** 把带透明度的前景色叠到背景上，得到实际看到的颜色 */
function composite(fg: string, bg: string): [number, number, number] {
  const [r, g, b, a] = parse(fg);
  const [br, bgG, bb] = parse(bg);
  return [r * a + br * (1 - a), g * a + bgG * (1 - a), b * a + bb * (1 - a)];
}

function luminance([r, g, b]: [number, number, number]): number {
  const f = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

/** WCAG 对比度 */
export function contrast(fg: string, bg: string): number {
  const l1 = luminance(composite(fg, bg));
  const l2 = luminance(composite(bg, bg));
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

/** 色块上该用深字还是浅字 */
export function readableOn(bg: string): string {
  return luminance(composite(bg, '#FFFFFF')) > 0.4 ? 'rgba(0,0,0,0.85)' : 'rgba(255,255,255,0.95)';
}

export async function copy(text: string): Promise<void> {
  await navigator.clipboard?.writeText(text).catch(() => undefined);
}

/** OKLCH 明度（0–100） */
export function oklchL(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const lin = (v: number) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const [r, g, b] = [lin((n >> 16) & 255), lin((n >> 8) & 255), lin(n & 255)];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return Math.round((0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s) * 100);
}

/** 把可能带透明度的颜色叠到不透明底色上，返回 #RRGGBB */
export function flatten(color: string, base: string): string {
  if (color.startsWith('#')) return color;
  const m = color.match(/[\d.]+/g)!.map(Number);
  const [r, g, b, a = 1] = m;
  const n = parseInt(base.slice(1), 16);
  const bb = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return '#' + [r, g, b].map((c, i) => Math.round(c * a + bb[i] * (1 - a)).toString(16).padStart(2, '0')).join('').toUpperCase();
}

/** OKLCH 色相角（0–360）与彩度 */
export function oklchHC(hex: string): { H: number; C: number } {
  const n = parseInt(hex.slice(1), 16);
  const lin = (v: number) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const [r, g, b] = [lin((n >> 16) & 255), lin((n >> 8) & 255), lin(n & 255)];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { H: Math.round(((Math.atan2(B, A) * 180) / Math.PI + 360) % 360), C: Math.hypot(A, B) };
}
