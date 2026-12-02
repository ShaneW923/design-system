import { Message } from '@ds/react-arco';
import { arcoSpacingName, commonSpaceValues, spaceScale, spaceSystems, spaceUsage, spaceVar } from '@ds/spec';
import { copy } from '../utils/color';

function VarButton({ name }: { name: string }) {
  return (
    <button className="pg-copy pg-mono" title="点击复制" onClick={() => copy(`var(${name})`).then(() => Message.success(`已复制 var(${name})`))}>
      {name}
    </button>
  );
}

/** 场景使用建议：场景 · 数值 · 变量 · 标尺 */
export function SpaceUsage() {
  return (
    <div>
      {spaceUsage.map((g) => (
        <div key={g.category}>
          <h2 className="pg-h2">{g.category}</h2>
          <p className="pg-muted" style={{ margin: '-4px 0 10px' }}>{g.note}</p>
          <table className="pg-table">
            <thead>
              <tr>
                <th>场景</th>
                <th style={{ width: 80 }}>数值</th>
                <th style={{ width: 180 }}>CSS 变量</th>
                <th style={{ width: 160 }}>长度</th>
              </tr>
            </thead>
            <tbody>
              {g.items.map((it) => (
                <tr key={it.scene}>
                  <td>{it.scene}</td>
                  <td className="pg-mono" style={{ fontWeight: 600 }}>{it.value}px</td>
                  <td>
                    <VarButton name={spaceVar(it.value)} />
                  </td>
                  <td>
                    <div className="pg-sp-ruler">
                      <span style={{ width: `var(${spaceVar(it.value)})` }} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export function SpaceScale() {
  const common = new Set<number>(commonSpaceValues);
  return (
    <div>
      {spaceScale.map((v) => (
        <div className="pg-scale-row3" key={v} style={{ gridTemplateColumns: '200px 280px minmax(0, 1fr)' }}>
          <VarButton name={spaceVar(v)} />
          <span className="pg-type-spec">
            {v}px <span className="pg-muted">· Arco {arcoSpacingName(v)}</span>
            {common.has(v) ? <span className="pg-badge ok" style={{ marginLeft: 6 }}>常用</span> : ''}
          </span>
          <div className="pg-sp-ruler">
            <span style={{ width: `var(${spaceVar(v)})` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SpaceSystemCompare() {
  const rows = [{ name: '当前规范', source: 'packages/spec（与 Arco 一致）', values: [...spaceScale] as number[], naming: '数值：--ds-space-16' }, ...spaceSystems];
  const all = [...new Set(rows.flatMap((r) => r.values))].sort((a, b) => a - b);
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="pg-table">
        <thead>
          <tr>
            <th>方案</th>
            <th>间距（px）</th>
            <th>命名方式</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td style={{ minWidth: 160 }}>
                <div style={{ fontWeight: r.name === '当前规范' ? 600 : 500 }}>{r.name}</div>
                <div className="pg-muted" style={{ fontSize: 12 }}>{r.source}</div>
              </td>
              <td>
                <div style={{ display: 'flex', gap: 3 }}>
                  {all.map((v) => (
                    <span key={v} className={`pg-size-chip ${r.values.includes(v) ? 'on' : 'off'}`} style={{ minWidth: 28 }}>
                      {v}
                    </span>
                  ))}
                </div>
              </td>
              <td className="pg-muted" style={{ minWidth: 200 }}>{r.naming}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
