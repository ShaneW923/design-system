import { colorSystems, type ColorSystem } from '../research/colorSystems';
import { contrast, oklchL, readableOn } from '../utils/color';

const DARK_TEXT = '#1C2024';
const kinds = ['primary', 'success', 'warning', 'danger'] as const;
const kindLabel = { primary: '主要', success: '成功', warning: '警告', danger: '危险' };
const alertKinds = ['info', 'success', 'warning', 'danger'] as const;
const alertText = { info: '这是一条提示信息', success: '操作成功', warning: '请注意', danger: '出错了' };
const glyph = { info: 'i', success: '✓', warning: '!', danger: '×' };

function Solid({ sys, kind }: { sys: ColorSystem; kind: (typeof kinds)[number] }) {
  const bg = sys.solid[kind];
  const fg = sys.darkText.includes(kind) ? DARK_TEXT : '#FFFFFF';
  const ratio = contrast(fg, bg);
  return (
    <div className="pg-cs-solid">
      <div className="pg-cs-btn" style={{ background: bg, color: fg }}>{kindLabel[kind]}</div>
      <div className="pg-mono pg-cs-meta">
        {bg}
        <br />L{oklchL(bg)} · {fg === DARK_TEXT ? '深字' : '白字'}{' '}
        <span className={`pg-badge ${ratio >= 4.5 ? 'ok' : ratio >= 3 ? 'warn' : 'bad'}`}>{ratio.toFixed(1)}</span>
      </div>
    </div>
  );
}

function Alert({ sys, kind }: { sys: ColorSystem; kind: (typeof alertKinds)[number] }) {
  const icon = sys.icon[kind];
  return (
    <div className="pg-cs-alert" style={{ background: sys.alertBg[kind] }}>
      <span className="pg-cs-icon" style={{ background: icon, color: readableOn(icon) }}>{glyph[kind]}</span>
      <span style={{ color: '#1D2129' }}>{alertText[kind]}</span>
      <span className="pg-mono pg-cs-alert-meta">L{oklchL(icon)}</span>
    </div>
  );
}

export function ColorSystemCards() {
  return (
    <div className="pg-cs-grid">
      {colorSystems.map((sys) => (
        <section key={sys.id} className={`pg-cs-card${sys.id === 'ours' ? ' is-ours' : ''}`}>
          <header>
            <b>{sys.name}</b>
            <span className="pg-muted">{sys.note}</span>
            <span className="pg-mono pg-muted pg-cs-src">{sys.source}</span>
          </header>
          <div className="pg-cs-solids">
            {kinds.map((k) => <Solid key={k} sys={sys} kind={k} />)}
          </div>
          <div className="pg-cs-alerts">
            {alertKinds.map((k) => <Alert key={k} sys={sys} kind={k} />)}
          </div>
        </section>
      ))}
    </div>
  );
}

/** 成功 / 警告色阶并排，标出每档明度，看同一明度在各家是什么颜色 */
export function ColorSystemRamps({ kind }: { kind: 'success' | 'warning' }) {
  return (
    <div>
      {colorSystems
        .filter((s) => s.scales)
        .map((sys) => (
          <div key={sys.id} className="pg-ramp-row" style={{ gridTemplateColumns: '150px minmax(0,1fr)' }}>
            <span className="pg-ramp-label" style={{ fontWeight: sys.id === 'ours' ? 600 : 400 }}>{sys.name}</span>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${sys.scales![kind].length}, minmax(0,1fr))` }}>
              {sys.scales![kind].map((hex) => {
                const isUsed = hex.toUpperCase() === sys.solid[kind].toUpperCase() || hex.toUpperCase() === sys.icon[kind].toUpperCase();
                return (
                  <div
                    key={hex}
                    title={hex}
                    style={{
                      background: hex,
                      color: readableOn(hex),
                      height: 40,
                      fontSize: 11,
                      padding: '4px 6px',
                      boxSizing: 'border-box',
                      outline: isUsed ? '2px solid currentColor' : 'none',
                      outlineOffset: -4,
                    }}
                  >
                    L{oklchL(hex)}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
    </div>
  );
}
