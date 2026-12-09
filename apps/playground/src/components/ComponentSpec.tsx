/**
 * 组件规格页的通用渲染：尺寸表、状态颜色表、使用规则、优化说明、实测对照。
 */
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import {
  controlSizeOrder,
  controlSizes,
  semanticVar,
  sizeSystems,
  textRoles,
  type ColorValue,
  type ComponentSpec,
  type StateStyle,
  type TextRoleName,
} from '@ds/spec';
import { useThemeMode } from '@ds/react-arco';

export const cssColor = (v: ColorValue): string =>
  v === 'transparent' ? 'transparent' : typeof v === 'object' ? `var(--${v.arco})` : `var(${semanticVar(v)})`;
const colorLabel = (v: ColorValue): string => (typeof v === 'object' ? v.label : v);

function formatValue(key: string, v: number | string): ReactNode {
  if (key === 'textRole' && typeof v === 'string' && v in textRoles) {
    const r = textRoles[v as TextRoleName];
    return (
      <>
        <span className="pg-mono">{v}</span>
        <div className="pg-muted" style={{ fontSize: 12 }}>
          {r.size} / {r.lineHeight}
        </div>
      </>
    );
  }
  if (v === 'full') return <span className="pg-mono">full</span>;
  return <span className="pg-mono">{typeof v === 'number' ? `${v}px` : v}</span>;
}

