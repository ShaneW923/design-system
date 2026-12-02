import type { Meta, StoryObj } from '@storybook/react-vite';
import { Space, Tag } from '@ds/react-arco';
import { tagAccents, tagColorAlias, tagSpec } from '@ds/spec';
import { ChangesPage, colorCase, m, MeasurePage, SpecPage, type MeasureCase } from '../../components/ComponentSpec';
import { SpecTabs } from '../../components/DemoPage';

// 规格 / 实测 / 优化说明：侧边栏隐藏（tags !dev），通过分类页的「示例 / 规格 / 优化说明」标签查看；实测页只用于回归检查
const meta: Meta = { title: 'Internal/标签 Tag', tags: ['!dev'], excludeStories: /Doc$/ };
export default meta;

/** 规范强调色 → 组件库 color 取值（选第一个同名的） */
const arcoColorOf = (accent: string) => Object.keys(tagColorAlias).find((k) => tagColorAlias[k] === accent)!;

function Demo() {
  return (
    <>
      <div className="pg-demo-row">
        <span className="pg-muted" style={{ width: 96 }}>浅底</span>
        <Tag>默认</Tag>
        {tagAccents.map((a) => (
          <Tag key={a.key} color={arcoColorOf(a.key)}>{a.label}</Tag>
        ))}
      </div>
      <div className="pg-demo-row">
        <span className="pg-muted" style={{ width: 96 }}>描边</span>
        <Tag bordered>默认</Tag>
        {tagAccents.map((a) => (
          <Tag key={a.key} bordered color={arcoColorOf(a.key)}>{a.label}</Tag>
        ))}
      </div>
      <div className="pg-demo-row">
        <span className="pg-muted" style={{ width: 96 }}>尺寸</span>
        {tagSpec.sizes.map((s) => (
          <Tag key={s.size} size={s.size as 'small'} color="arcoblue" closable>
            {s.label}
          </Tag>
        ))}
      </div>
    </>
  );
}

export const Spec: StoryObj = {
  name: '规格',
  render: () => <SpecPage spec={tagSpec} demo={<Demo />} />,
};

const sizeCase: MeasureCase = {
  title: '尺寸',
  render: () => (
    <Space>
      {tagSpec.sizes.map((s) => (
        <Tag key={s.size} size={s.size as 'small'}>{s.label}</Tag>
      ))}
    </Space>
  ),
  measure: (root) =>
    Array.from(root.querySelectorAll('.arco-tag')).flatMap((el, i) => {
      const v = tagSpec.sizes[i].values;
      const l = tagSpec.sizes[i].label;
      return [
        { label: `${l} · 高度`, expected: v.height, actual: m.height(el) },
        { label: `${l} · 文字距外沿`, expected: v.paddingX, actual: m.inset(el) },
        { label: `${l} · 字号`, expected: v.fontSize, actual: m.fontSize(el) },
        { label: `${l} · 圆角`, expected: v.radius, actual: m.radius(el) },
      ];
    }),
};

/** 组件库 13 种颜色全部验证，包括合并到相近色的 arcoblue / orangered / gold / pinkpurple */
const colorCases: MeasureCase[] = [
  colorCase(
    '颜色 · 默认',
    () => (
      <Space>
        <Tag>默认</Tag>
        <Tag bordered>描边</Tag>
      </Space>
    ),
    [
      { label: '浅底', el: (r) => r.querySelectorAll('.arco-tag')[0], prop: 'backgroundColor', expected: tagSpec.variants[0].states.light.background },
      { label: '浅底', el: (r) => r.querySelectorAll('.arco-tag')[0], prop: 'color', expected: tagSpec.variants[0].states.light.text },
      { label: '描边', el: (r) => r.querySelectorAll('.arco-tag')[1], prop: 'borderTopColor', expected: tagSpec.variants[0].states.bordered.border },
    ],
  ),
  ...Object.entries(tagColorAlias).map(([arco, accent]) => {
    const s = tagSpec.variants.find((v) => v.key === accent)!.states;
    const tag = (i: number) => (r: HTMLElement) => r.querySelectorAll('.arco-tag')[i];
    return colorCase(
      `颜色 · ${arco} → ${accent}`,
      () => (
        <Space>
          <Tag color={arco}>浅底</Tag>
          <Tag color={arco} bordered>描边</Tag>
        </Space>
      ),
      [
        { label: '浅底', el: tag(0), prop: 'backgroundColor', expected: s.light.background },
        { label: '浅底', el: tag(0), prop: 'color', expected: s.light.text },
        { label: '描边', el: tag(1), prop: 'borderTopColor', expected: s.bordered.border },
      ],
    );
  }),
];

export const Measure: StoryObj = {
  name: '实测',
  render: () => <MeasurePage spec={tagSpec} cases={[sizeCase, ...colorCases]} />,
};

export const Changes: StoryObj = {
  name: '优化说明',
  render: () => <ChangesPage spec={tagSpec} />,
};

/** 分类页里展示：示例 / 规格 / 优化说明 */
export const TagDoc = () => <SpecTabs spec={tagSpec} demo={<Demo />} />;
