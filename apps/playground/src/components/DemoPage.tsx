/**
 * 组件示例页：像组件库官网一样，上面是用法与改动说明，下面是可以直接操作的示例。
 * 跟随组件库的组件，说明取自 packages/spec/src/components/follow.ts。
 */
import { useState, type ReactNode } from 'react';
import { Tabs } from '@ds/react-arco';
import { followComponents, type ComponentSpec } from '@ds/spec';
import { ChangesPage, SpecPage } from './ComponentSpec';

export function DemoPage({ title, desc, follow, children }: { title: string; desc?: ReactNode; follow?: string; children: ReactNode }) {
  const f = follow ? followComponents.find((c) => c.key === follow) : undefined;
  return (
    <>
      <h1 className="pg-h1">{title}</h1>
      {desc && <p className="pg-lead" style={{ marginBottom: 16 }}>{desc}</p>}
      {f && (f.usage.length > 0 || f.overrides.length > 0) && (
        <div className="pg-demo-notes">
          {f.usage.length > 0 && (
            <div>
              <div className="pg-demo-notes-title">用法</div>
              <ul>{f.usage.map((u) => <li key={u}>{u}</li>)}</ul>
            </div>
          )}
          {f.overrides.length > 0 && (
            <div>
              <div className="pg-demo-notes-title">相对组件库默认的改动</div>
              <ul>{f.overrides.map((u) => <li key={u}>{u}</li>)}</ul>
            </div>
          )}
        </div>
      )}
      {!f && follow !== undefined && <p className="pg-muted" style={{ marginBottom: 24 }}>跟随组件库默认，没有改动。</p>}
      <div className="pg-examples">{children}</div>
    </>
  );
}

export function Example({ title, desc, children }: { title: string; desc?: ReactNode; children: ReactNode }) {
  return (
    <section className="pg-example">
      <div className="pg-example-stage">{children}</div>
      <div className="pg-example-meta">
        <div className="pg-example-title">{title}</div>
        {desc && <div className="pg-example-desc">{desc}</div>}
      </div>
    </section>
  );
}

/**
 * 单独做了规格的组件：一页里用标签切换「示例 / 规格 / 优化说明」。
 * 实测页不在这里展示（只用于回归检查）。
 */
export function SpecTabs({ spec, demo }: { spec: ComponentSpec; demo: ReactNode }) {
  const [tab, setTab] = useState('demo');
  return (
    <>
      <h1 className="pg-h1">{spec.title} {spec.name}</h1>
      <p className="pg-lead" style={{ marginBottom: 16 }}>{spec.description}</p>
      <Tabs activeTab={tab} onChange={setTab} style={{ marginBottom: 24 }}>
        <Tabs.TabPane key="demo" title="示例" />
        <Tabs.TabPane key="spec" title="规格" />
        <Tabs.TabPane key="changes" title="优化说明" />
      </Tabs>
      {tab === 'demo' && (
        <>
          {spec.rules && spec.rules.length > 0 && (
            <div className="pg-demo-notes">
              <div>
                <div className="pg-demo-notes-title">用法</div>
                <ul>{spec.rules.map((r) => <li key={r}>{r}</li>)}</ul>
              </div>
            </div>
          )}
          <div className="pg-examples">
            <Example title="示例" desc="都是真实组件，可以直接点击、输入试用。切换右上角主题可看暗色。">{demo}</Example>
          </div>
        </>
      )}
      {tab === 'spec' && <SpecPage spec={spec} bare />}
      {tab === 'changes' && <ChangesPage spec={spec} bare />}
    </>
  );
}
