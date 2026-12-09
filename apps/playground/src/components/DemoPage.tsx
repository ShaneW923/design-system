/**
 * 组件示例页：像组件库官网一样，上面是用法，下面分段展示可以直接操作的示例。
 * 跟随组件库的组件，用法与改动取自 packages/spec/src/components/follow.ts。
 */
import { useState, type ReactNode } from 'react';
import { Tabs } from '@ds/react-arco';
import type { ComponentSpec } from '@ds/spec';
import { ChangesPage, SpecPage } from './ComponentSpec';
import { Demo, DocPage } from './DocPage';

/** 组件示例页：沿用 DocPage 的版式（用法 → 分段示例 → 相对组件库的改动 → 右侧目录）。 */
export function DemoPage({ title, desc, follow, children }: { title: string; desc?: ReactNode; follow?: string; children: ReactNode }) {
  return <DocPage title={title} desc={desc} follow={follow}>{children}</DocPage>;
}

/** 一段示例：标题 + 说明 + 预览框。 */
export function Example({ title, desc, children }: { title: string; desc?: ReactNode; children: ReactNode }) {
  return <Demo title={title} desc={desc}>{children}</Demo>;
}

/** 旧版示例卡片，只给 Internal 的 SpecTabs 用。 */
function LegacyExample({ title, desc, children }: { title: string; desc?: ReactNode; children: ReactNode }) {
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
            <LegacyExample title="示例" desc="都是真实组件，可以直接点击、输入试用。切换右上角主题可看暗色。">{demo}</LegacyExample>
          </div>
        </>
      )}
      {tab === 'spec' && <SpecPage spec={spec} bare />}
      {tab === 'changes' && <ChangesPage spec={spec} bare />}
    </>
  );
}
