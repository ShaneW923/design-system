import { Message } from '@ds/react-arco';
import {
  fontFamilies,
  fontSizes,
  fontWeights,
  lineHeights,
  textModifiers,
  textRoleGroups,
  textRoles,
  typeSystems,
  type TextRoleName,
} from '@ds/spec';
import { copy } from '../utils/color';

const sampleFor = (name: TextRoleName) =>
  name.startsWith('display') ? '1,284,630' : name.startsWith('code') ? 'order_id: 20261126-0042' : '设计规范 Design System 2026';

/** 文本角色：按分组展示示例 + 成套的数值 + 可复制的类名 */
export function TextRoleTable() {
  const names = Object.keys(textRoles) as TextRoleName[];
  return (
    <div>
      {textRoleGroups.map((g) => (
        <div key={g.key}>
          <h2 className="pg-h2">
            {g.title} <span className="pg-muted pg-mono">{g.key}</span>
          </h2>
          <p className="pg-muted" style={{ margin: '-4px 0 10px' }}>{g.note}</p>
          <div style={{ overflowX: 'auto' }}>
            <table className="pg-table">
              <thead>
                <tr>
                  <th>示例</th>
                  <th>角色</th>
                  <th>字号 / 行高 / 字重</th>
                  <th>类名</th>
                  <th>用途</th>
                </tr>
              </thead>
              <tbody>
                {names
                  .filter((n) => n === g.key || n.startsWith(g.key + '-'))
                  .map((name) => {
                    const r = textRoles[name];
                    const cls = `ds-text-${name}`;
                    return (
                      <tr key={name}>
                        <td style={{ maxWidth: 440 }}>
                          <div className={`${cls} pg-type-sample`}>{sampleFor(name)}</div>
                        </td>
                        <td style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{name}</td>
                        <td className="pg-type-spec">
                          {r.size} / {r.lineHeight} / {fontWeights[r.weight]}
                          {'family' in r && r.family ? ` · ${r.family}` : ''}
                          {'tabularNums' in r && r.tabularNums ? ' · 数字等宽' : ''}
                        </td>
                        <td>
                          <button className="pg-copy pg-mono" onClick={() => copy(cls).then(() => Message.success(`已复制 ${cls}`))}>
                            .{cls}
                          </button>
                        </td>
                        <td className="pg-muted" style={{ minWidth: 200 }}>{r.description}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      <h2 className="pg-h2">修饰</h2>
      <p className="pg-muted" style={{ margin: '-4px 0 10px' }}>
        叠加在任意角色上，例如 <span className="pg-mono">ds-text-body-medium ds-text-strong</span>；行内代码在所在文本里给一小段加 <span className="pg-mono">ds-text-mono</span>。
      </p>
      <table className="pg-table">
        <tbody>
          {Object.entries(textModifiers).map(([name, m]) => (
            <tr key={name}>
              <td style={{ maxWidth: 440 }}>
                {'family' in m ? (
                  <div className="ds-text-body-medium pg-type-sample">
                    订单号 <span className={`ds-text-${name}`}>20261126-0042</span> 已提交
                  </div>
                ) : (
                  <div className={`ds-text-body-medium ds-text-${name} pg-type-sample`}>设计规范 Design System 2026</div>
                )}
              </td>
              <td style={{ fontWeight: 500 }}>{name}</td>
              <td className="pg-type-spec">{'weight' in m ? `字重 ${fontWeights[m.weight]}` : `字体族 ${m.family}`}</td>
              <td className="pg-mono">.ds-text-{name}</td>
              <td className="pg-muted">{m.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** 一行原始值：变量名（点击复制）· 数值 · 示例 */
function ScaleRow({ cssVar, value, unused, children }: { cssVar: string; value: string; unused?: boolean; children: React.ReactNode }) {
  return (
    <div className="pg-scale-row3">
      <button className="pg-copy pg-mono" title="点击复制" onClick={() => copy(`var(${cssVar})`).then(() => Message.success(`已复制 var(${cssVar})`))}>
        {cssVar}
      </button>
      <span className="pg-type-spec">
        {value}
        {unused ? ' · 未用' : ''}
      </span>
      <div style={{ minWidth: 0, color: unused ? 'var(--ds-color-text-weak)' : undefined }}>{children}</div>
    </div>
  );
}

/** 原始尺度：字体族、字号、行高、字重 */
export function TypeScale() {
  const roles = Object.values(textRoles);
  const usedSizes = new Set(roles.map((r) => r.size as number));
  const usedLh = new Set(roles.map((r) => r.lineHeight as number));
  const usedWeights = new Set<string>([...roles.map((r) => r.weight as string), ...Object.values(textModifiers).flatMap((m) => ('weight' in m ? [m.weight] : []))]);
  return (
    <div>
      <h2 className="pg-h2">字体族</h2>
      {Object.entries(fontFamilies).map(([name, stack]) => (
        <ScaleRow key={name} cssVar={`--ds-font-family-${name}`} value={name}>
          <div style={{ fontFamily: `var(--ds-font-family-${name})`, fontSize: 20 }}>设计规范 Typography 0123456789</div>
          <div className="pg-muted pg-mono" style={{ fontSize: 12, marginTop: 4 }}>{stack.join(', ')}</div>
        </ScaleRow>
      ))}

      <h2 className="pg-h2">字号</h2>
      {fontSizes.map((size) => (
        <ScaleRow key={size} cssVar={`--ds-font-size-${size}`} value={`${size}px`} unused={!usedSizes.has(size)}>
          <span style={{ fontSize: `var(--ds-font-size-${size})`, lineHeight: 1.3 }}>设计规范</span>
        </ScaleRow>
      ))}

      <h2 className="pg-h2">行高</h2>
      <p className="pg-muted" style={{ marginTop: -4 }}>虚线之间是一行文字占用的高度。</p>
      {lineHeights.map((l) => (
        <ScaleRow key={l} cssVar={`--ds-line-height-${l}`} value={`${l}px`} unused={!usedLh.has(l)}>
          <div className="pg-lh-box" style={{ height: `var(--ds-line-height-${l})`, width: 320 }}>设计规范</div>
        </ScaleRow>
      ))}

      <h2 className="pg-h2">字重</h2>
      {Object.entries(fontWeights).map(([name, w]) => (
        <ScaleRow key={name} cssVar={`--ds-font-weight-${name}`} value={String(w)} unused={!usedWeights.has(name)}>
          <span style={{ fontSize: 18, fontWeight: `var(--ds-font-weight-${name})` as unknown as number }}>设计规范</span>
        </ScaleRow>
      ))}
    </div>
  );
}

/** 主流方案字号对照：所有方案字号的并集作列，有就高亮 */
export function TypeSystemCompare() {
  const ours = { name: '当前规范', source: 'packages/spec', sizes: [...fontSizes] as number[], bodyLineHeight: textRoles['body-medium'].lineHeight as number, headingWeight: fontWeights[textRoles['title-large'].weight] as number, family: fontFamilies.sans.join(', ') };
  const rows = [ours, ...typeSystems];
  const all = [...new Set(rows.flatMap((r) => r.sizes))].sort((a, b) => a - b);
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="pg-table">
        <thead>
          <tr>
            <th>方案</th>
            <th>字号（px）</th>
            <th style={{ whiteSpace: 'nowrap' }}>正文行高</th>
            <th style={{ whiteSpace: 'nowrap' }}>标题字重</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td style={{ minWidth: 150 }}>
                <div style={{ fontWeight: r.name === '当前规范' ? 600 : 500 }}>{r.name}</div>
                <div className="pg-muted" style={{ fontSize: 12 }}>{r.source}</div>
              </td>
              <td>
                <div style={{ display: 'flex', gap: 4 }}>
                  {all.map((s) => (
                    <span key={s} className={`pg-size-chip ${r.sizes.includes(s) ? 'on' : 'off'}`}>{s}</span>
                  ))}
                </div>
              </td>
              <td className="pg-mono" style={{ whiteSpace: 'nowrap' }}>{r.bodyLineHeight ? `14 / ${r.bodyLineHeight}` : '未查到'}</td>
              <td className="pg-mono" style={{ whiteSpace: 'nowrap' }}>{r.headingWeight}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
