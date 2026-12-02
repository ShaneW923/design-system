import { Message, useThemeMode } from '@ds/react-arco';
import { scrollShadowValue, scrollShadowVar, shadowLevels, shadowSystems, shadowUsage, shadowValue, shadowVar, type ShadowLevel } from '@ds/spec';
import { copy } from '../utils/color';

function VarButton({ name }: { name: string }) {
  return (
    <button className="pg-copy pg-mono" title="点击复制" onClick={() => copy(`var(${name})`).then(() => Message.success(`已复制 var(${name})`))}>
      {name}
    </button>
  );
}

/** 浮在浅灰底上的白色块，带对应阴影 */
function Sample({ shadow }: { shadow: string | null }) {
  return (
    <div className="pg-shadow-stage">
      <div className="pg-shadow-card" style={{ boxShadow: shadow ?? 'none', border: shadow ? 'none' : undefined }} />
    </div>
  );
}

export function ShadowUsage() {
  return (
    <div>
      {shadowUsage.map((g) => (
        <div key={g.category}>
          <h2 className="pg-h2">{g.category}</h2>
          <p className="pg-muted" style={{ margin: '-4px 0 10px' }}>{g.note}</p>
          <table className="pg-table">
            <thead>
              <tr>
                <th style={{ width: 170 }}>示意</th>
                <th>场景</th>
                <th style={{ width: 90 }}>档位</th>
                <th style={{ width: 180 }}>CSS 变量</th>
              </tr>
            </thead>
            <tbody>
              {g.items.map((it) => {
                const name = it.level ? shadowVar(it.level, it.direction) : null;
                return (
                  <tr key={it.scene}>
                    <td>
                      <Sample shadow={name ? `var(${name})` : null} />
                    </td>
                    <td>{it.scene}</td>
                    <td className="pg-mono" style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                      {it.level ? `${it.level} 档${it.direction === 'up' ? ' · 向上' : ''}` : '无'}
                    </td>
                    <td>{name ? <VarButton name={name} /> : <span className="pg-muted">用边框</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export function ShadowScale() {
  const mode = useThemeMode();
  const levels = Object.keys(shadowLevels).map(Number) as ShadowLevel[];
  return (
    <div>
      {(['down', 'up'] as const).map((dir) => (
        <div key={dir}>
          <h2 className="pg-h2">{dir === 'down' ? '向下（默认）' : '向上（吸底元素）'}</h2>
          {levels.map((l) => (
            <div className="pg-scale-row3" key={l} style={{ gridTemplateColumns: '200px 320px minmax(0, 1fr)' }}>
              <VarButton name={shadowVar(l, dir)} />
              <span className="pg-type-spec">{shadowValue(l, mode, dir)}</span>
              <Sample shadow={`var(${shadowVar(l, dir)})`} />
            </div>
          ))}
        </div>
      ))}
      <h2 className="pg-h2">滚动提示（表格固定列边缘）</h2>
      <p className="pg-muted" style={{ marginTop: -4 }}>内阴影，提示旁边还有被滚动遮住的内容。Arco 表格会自动使用，一般不需要手动引用。</p>
      {(['start', 'end'] as const).map((side) => (
        <div className="pg-scale-row3" key={side} style={{ gridTemplateColumns: '200px 320px minmax(0, 1fr)' }}>
          <VarButton name={scrollShadowVar(side)} />
          <span className="pg-type-spec">{scrollShadowValue(side, mode)}</span>
          <div className="pg-shadow-stage">
            <div className="pg-shadow-card" style={{ boxShadow: `var(${scrollShadowVar(side)})`, width: 110, border: 'none' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ShadowSystemCompare() {
  return (
    <table className="pg-table">
      <thead>
        <tr>
          <th>方案</th>
          <th>档位</th>
          <th>颜色</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style={{ fontWeight: 600 }}>当前规范</td>
          <td className="pg-muted">3 档 × 向下 / 向上，数值同 Arco</td>
          <td className="pg-muted">墨色：亮 10%、暗 36%</td>
        </tr>
        {shadowSystems.map((s) => (
          <tr key={s.name}>
            <td style={{ minWidth: 160 }}>
              <div style={{ fontWeight: 500 }}>{s.name}</div>
              <div className="pg-muted" style={{ fontSize: 12 }}>{s.source}</div>
            </td>
            <td className="pg-muted">{s.levels}</td>
            <td className="pg-muted">{s.color}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
