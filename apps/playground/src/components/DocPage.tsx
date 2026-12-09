import {
  Children, cloneElement, createContext, isValidElement, useContext, useEffect, useRef, useState, type ReactElement, type ReactNode,
} from 'react';
import { Button, Drawer } from '@ds/react-arco';
import { followComponents, type ComponentSpec } from '@ds/spec';
import { Anatomy, Changes, SizeTable, StateTable } from './ComponentSpec';

/** 面包屑：由 preview 的装饰器按 story 的 title（如「基础组件/反馈」）提供。 */
export const DocTrailContext = createContext<string[]>([]);

type DemoProps = {
  id?: string;
  title: string;
  desc?: ReactNode;
  /** 不加预览框（基础规范的表格、色板等本身就是内容） */
  bare?: boolean;
  /** 整页预览：固定高度、内部滚动，用于业务组件 */
  frame?: boolean;
  /** 标题右侧的附加操作，如「全屏查看」 */
  extra?: ReactNode;
  children: ReactNode;
};

/** 连续阅读的样式展示页：只展示规则和真实组件，不展示代码或 API。 */
export function Demo({ id, title, desc, bare, frame, extra, children }: DemoProps) {
  return (
    <section id={id} className="pg-doc-section" aria-labelledby={id && `${id}-title`}>
      <div className="pg-doc-section-head">
        <h2 id={id && `${id}-title`}>{title}</h2>
        {extra && <div className="pg-doc-section-extra">{extra}</div>}
      </div>
      {desc && <div className="pg-doc-desc">{desc}</div>}
      {bare ? <div className="pg-doc-bare">{children}</div> : <div className={frame ? 'pg-doc-preview pg-doc-frame' : 'pg-doc-preview'}>{children}</div>}
    </section>
  );
}

/**
 * 去掉写给开发 / AI 的文档引用（如「规则见 behaviors.md「危险操作」。」）。
 * 这些文字同时生成 DESIGN.md，那里保留引用；展示页只给设计和业务方看。
 */
export function stripFileRefs(text: string) {
  return text
    .replace(/(\S{0,2})见 [\w./-]+\.md(?:「[^」]*」)*：/g, '$1：') // 「文案见 x.md「空状态」：…」→「文案：…」
    .replace(/[^。；]*\.md[^。；]*[。；]?/g, '') // 其余含文件引用的整句去掉
    .trim();
}

/** 在新窗口打开某个 story（整页样式需要全屏看时用）。 */
export function FullscreenLink({ id, children = '全屏查看' }: { id: string; children?: ReactNode }) {
  return <a className="pg-doc-link" href={`iframe.html?id=${encodeURIComponent(id)}&viewMode=story`} target="_blank" rel="noreferrer">{children}</a>;
}

