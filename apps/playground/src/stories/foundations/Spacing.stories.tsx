import type { Meta, StoryObj } from '@storybook/react-vite';
import { spacingChanges, spacingOpenQuestions } from '@ds/spec';
import { SpaceScale, SpaceSystemCompare, SpaceUsage } from '../../components/Spacing';

const meta: Meta = {
  title: '基础规范/间距 Spacing',
};
export default meta;

export const Usage: StoryObj = {
  name: '使用建议',
  render: () => (
    <>
      <h1 className="pg-h1">间距 · 场景使用建议</h1>
      <p className="pg-lead">
        间距只有一层数值，不设语义变量；按场景直接取值，例如表单项之间用 <span className="pg-mono">var(--ds-space-16)</span>。
        常用值是 2 / 4 / 6 / 8 / 12 / 16，页面布局再用 20 / 24 / 32 / 48。
      </p>
      <SpaceUsage />
    </>
  ),
};

export const Scale: StoryObj = {
  name: '原始尺度',
  render: () => (
    <>
      <h1 className="pg-h1">原始尺度 · Primitive</h1>
      <p className="pg-lead">
        与 Arco 的 @spacing-* 一一对应（共 23 档），每行标出对应的 Arco 名字；按数值命名，点击变量名可复制。
        标「常用」的是使用建议里用到的值；其余数值为与 Arco 保持一致而保留，平时不用。
      </p>
      <SpaceScale />
    </>
  ),
};

export const Changes: StoryObj = {
  name: '优化说明',
  render: () => (
    <>
      <h1 className="pg-h1">相对旧版的优化</h1>
      <p className="pg-lead">原始尺度完全采用 Arco 的间距（v2）；去掉语义间距，改为场景使用建议（v3）。</p>
      {spacingChanges.map((c) => (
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
      <h2 className="pg-h2">主流方案对照</h2>
      <p className="pg-muted" style={{ marginTop: -4 }}>数值取自各方案的官方包。</p>
      <SpaceSystemCompare />
      {spacingOpenQuestions.length > 0 && <h2 className="pg-h2">待你决定</h2>}
      {spacingOpenQuestions.map((q) => (
        <div className="pg-question" key={q}>{q}</div>
      ))}
    </>
  ),
};
