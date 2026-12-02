import { Message } from '@ds/react-arco';
import {
  arcoRadiusMap,
  commonRadiusValues,
  radiusPx,
  radiusScale,
  radiusSystems,
  radiusUsage,
  radiusVar,
  type RadiusValue,
} from '@ds/spec';
import { copy } from '../utils/color';

function VarButton({ name }: { name: string }) {
  return (
    <button className="pg-copy pg-mono" title="点击复制" onClick={() => copy(`var(${name})`).then(() => Message.success(`已复制 var(${name})`))}>
      {name}
    </button>
  );
}

/** 用这个圆角画一个示意块 */
function Sample({ value, wide }: { value: RadiusValue; wide?: boolean }) {
  return <div className="pg-radius-sample" style={{ borderRadius: `var(${radiusVar(value)})`, width: wide ? 120 : 64 }} />;
}

const label = (v: RadiusValue) => (v === 'full' ? 'full（999px）' : `${v}px`);

export function RadiusUsage() {
  return (
    <div>
      {radiusUsage.map((g) => (
        <div key={g.category}>
          <h2 className="pg-h2">{g.category}</h2>
          <p className="pg-muted" style={{ margin: '-4px 0 10px' }}>{g.note}</p>
          <table className="pg-table">
            <thead>
              <tr>
                <th style={{ width: 150 }}>示意</th>
                <th>场景</th>
                <th style={{ width: 110 }}>数值</th>
                <th style={{ width: 180 }}>CSS 变量</th>
              </tr>
            </thead>
            <tbody>
              {g.items.map((it) => (
                <tr key={it.scene}>
                  <td>
                    <Sample value={it.value} wide />
                  </td>
                  <td>{it.scene}</td>
                  <td className="pg-mono" style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{label(it.value)}</td>
                  <td>
                    <VarButton name={radiusVar(it.value)} />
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

export function RadiusScale() {
  const common = new Set<RadiusValue>(commonRadiusValues);
  const arcoFor = (v: RadiusValue) =>
    Object.entries(arcoRadiusMap)
      .filter(([, val]) => val === v)
      .map(([k]) => `Arco ${k.replace('border-radius-', '')}`);
  const values: RadiusValue[] = [...radiusScale, 'full'];
  return (
    <div>
      {values.map((v) => (
        <div className="pg-scale-row3" key={v} style={{ gridTemplateColumns: '200px 280px minmax(0, 1fr)' }}>
          <VarButton name={radiusVar(v)} />
          <span className="pg-type-spec">
            {label(v)}
            {arcoFor(v).map((a) => (
              <span key={a} className="pg-muted"> · {a}</span>
            ))}
            {common.has(v) ? <span className="pg-badge ok" style={{ marginLeft: 6 }}>常用</span> : ''}
          </span>
          <Sample value={v} wide />
        </div>
      ))}
    </div>
  );
}

export function RadiusSystemCompare() {
  const ours = { name: '当前规范', source: 'packages/spec', values: [...radiusScale, 'full'] as (number | string)[], control: `按钮、输入框 ${arcoRadiusMap['border-radius-small']}` };
  const rows = [ours, ...radiusSystems];
  return (
    <table className="pg-table">
      <thead>
        <tr>
          <th>方案</th>
          <th>圆角</th>
          <th>控件默认</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.name}>
            <td style={{ minWidth: 160 }}>
              <div style={{ fontWeight: r.name === '当前规范' ? 600 : 500 }}>{r.name}</div>
              <div className="pg-muted" style={{ fontSize: 12 }}>{r.source}</div>
            </td>
            <td className="pg-mono">{r.values.join(' / ')}</td>
            <td className="pg-mono" style={{ whiteSpace: 'nowrap' }}>{r.control}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export { radiusPx };