export function DocPage({ category, title, desc, spec, usage, follow, specification, history, historyWidth, children }: {
  category?: string;
  title: string;
  desc?: ReactNode;
  spec?: ComponentSpec;
  usage?: string[];
  /** follow.ts 的 key；空字符串 = 跟随组件库默认、没有改动 */
  follow?: string;
  specification?: ReactNode;
  /** 自定义更新记录内容（基础规范用）；组件有 spec 时自动用 spec.changes */
  history?: ReactNode;
  historyWidth?: number;
  children: ReactNode;
}) {
  const trail = useContext(DocTrailContext);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [active, setActive] = useState('usage');
  const root = useRef<HTMLDivElement>(null);
  const followed = follow ? followComponents.find((item) => item.key === follow) : undefined;
  const rules = (usage ?? spec?.rules ?? followed?.usage ?? []).map((rule) => stripFileRefs(rule.replace(/（[^（）]*="[^（）]*）/g, ''))).filter(Boolean);
  // 段落：任何带 title 的子元素都进目录；没给 id 的按顺序补上
  const demos = Children.toArray(children)
    .filter((child): child is ReactElement<DemoProps> => isValidElement<DemoProps>(child) && typeof child.props.title === 'string')
    .map((child, index) => (child.props.id ? child : cloneElement(child, { id: `section-${index + 1}` })));
  const hasSpecification = !!spec || !!specification;
  const showFollowNote = follow !== undefined && !followed?.overrides.length;
  const entries = [
    ...(rules.length ? [{ id: 'usage', title: '用法' }] : []),
    ...demos.map(({ props }) => ({ id: props.id!, title: props.title })),
    ...(hasSpecification ? [{ id: 'specification', title: '规格' }] : []),
    ...(followed?.overrides.length || showFollowNote ? [{ id: 'overrides', title: '相对组件库的改动' }] : []),
  ];
  const sectionIds = entries.map(({ id }) => id).join('|');
  const historyContent = history ?? (spec?.changes.length ? <Changes spec={spec} /> : null);
  // 「基础组件/通用」→ 基础组件 / 通用；单页分组（「基础规范/颜色 Color」且标题相同）只留上一级
  const base = trail.length ? (trail.at(-1) === title ? trail.slice(0, -1) : trail) : ['基础组件'];
  const crumbs = category ? [...base.slice(0, 1), category] : base;

  useEffect(() => {
    const sections = sectionIds.split('|').map((id) => root.current?.querySelector<HTMLElement>(`[id="${id}"]`)).filter((el): el is HTMLElement => !!el);
    // 同时响应目录跳转、鼠标滚动和键盘滚动；到达页底时选中最后一节。
    const sync = () => {
      const passed = sections.filter((el) => el.getBoundingClientRect().top <= 100);
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive((atBottom ? sections.at(-1) : passed.at(-1) ?? sections[0])?.id ?? 'usage');
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [sectionIds]);

  // 规格数据也服务开发文档；展示页仅保留设计尺寸与状态，不带组件库参数列。
  const displaySpec = spec && {
    ...spec,
    sizeColumns: spec.sizeColumns.filter(({ key }) => key !== 'arco'),
    variants: spec.variants.map((variant) => ({ ...variant, usage: variant.usage.replace(/（status="\w+"）/g, '') })),
  };

  return (
    <div className="pg-doc" ref={root}>
      <main className="pg-doc-main">
        <header className="pg-doc-header">
          <nav className="pg-doc-breadcrumb" aria-label="面包屑">
            {crumbs.map((crumb, i) => <span key={crumb}>{i > 0 && <span className="pg-doc-breadcrumb-sep">/</span>}{crumb}</span>)}
          </nav>
          <div className="pg-doc-title-row">
            <h1>{title}</h1>
            {historyContent && <Button size="small" onClick={() => setHistoryOpen(true)}>更新记录</Button>}
          </div>
          {desc && <div className="pg-doc-intro">{desc}</div>}
        </header>
        {!!rules.length && <section id="usage" className="pg-doc-section pg-doc-usage" aria-labelledby="usage-title">
          <h2 id="usage-title">用法</h2>
          <ul>{rules.slice(0, 5).map((rule) => <li key={rule}>{rule}</li>)}</ul>
        </section>}
        {Children.toArray(children).map((child) => {
          if (!isValidElement<DemoProps>(child) || typeof child.props.title !== 'string') return child;
          return demos.find((demo) => demo.key === child.key) ?? child;
        })}
        {hasSpecification && <section id="specification" className="pg-doc-section pg-doc-spec" aria-labelledby="specification-title">
          <h2 id="specification-title">规格</h2>
          {displaySpec && <>
            {displaySpec.anatomy && <><h3>结构</h3><Anatomy spec={displaySpec} /></>}
            <h3>尺寸</h3>
            <div className="pg-doc-table"><SizeTable spec={displaySpec} hideKeys /></div>
            <h3>状态颜色</h3>
            <StateTable spec={displaySpec} hideKeys />
          </>}
          {specification}
          {rules.length > 5 && <><h3>补充规则</h3><ul>{rules.slice(5).map((rule) => <li key={rule}>{rule}</li>)}</ul></>}
        </section>}
        {(!!followed?.overrides.length || showFollowNote) && <section id="overrides" className="pg-doc-section" aria-labelledby="overrides-title">
          <h2 id="overrides-title">相对组件库的改动</h2>
          {followed?.overrides.length
            ? <ul>{followed.overrides.map((rule) => <li key={rule}>{stripFileRefs(rule)}</li>)}</ul>
            : <p className="pg-doc-desc">跟随组件库默认，没有改动。</p>}
        </section>}
      </main>
      <aside className="pg-doc-toc">
        <nav aria-label="页内目录">
          <div className="pg-doc-toc-title">本页目录</div>
          {entries.map(({ id, title: label }) => <a key={id} href={`#${id}`} target="_self" aria-current={active === id ? 'location' : undefined}>{label}</a>)}
        </nav>
      </aside>
      {historyContent && <Drawer title={`${title} · 更新记录`} visible={historyOpen} width={`min(${historyWidth ?? 560}px, 100vw)`} footer={null} onCancel={() => setHistoryOpen(false)}>
        {historyContent}
      </Drawer>}
    </div>
  );
}