/** hideKeys：展示页不显示档位 / 类型的英文键名（那是组件参数）。 */
export function SizeTable({ spec, hideKeys }: { spec: ComponentSpec; hideKeys?: boolean }) {
  return (
    <table className="pg-table">
      <thead>
        <tr>
          <th>档位</th>
          {spec.sizeColumns.map((c) => (
            <th key={c.key}>
              {c.label}
              {c.note && <div style={{ fontWeight: 400 }}>{c.note}</div>}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {spec.sizes.map((row) => (
          <tr key={row.size}>
            <td style={{ whiteSpace: 'nowrap' }}>
              <b style={{ fontWeight: 600 }}>{row.label}</b>{!hideKeys && <> <span className="pg-mono pg-muted">{row.size}</span></>}
            </td>
            {spec.sizeColumns.map((c) => (
              <td key={c.key}>{row.values[c.key] === undefined ? '—' : formatValue(c.key, row.values[c.key])}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** 一格状态：上面画示意块，下面列出用到的语义色 */
function StateCell({ s }: { s?: StateStyle }) {
  if (!s) return <span className="pg-muted">—</span>;
  const bg = s.background ? cssColor(s.background) : 'transparent';
  const border = s.border && s.border !== 'transparent' ? cssColor(s.border) : undefined;
  const lines: [string, ColorValue][] = [];
  if (s.background) lines.push(['底', s.background]);
  if (s.text) lines.push(['字', s.text]);
  if (s.border) lines.push(['边', s.border]);
  if (s.icon) lines.push(['标', s.icon]);
  return (
    <div>
      <div
        className="pg-state-chip"
        style={{
          opacity: s.opacity,
          background: bg,
          color: s.text ? cssColor(s.text) : undefined,
          border: `1px ${s.borderStyle ?? 'solid'} ${border ?? 'transparent'}`,
        }}
      >
        {s.text ? 'Aa 文字' : ''}
        {s.icon && <span className="pg-state-dot" style={{ background: cssColor(s.icon) }} />}
      </div>
      <div className="pg-state-tokens">
        {lines.map(([k, v]) => (
          <div key={k} className={typeof v === 'object' ? 'is-arco' : undefined}>
            <span className="pg-muted">{k}</span> <span className="pg-mono">{colorLabel(v)}</span>
          </div>
        ))}
        {s.opacity !== undefined && (
          <div>
            <span className="pg-muted">透</span> <span className="pg-mono">整体 {Math.round(s.opacity * 100)}%</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function StateTable({ spec, hideKeys }: { spec: ComponentSpec; hideKeys?: boolean }) {
  const hasArco = spec.variants.some((v) =>
    Object.values(v.states).some((s) => s && [s.background, s.text, s.border, s.icon].some((c) => typeof c === 'object')),
  );
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="pg-table pg-state-table">
        <thead>
          <tr>
            <th style={{ width: 160 }}>类型</th>
            {spec.states.map((s) => (
              <th key={s.key}>{s.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {spec.variants.map((v) => (
            <tr key={v.key}>
              <td>
                <div style={{ fontWeight: 600 }}>{v.label}</div>
                {!hideKeys && <div className="pg-mono pg-muted">{v.key}</div>}
                {v.usage && <div className="pg-muted" style={{ fontSize: 12, marginTop: 4 }}>{v.usage}</div>}
              </td>
              {spec.states.map((s) => (
                <td key={s.key}>
                  <StateCell s={v.states[s.key]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="pg-muted" style={{ fontSize: 12 }}>
        底 = 背景，字 = 文字，边 = 边框，标 = 图标 / 圆点。
        {hasArco && '灰色斜体的颜色暂时没有对应语义色，沿用组件库变量，见「待你决定」。'}
      </p>
    </div>
  );
}

export function Anatomy({ spec }: { spec: ComponentSpec }) {
  if (!spec.anatomy) return null;
  return (
    <dl className="pg-diff" style={{ gridTemplateColumns: '120px 1fr', maxWidth: 860 }}>
      {spec.anatomy.map((a) => (
        <div key={a.part} style={{ display: 'contents' }}>
          <dt>{a.part}</dt>
          <dd>{a.note}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Rules({ spec }: { spec: ComponentSpec }) {
  if (!spec.rules?.length) return null;
  return (
    <ul className="pg-rules">
      {spec.rules.map((r) => (
        <li key={r}>{r}</li>
      ))}
    </ul>
  );
}

export function Changes({ spec }: { spec: ComponentSpec }) {
  return (
    <>
      {spec.changes.map((c) => (
        <div className="pg-change" key={c.title}>
          <h3>{c.title}</h3>
          <dl className="pg-diff">
            <dt>旧版</dt>
            <dd>{c.before}</dd>
            <dt>现在</dt>
            <dd>{c.after}</dd>
            <dt>原因</dt>
            <dd className="pg-muted">{c.why}</dd>
          </dl>
        </div>
      ))}
      {spec.openQuestions.length > 0 && <h2 className="pg-h2">待你决定</h2>}
      {spec.openQuestions.map((q) => (
        <div className="pg-question" key={q}>
          {q}
        </div>
      ))}
    </>
  );
}

/** 规格页：结构 → 尺寸 → 状态颜色 → 使用规则 → 示例 */
export function SpecPage({ spec, demo, bare }: { spec: ComponentSpec; demo?: ReactNode; bare?: boolean }) {
  return (
    <>
      {!bare && (
        <>
          <h1 className="pg-h1">
            {spec.title} <span className="pg-muted" style={{ fontWeight: 400 }}>{spec.name}</span>
          </h1>
          <p className="pg-lead">{spec.description}</p>
        </>
      )}
      {demo && (
        <>
          <h2 className="pg-h2">示例</h2>
          <div className="pg-demo">{demo}</div>
        </>
      )}
      {spec.anatomy && (
        <>
          <h2 className="pg-h2">结构</h2>
          <Anatomy spec={spec} />
        </>
      )}
      <h2 className="pg-h2">尺寸</h2>
      <SizeTable spec={spec} />
      <h2 className="pg-h2">状态颜色</h2>
      <StateTable spec={spec} />
      {spec.rules && (
        <>
          <h2 className="pg-h2">使用规则</h2>
          <Rules spec={spec} />
        </>
      )}
    </>
  );
}

export function ChangesPage({ spec, bare }: { spec: ComponentSpec; bare?: boolean }) {
  return (
    <>
      {!bare && <h1 className="pg-h1">{spec.title} · 优化说明</h1>}
      <p className="pg-lead">规格的版本记录。数值跟随国内主流 B 端设计系统，颜色全部对应到颜色规范里的语义色。</p>
      <Changes spec={spec} />
    </>
  );
}

/** 控件尺寸档位总览 */
export function ControlSizeOverview() {
  return (
    <>
      <table className="pg-table">
        <thead>
          <tr>
            <th>档位</th>
            <th>高度</th>
            <th>示意</th>
            <th>用在哪里</th>
          </tr>
        </thead>
        <tbody>
          {controlSizeOrder.map((k) => (
            <tr key={k}>
              <td style={{ whiteSpace: 'nowrap' }}>
                <b style={{ fontWeight: 600 }}>{controlSizes[k].label}</b> <span className="pg-mono pg-muted">{k}</span>
              </td>
              <td className="pg-mono" style={{ fontWeight: 600 }}>{controlSizes[k].height}px</td>
              <td>
                <div className="pg-size-bar" style={{ height: controlSizes[k].height }} />
              </td>
              <td>{controlSizes[k].usage}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 className="pg-h2">主流方案对照</h2>
      <p className="pg-muted" style={{ marginTop: -4 }}>数值取自各方案的官方 npm 包。</p>
      <table className="pg-table">
        <thead>
          <tr>
            <th>方案</th>
            <th>档位高度</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          {sizeSystems.map((r) => (
            <tr key={r.name}>
              <td style={{ minWidth: 160 }}>
                <div style={{ fontWeight: 600 }}>{r.name}</div>
                <div className="pg-muted" style={{ fontSize: 12 }}>{r.source}</div>
              </td>
              <td className="pg-mono" style={{ whiteSpace: 'nowrap' }}>{r.tiers}</td>
              <td>{r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

// ———————————————————— 实测 ————————————————————

export interface MeasureRow {
  label: string;
  /** 规格值 */
  expected: number | string;
  /** 实际渲染值 */
  actual: number | string;
  /** 不按「相等」判断时直接给出结论（例如对比度 ≥ 3） */
  ok?: boolean;
}

export interface MeasureCase {
  title: string;
  /** 渲染被测组件 */
  render: () => ReactNode;
  /** 渲染完成后，从容器里量出数值 */
  measure: (root: HTMLElement) => MeasureRow[];
}

const px = (v: string) => Math.round(parseFloat(v) * 100) / 100;

/** 常用量法 */
export const m = {
  height: (el: Element) => px(getComputedStyle(el).height),
  width: (el: Element) => px(getComputedStyle(el).width),
  fontSize: (el: Element) => px(getComputedStyle(el).fontSize),
  radius: (el: Element) => px(getComputedStyle(el).borderTopLeftRadius),
  /** 内容左缘距外沿：左边框 + 左内边距 */
  inset: (el: Element) => {
    const cs = getComputedStyle(el);
    return px(cs.borderLeftWidth) + px(cs.paddingLeft);
  },
  /** 两个元素的水平间距 */
  gap: (a: Element, b: Element) => Math.round(b.getBoundingClientRect().left - a.getBoundingClientRect().right),
  /** 某元素内容左缘相对另一个元素外沿的距离 */
  offset: (outer: Element, inner: Element) => {
    const cs = getComputedStyle(inner);
    return Math.round(inner.getBoundingClientRect().left + px(cs.borderLeftWidth) + px(cs.paddingLeft) - outer.getBoundingClientRect().left);
  },
};

/** 把规格颜色解析成浏览器里的实际值，用来与组件渲染出的颜色比对 */
export function resolveColor(probeHost: HTMLElement, v: ColorValue): string {
  const probe = document.createElement('div');
  probe.style.backgroundColor = cssColor(v);
  probeHost.appendChild(probe);
  const c = getComputedStyle(probe).backgroundColor;
  probe.remove();
  return c;
}

const same = (a: number | string, b: number | string) =>
  typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) < 0.5 : String(a) === String(b);

function MeasureBlock({ c }: { c: MeasureCase }) {
  const ref = useRef<HTMLDivElement>(null);
  const mode = useThemeMode();
  const [rows, setRows] = useState<MeasureRow[]>([]);
  useLayoutEffect(() => {
    // 等主题属性切换、字体加载完成，并等组件自带的颜色过渡（0.1～0.2s）结束后再量
    // 浮层（文字提示等）挂载较晚，1.5 秒后再量一次
    const run = () => ref.current && setRows(c.measure(ref.current));
    const ids = [window.setTimeout(run, 400), window.setTimeout(run, 1500)];
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [c, mode]);
  return (
    <div className="pg-measure">
      <div className="pg-measure-head">{c.title}</div>
      <div ref={ref} className="pg-measure-stage">
        {c.render()}
      </div>
      <table className="pg-table">
        <thead>
          <tr>
            <th>项目</th>
            <th>规格</th>
            <th>实测</th>
            <th style={{ width: 60 }} />
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <td>{r.label}</td>
              <td className="pg-mono">{r.expected}</td>
              <td className="pg-mono">{r.actual}</td>
              <td>{(r.ok ?? same(r.expected, r.actual)) ? <span className="pg-badge ok">一致</span> : <span className="pg-badge bad">不一致</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function MeasurePage({ spec, cases, note }: { spec: ComponentSpec; cases: MeasureCase[]; note?: ReactNode }) {
  return (
    <>
      <h1 className="pg-h1">{spec.title} · 实测</h1>
      <p className="pg-lead">
        在页面里渲染套件组件，用浏览器量出实际数值，与规格逐项对照。切换亮 / 暗主题会重新测量。
        {note}
      </p>
      <div className="pg-measure-grid">
        {cases.map((c) => (
          <MeasureBlock key={c.title} c={c} />
        ))}
      </div>
    </>
  );
}

type ColorProp = 'backgroundColor' | 'color' | 'borderColor' | 'borderTopColor' | 'borderBottomColor' | 'borderStyle' | 'opacity';
const propLabel: Record<ColorProp, string> = {
  opacity: '不透明度',
  backgroundColor: '底色',
  color: '文字',
  borderColor: '边框',
  borderTopColor: '边框',
  borderBottomColor: '分割线',
  borderStyle: '线型',
};

export interface ColorPick {
  /** 行名前缀，例如「默认」「禁用」 */
  label: string;
  el: (root: HTMLElement) => Element | null;
  prop: ColorProp;
  expected: ColorValue | 'solid' | 'dashed' | number | undefined;
  /** 量伪元素，例如单选框内圈 '::after' */
  pseudo?: string;
}

/** 颜色实测：取元素的计算样式，与规格颜色解析后的值比对 */
export function colorCase(title: string, render: () => ReactNode, picks: ColorPick[]): MeasureCase {
  return {
    title,
    render,
    measure: (root) =>
      picks
        .filter((p) => p.expected !== undefined)
        .map((p) => {
          const el = p.el(root);
          const actual = el ? getComputedStyle(el, p.pseudo)[p.prop] : '（未找到元素）';
          const expected =
            p.prop === 'opacity' || p.expected === 'solid' || p.expected === 'dashed'
              ? String(p.expected)
              : resolveColor(root, p.expected as ColorValue);
          return { label: `${p.label} · ${propLabel[p.prop]}${p.pseudo ? '（内圈）' : ''}`, expected, actual };
        }),
  };
}

/** 按状态生成取色项 */
export function statePicks(
  label: string,
  el: (root: HTMLElement) => Element | null,
  s: StateStyle | undefined,
  opts: { border?: boolean; borderProp?: ColorProp } = {},
): ColorPick[] {
  if (!s) return [];
  const picks: ColorPick[] = [
    { label, el, prop: 'backgroundColor', expected: s.background },
    { label, el, prop: 'color', expected: s.text },
  ];
  if (opts.border !== false && s.border) picks.push({ label, el, prop: opts.borderProp ?? 'borderTopColor', expected: s.border });
  if (s.borderStyle) picks.push({ label, el, prop: 'borderStyle', expected: s.borderStyle });
  if (s.opacity !== undefined) picks.push({ label, el, prop: 'opacity', expected: s.opacity });
  return picks;
}

// ———————————————————— 对比度检查（看得清，而不只是「颜色对」） ————————————————————

type RGBA = [number, number, number, number];
function parseColor(c: string): RGBA {
  const m = c.match(/[\d.]+/g)!.map(Number);
  return [m[0], m[1], m[2], m[3] ?? 1];
}
/** 把半透明色叠到下层颜色上 */
function over(top: RGBA, under: RGBA): RGBA {
  const a = top[3];
  return [top[0] * a + under[0] * (1 - a), top[1] * a + under[1] * (1 - a), top[2] * a + under[2] * (1 - a), 1];
}
function lum([r, g, b]: RGBA): number {
  const f = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
/**
 * 前景叠在若干层背景上的实际对比度。layers 从上到下（最后一层是页面背景）。
 */
export function layeredContrast(fg: string, layers: string[]): number {
  const flat = layers.map(parseColor).reduceRight<RGBA>((under, top) => over(top, under), [255, 255, 255, 1]);
  const f = over(parseColor(fg), flat);
  const [hi, lo] = [lum(f), lum(flat)].sort((a, b) => b - a);
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
}

/** 一行对比度检查：fg 叠在 layers 上的对比度至少 min */
export function contrastRow(label: string, fg: string, layers: string[], min: number): MeasureRow {
  const c = layeredContrast(fg, layers);
  return { label: `${label} · 对比度`, expected: `≥ ${min}`, actual: c, ok: c >= min };
}
