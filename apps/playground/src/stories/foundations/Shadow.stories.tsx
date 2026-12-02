import type { Meta, StoryObj } from '@storybook/react-vite';
import { shadowChanges, shadowOpenQuestions } from '@ds/spec';
import { ShadowScale, ShadowSystemCompare, ShadowUsage } from '../../components/Shadow';

const meta: Meta = {
  title: '基础规范/阴影 Shadow',
};
export default meta;

export const Usage: StoryObj = {
  name: '使用建议',
  render: () => (
    <>
      <h1 className="pg-h1">阴影 · 场景使用建议</h1>
      <p className="pg-lead">
        阴影只有 3 档，不设语义变量；按场景直接取值，例如下拉菜单用 <span className="pg-mono">var(--ds-shadow-2)</span>。
        规律：离页面越远，阴影越深；静止在页面上的元素默认不加阴影。切换顶部「主题」可查看暗色下的阴影。
      </p>
      <ShadowUsage />
    </>
  ),
};

export const Scale: StoryObj = {
  name: '原始档位',
  render: () => (
    <>
      <h1 className="pg-h1">原始档位 · Primitive</h1>
      <p className="pg-lead">数值同 Arco 的 3 档，颜色为墨色（亮色 grayblue/10 10%，暗色 #020407 36%）。点击变量名可复制。</p>
      <ShadowScale />
    </>
  ),
};

export const Changes: StoryObj = {
  name: '优化说明',
  render: () => (
    <>
      <h1 className="pg-h1">阴影规范说明</h1>
      <p className="pg-lead">旧版没有阴影规范，本版从 Arco 出发新建。</p>
      {shadowChanges.map((c) => (
        <div className="pg-change" key={c.title}>
          <h3>{c.title}</h3>
          <dl className="pg-diff">
            <dt>之前</dt>
            <dd>{c.before}</dd>
            <dt>现在</dt>
            <dd>{c.after}</dd>
            <dt>原因</dt>
            <dd className="pg-muted">{c.why}</dd>
          </dl>
        </div>
      ))}
      <h2 className="pg-h2">主流方案对照</h2>
      <p className="pg-muted" style={{ marginTop: -4 }}>数值取自各方案的官方包。</p>
      <ShadowSystemCompare />
      {shadowOpenQuestions.length > 0 && <h2 className="pg-h2">待你决定</h2>}
      {shadowOpenQuestions.map((q) => (
        <div className="pg-question" key={q}>{q}</div>
      ))}
    </>
  ),
};
