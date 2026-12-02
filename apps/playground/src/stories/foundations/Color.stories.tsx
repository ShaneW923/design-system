import type { Meta, StoryObj } from '@storybook/react-vite';
import { colorChanges, colorOpenQuestions, palettes, previousPalettes, type PaletteName } from '@ds/spec';
import { readableOn } from '../../utils/color';
import { ColorPalettes } from '../../components/ColorPalettes';
import { SemanticColors } from '../../components/SemanticColors';

const meta: Meta = {
  title: '基础规范/颜色 Color',
};
export default meta;

export const Palettes: StoryObj = {
  name: '原始色板',
  render: () => (
    <>
      <h1 className="pg-h1">原始色板 · Primitive</h1>
      <p className="pg-lead">
        11 组十阶实色色板，其中 10 组有对应透明色（由实色自动推导，白底上与实色一致），另有墨色 / 白色两组工具透明色。
        06 为色相锚点（下方带线），承载白字的实底从 07 起。色板只记录原始值，组件请使用「语义色」。点击色块可复制。
      </p>
      <ColorPalettes />
    </>
  ),
};

export const Semantic: StoryObj = {
  name: '语义色',
  render: () => (
    <>
      <h1 className="pg-h1">语义色 · Semantic</h1>
      <p className="pg-lead">
        按文字、图标、边框、填充、背景组织。组件和页面只使用这一层。切换顶部工具栏的「主题」查看暗色模式（草案）。
        对比度原则（面向 B 端企业）：信息必须看得清——正文、辅助说明、表格内容、操作按钮、状态文字保持 WCAG AA（文字 4.5，占位符 3）；
        装饰性色块可以跟随国内主流 B 端设计系统的亮度——成功 / 警告 / 危险实底与图标不强制 AA。
      </p>
      <SemanticColors />
    </>
  ),
};

export const Changes: StoryObj = {
  name: '优化说明',
  render: () => (
    <>
      <h1 className="pg-h1">相对旧版的优化</h1>
      <p className="pg-lead">
        基于「AI Agent Design Tokens」颜色体系。语义层调整了引用规则和命名；原始色板按 OKLCH 明度拉匀了中段，色相不变。
      </p>
      {colorChanges.map((c) => (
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
      <h2 className="pg-h2">色阶调整前后对比</h2>
      <p className="pg-muted" style={{ marginTop: -4 }}>带虚线框的是改动过的档位。</p>
      {Object.entries(previousPalettes).map(([name, before]) => {
        const after = palettes[name as PaletteName];
        return (
          <div className="pg-palette" key={name} style={{ maxWidth: 860 }}>
            <div className="pg-palette-head"><b>{name}</b></div>
            {[
              ['旧', before],
              ['新', after],
            ].map(([label, ramp]) => (
              <div key={label as string} style={{ display: 'grid', gridTemplateColumns: '28px 1fr', alignItems: 'center', marginBottom: 2 }}>
                <span className="pg-muted">{label as string}</span>
                <div className="pg-palette-row" style={{ borderRadius: 4 }}>
                  {(ramp as readonly string[]).map((hex, i) => (
                    <div
                      key={i}
                      style={{
                        background: hex,
                        color: readableOn(hex),
                        height: 40,
                        padding: '4px 6px',
                        fontSize: 11,
                        boxSizing: 'border-box',
                        outline: before[i] !== after[i] ? '2px dashed currentColor' : 'none',
                        outlineOffset: -4,
                      }}
                    >
                      <span className="pg-mono">{hex}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );
      })}
      <h2 className="pg-h2">待你决定</h2>
      <p className="pg-muted" style={{ marginTop: -4 }}>以下问题涉及原始色值，没有擅自修改。</p>
      {colorOpenQuestions.map((q) => (
        <div className="pg-question" key={q}>{q}</div>
      ))}
    </>
  ),
};
