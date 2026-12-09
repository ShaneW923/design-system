import type { Meta, StoryObj } from '@storybook/react-vite';
import { Demo, DocPage } from '../../components/DocPage';
import { radiusChanges, radiusOpenQuestions } from '@ds/spec';
import { RadiusScale, RadiusSystemCompare, RadiusUsage } from '../../components/Radius';

const meta: Meta = {
  title: '基础规范/圆角 Radius',
};
export default meta;

/** 更新记录（原「优化说明」页）：版本变更与主流方案对照 */
function History() {
  return (
    <>
      <p className="pg-doc-desc">基于「AI Agent Design Tokens」的圆角规范。原始数值全部保留；结构改为数值 + 场景使用建议；Arco 组件圆角同步为规范值。</p>
      {radiusChanges.map((c) => (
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
      <RadiusSystemCompare />
      {radiusOpenQuestions.length > 0 && <h2 className="pg-h2">待确认</h2>}
      {radiusOpenQuestions.map((q) => (
        <div className="pg-question" key={q}>{q}</div>
      ))}
    </>
  );
}

export const Page: StoryObj = {
  name: '圆角 Radius',
  render: () => (
    <DocPage title="圆角 Radius" desc="控件、卡片、浮层等表面的圆角。" history={<History />} historyWidth={960}>
      <Demo id="guide" title="使用建议" desc={<>圆角只有一层数值，不设语义变量；按场景直接取值，例如按钮用 <span className="pg-mono">var(--ds-radius-4)</span>。
        规律：控件默认 4；越大、越浮在上层的表面，圆角越大。</>} bare>
        <RadiusUsage />
      </Demo>
      <Demo id="scale" title="原始尺度" desc={<>按数值命名，点击变量名可复制。标「Arco …」的是 Arco 组件圆角映射到的值（Arco 的圆角是 CSS 变量，已同步为规范值）。</>} bare>
        <RadiusScale />
      </Demo>
    </DocPage>
  ),
};
