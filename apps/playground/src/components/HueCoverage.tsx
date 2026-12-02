import { palettes, type PaletteName } from '@ds/spec';
import { hueSystems as snapshot, type HueSwatch } from '../research/hues';
import { oklchHC, oklchL, readableOn } from '../utils/color';

/** 当前色板直接从 spec 读取（取 06 档，跳过中性色），改了色板会自动同步 */
const ours: HueSwatch[] = (Object.keys(palettes) as PaletteName[])
  .filter((n) => n !== 'grayblue' && n !== 'gray')
  .map((n) => {
    const hex = palettes[n][5];
    const { H, C } = oklchHC(hex);
    return { name: n, hex, H, L: oklchL(hex), C };
  })
  .sort((a, b) => a.H - b.H);

const hueSystems: Record<string, HueSwatch[]> = { ...snapshot, 当前色板: ours };

/** 色相轴：0°–360°，每个色板按色相角落点，看哪里有空缺 */
export function HueCoverage() {
  const W = 720;
  const x = (h: number) => (h / 360) * W;
  const ours = hueSystems['当前色板'];
  // 找出我们色相之间超过 90° 的空缺
  const sorted = [...ours].sort((a, b) => a.H - b.H);
  const gaps = sorted
    .map((s, i) => {
      const next = sorted[(i + 1) % sorted.length];
      const span = (next.H - s.H + 360) % 360;
      return { from: s.H, span };
    })
    .filter((g) => g.span > 90);

  return (
    <div style={{ maxWidth: W + 140 }}>
      {/* 色相参考条 */}
      <div style={{ display: 'grid', gridTemplateColumns: `120px ${W}px`, alignItems: 'center', marginBottom: 6 }}>
        <span className="pg-ramp-label">色相 0°–360°</span>
        <div
          style={{
            height: 10,
            borderRadius: 5,
            background: `linear-gradient(to right, ${Array.from({ length: 13 }, (_, i) => `oklch(0.68 0.16 ${i * 30})`).join(',')})`,
          }}
        />
      </div>
      {Object.entries(hueSystems).map(([name, list]) => (
        <div key={name} style={{ display: 'grid', gridTemplateColumns: `120px ${W}px`, alignItems: 'center', height: 56 }}>
          <span className="pg-ramp-label" style={{ fontWeight: name === '当前色板' ? 600 : 400 }}>
            {name}（{list.length}）
          </span>
          <div style={{ position: 'relative', height: 48, borderBottom: '1px solid var(--ds-color-border-weak)' }}>
            {name === '当前色板' &&
              gaps.map((g) => {
                const left = x(g.from);
                const width = x(g.span);
                const segs = left + width > W ? [[left, W - left], [0, left + width - W]] : [[left, width]];
                return segs.map(([l, w], i) => (
                  <div
                    key={`${g.from}-${i}`}
                    style={{ position: 'absolute', left: l, width: w, top: 0, bottom: 0, background: 'var(--ds-color-fill-warning-weak)' }}
                    title={`空缺 ${g.span}°`}
                  />
                ));
              })}
            {list.map((s, i) => (
              <div
                key={s.name}
                title={`${s.name} ${s.hex} · H${s.H}° L${s.L}`}
                style={{
                  position: 'absolute',
                  left: x(s.H) - 14,
                  top: i % 2 ? 22 : 2,
                  width: 28,
                  height: 22,
                  borderRadius: 4,
                  background: s.hex,
                  color: readableOn(s.hex),
                  fontSize: 9,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                }}
              >
                {s.name.slice(0, 5)}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
