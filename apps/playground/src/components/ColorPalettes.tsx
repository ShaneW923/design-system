import { Message, useThemeMode } from '@ds/react-arco';
import {
  alphaScales,
  alphaSteps,
  baseColors,
  paletteNotes,
  palettes,
  roles,
  type AlphaPaletteName,
  type PaletteName,
} from '@ds/spec';
import { copy, flatten, readableOn } from '../utils/color';

function rolesOf(name: PaletteName): string[] {
  return Object.entries(roles).filter(([, p]) => p === name).map(([r]) => r);
}

const pad = (n: number) => String(n).padStart(2, '0');

/** 'rgba(0, 115, 255, 0.043)' → '#0073FF'（透明色的基色，不含透明度） */
const rgbHex = (rgba: string) =>
  '#' + rgba.match(/[\d.]+/g)!.slice(0, 3).map((n) => Number(n).toString(16).padStart(2, '0')).join('').toUpperCase();

/** 展示透明色叠在不同背景上的效果 */
const surfaces = [
  { label: '白底', bg: '#FFFFFF', mode: 'light' as const },
  { label: '灰底', bg: palettes.grayblue[2], mode: 'light' as const },
  { label: '暗底', bg: palettes.grayblue[9], mode: 'dark' as const },
];

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="pg-ramp-row">
      <span className="pg-ramp-label">{label}</span>
      <div className="pg-palette-row">{children}</div>
    </div>
  );
}

function SolidRow({ name }: { name: PaletteName }) {
  return (
    <Row label="实色">
      {palettes[name].map((hex, i) => {
        const token = `${name}/${pad(i + 1)}`;
        return (
          <button
            key={token}
            className={`pg-swatch${i === 5 ? ' is-base' : ''}`}
            style={{ background: hex, color: readableOn(hex) }}
            title={`点击复制 ${hex}`}
            onClick={() => copy(hex).then(() => Message.success(`已复制 ${token} ${hex}`))}
          >
            <span style={{ fontWeight: 600 }}>{pad(i + 1)}</span>
            <span className="pg-mono">{hex}</span>
          </button>
        );
      })}
    </Row>
  );
}

function AlphaRow({ name, label, bg, mode }: { name: AlphaPaletteName; label: string; bg: string; mode: 'light' | 'dark' }) {
  const values = alphaScales[name][mode];
  return (
    <Row label={label}>
      {Array.from({ length: 10 }, (_, i) => {
        const v = values[i];
        if (!v) return <div key={i} className="pg-swatch-empty" style={{ background: bg }} />;
        const alpha = Number(/,\s*([\d.]+)\)$/.exec(v)?.[1] ?? 0);
        return (
          <button
            key={i}
            className="pg-swatch pg-swatch-alpha"
            style={{ background: bg }}
            title={`点击复制 ${v}`}
            onClick={() => copy(v).then(() => Message.success(`已复制 ${name}/${pad(i + 1)} ${v}`))}
          >
            <span className="pg-swatch-fill" style={{ background: v }} />
            <span style={{ fontWeight: 600, color: readableOn(flatten(v, bg)), position: 'relative' }}>
              {pad(i + 1)} · {Math.round(alpha * 100)}%
            </span>
            <span className="pg-mono" style={{ color: readableOn(flatten(v, bg)), position: 'relative', fontSize: 11 }}>
              {rgbHex(v)}
            </span>
          </button>
        );
      })}
    </Row>
  );
}

export function ColorPalettes() {
  const mode = useThemeMode();
  // 只展示当前主题下的透明色：亮色看白底 + 灰底，暗色看暗底
  const visibleSurfaces = surfaces.filter((s) => s.mode === mode);
  return (
    <div>
      <h2 className="pg-h2">基色</h2>
      <div className="pg-base-row">
        {Object.entries(baseColors).map(([name, hex]) => (
          <div key={name} className="pg-base" style={{ background: hex, color: readableOn(hex) }}>
            <span>{name}</span>
            <span className="pg-mono">{hex}</span>
          </div>
        ))}
      </div>

      <h2 className="pg-h2">实色与对应透明色</h2>
      <p className="pg-muted" style={{ margin: '-4px 0 16px', maxWidth: 760, lineHeight: 1.6 }}>
        {mode === 'light'
          ? '当前为亮色主题：「白底」一行与实色完全一致，这是对应关系的定义；「灰底」是同一个透明色叠在灰色区域上的效果。切换到暗色主题可查看暗色下的取值。'
          : '当前为暗色主题：「暗底」是透明色在暗色主题下的取值（彩色以 06 为基色，中性色以白色为基色）。切换到亮色主题可查看与实色的对应关系。'}
        文字、图标、承载白字的实底用实色；浅底、悬停、选中、边框、标签用透明色。
      </p>
      {(Object.keys(palettes) as PaletteName[]).map((name) => {
        const r = rolesOf(name);
        const hasAlpha = name in alphaSteps;
        return (
          <div className="pg-palette" key={name}>
            <div className="pg-palette-head">
              <b>{name}</b>
              <span className="pg-muted">{paletteNotes[name]}</span>
              {r.length > 0 && <span className="pg-muted pg-mono">· {r.join(' / ')}</span>}
              {hasAlpha && <span className="pg-muted pg-mono">· {name}-alpha</span>}
            </div>
            <SolidRow name={name} />
            {hasAlpha &&
              visibleSurfaces.map((s) => (
                <AlphaRow key={s.label} name={`${name}-alpha` as AlphaPaletteName} label={s.label} bg={s.bg} mode={s.mode} />
              ))}
          </div>
        );
      })}

      <h2 className="pg-h2">工具透明色</h2>
      <p className="pg-muted" style={{ margin: '-4px 0 16px' }}>不对应实色，用于遮罩、阴影、图片上的叠加。</p>
      {(['ink-alpha', 'white-alpha'] as const).map((name) => (
        <div className="pg-palette" key={name}>
          <div className="pg-palette-head">
            <b>{name}</b>
            <span className="pg-muted pg-mono">基色 {name === 'ink-alpha' ? `亮 ${rgbHex(alphaScales[name].light[0])} / 暗 ${rgbHex(alphaScales[name].dark[0])}` : rgbHex(alphaScales[name].light[0])} · 透明度 4%～92%</span>
          </div>
          {name === 'white-alpha' ? (
            <AlphaRow name={name} label="深底" bg={palettes.grayblue[9]} mode="light" />
          ) : mode === 'light' ? (
            <AlphaRow name={name} label="白底" bg="#FFFFFF" mode="light" />
          ) : (
            <AlphaRow name={name} label="暗底" bg={palettes.grayblue[9]} mode="dark" />
          )}
        </div>
      ))}
    </div>
  );
}
