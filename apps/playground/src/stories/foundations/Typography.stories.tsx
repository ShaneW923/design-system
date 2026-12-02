import type { Meta, StoryObj } from '@storybook/react-vite';
import { typographyChanges, typographyOpenQuestions } from '@ds/spec';
import { TextRoleTable, TypeScale, TypeSystemCompare } from '../../components/Typography';

const meta: Meta = {
  title: '基础规范/字体 Typography',
};
export default meta;

export const Roles: StoryObj = {
  name: '文本角色',
  render: () => (
    <>
      <h1 className="pg-h1">文本角色 · Semantic</h1>
      <p className="pg-lead">
        一个角色 = 字号 + 行高 + 字重，必须成套使用。按展示、标题、正文、标签、代码分层，组件和页面只用角色（类名或对应的 CSS 变量），不单独挑字号。
        默认正文是 body-medium（14 / 22）；加粗用修饰类 .ds-text-strong 叠加。
        行高规则：字号 + 7，单数再加 1；例外是长文阅读 body-large（16 / 26，更松）和单行标签 label-small（12 / 18，更紧）。
      </p>
      <TextRoleTable />
    </>
  ),
};

export const Scale: StoryObj = {
  name: '原始尺度',
  render: () => (
    <>
      <h1 className="pg-h1">原始尺度 · Primitive</h1>
      <p className="pg-lead">字体族、字号、行高、字重的原始值，只给文本角色引用；按数值命名，点击变量名可复制。标「未用」的是没有任何角色引用的值。</p>
      <TypeScale />
    </>
  ),
};

export const Changes: StoryObj = {
  name: '优化说明',
  render: () => (
    <>
      <h1 className="pg-h1">相对旧版的优化</h1>
      <p className="pg-lead">基于「AI Agent Design Tokens」的字体规范。v1 保留旧版数值并补上缺失部分；v2 按你的决定补齐字号尺度到 48，标题字重统一为 500。</p>
      {typographyChanges.map((c) => (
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
      <TypeSystemCompare />
      <h2 className="pg-h2">待你决定</h2>
      {typographyOpenQuestions.map((q) => (
        <div className="pg-question" key={q}>{q}</div>
      ))}
    </>
  ),
};
