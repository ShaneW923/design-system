import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker, Input, InputNumber, Select, Space } from '@ds/react-arco';
import { controlSizeOrder, fieldSpec, textRoles, type ControlSize, type TextRoleName } from '@ds/spec';
import { ChangesPage, colorCase, m, MeasurePage, resolveColor, SpecPage, statePicks, type MeasureCase } from '../../components/ComponentSpec';
import { SpecTabs } from '../../components/DemoPage';

// 规格 / 实测 / 优化说明：侧边栏隐藏（tags !dev），通过分类页的「示例 / 规格 / 优化说明」标签查看；实测页只用于回归检查
const meta: Meta = { title: 'Internal/输入类 Field', tags: ['!dev'], excludeStories: /Doc$/ };
export default meta;

const options = ['北京', '上海', '广州'].map((v) => ({ label: v, value: v }));

function Demo() {
  return (
    <>
      {controlSizeOrder.map((s) => (
        <div className="pg-demo-row" key={s}>
          <span className="pg-muted" style={{ width: 96 }}>{s}</span>
          <Input size={s} placeholder="请输入名称" style={{ width: 180 }} />
          <Select size={s} placeholder="请选择城市" options={options} style={{ width: 160 }} />
          <InputNumber size={s} placeholder="数量" style={{ width: 120 }} />
          <DatePicker size={s} style={{ width: 180 }} />
        </div>
      ))}
      <div className="pg-demo-row">
        <span className="pg-muted" style={{ width: 96 }}>状态</span>
        <Input placeholder="禁用" disabled style={{ width: 180 }} />
        <Input defaultValue="校验错误" status="error" style={{ width: 180 }} />
        <Input defaultValue="校验警告" status="warning" style={{ width: 180 }} />
        <Input.TextArea placeholder="多行文本" style={{ width: 240 }} />
      </div>
    </>
  );
}

export const Spec: StoryObj = {
  name: '规格',
  render: () => <SpecPage spec={fieldSpec} demo={<Demo />} />,
};

/** 每档：四种控件分别量高度、文字距外沿、圆角、字号 */
const sizeCases: MeasureCase[] = fieldSpec.sizes.map((row) => {
  const v = row.values;
  const s = row.size as ControlSize;
  const role = textRoles[v.textRole as TextRoleName];
  return {
    title: `尺寸 · ${row.label}（${row.size}）`,
    render: () => (
      <Space wrap>
        <Input size={s} placeholder="输入框" style={{ width: 120 }} />
        <Select size={s} placeholder="选择器" options={options} style={{ width: 120 }} />
        <InputNumber size={s} placeholder="数字" style={{ width: 120 }} />
        <DatePicker size={s} style={{ width: 160 }} />
      </Space>
    ),
    measure: (root) => {
      const boxes: [string, Element, Element][] = [];
      const input = root.querySelector('input.arco-input')!;
      boxes.push(['输入框', input, input]);
      const sel = root.querySelector('.arco-select-view')!;
      boxes.push(['选择器', sel, sel.querySelector('input')!]);
      const num = root.querySelector('.arco-input-number .arco-input-inner-wrapper')!;
      boxes.push(['数字输入框', num, num.querySelector('input')!]);
      const picker = root.querySelector('.arco-picker')!;
      boxes.push(['日期选择器', picker, picker.querySelector('input')!]);
      return boxes.flatMap(([name, box, text]) => [
        { label: `${name} · 高度`, expected: v.height, actual: m.height(box) },
        { label: `${name} · 文字距外沿`, expected: v.paddingX, actual: box === text ? m.inset(box) : m.offset(box, text) },
        { label: `${name} · 字号`, expected: role.size, actual: m.fontSize(text) },
        { label: `${name} · 圆角`, expected: v.radius, actual: m.radius(box) },
      ]);
    },
  };
});

const normal = fieldSpec.variants.find((x) => x.key === 'normal')!.states;
const placeholder = fieldSpec.variants.find((x) => x.key === 'placeholder')!.states;
const error = fieldSpec.variants.find((x) => x.key === 'error')!.states;
const warning = fieldSpec.variants.find((x) => x.key === 'warning')!.states;

const colorCases: MeasureCase[] = [
  colorCase(
    '颜色 · 常规 / 禁用',
    () => (
      <Space>
        <Input defaultValue="内容" style={{ width: 120 }} />
        <Input defaultValue="禁用" disabled style={{ width: 120 }} />
      </Space>
    ),
    [
      ...statePicks('默认', (r) => r.querySelectorAll('input')[0], normal.default),
      ...statePicks('禁用', (r) => r.querySelectorAll('input')[1], normal.disabled),
    ],
  ),
  colorCase(
    '颜色 · 校验错误 / 警告（选择器）',
    () => (
      <Space>
        <Select status="error" placeholder="错误" options={options} style={{ width: 120 }} />
        <Select status="warning" placeholder="警告" options={options} style={{ width: 120 }} />
      </Space>
    ),
    [
      ...statePicks('错误', (r) => r.querySelectorAll('.arco-select-view')[0], { ...error.default, text: undefined }),
      ...statePicks('警告', (r) => r.querySelectorAll('.arco-select-view')[1], { ...warning.default, text: undefined }),
    ],
  ),
  {
    title: '颜色 · 占位符',
    render: () => (
      <Space>
        <Input placeholder="输入框" style={{ width: 120 }} />
        <Select placeholder="选择器占位" options={options} style={{ width: 120 }} />
        <DatePicker style={{ width: 160 }} />
      </Space>
    ),
    measure: (root) => {
      const ph = resolveColor(root, placeholder.default.text!);
      const placeholderOf = (sel: string) => getComputedStyle(root.querySelector(sel)!, '::placeholder').color;
      return [
        { label: '输入框 · 占位符', expected: ph, actual: placeholderOf('input.arco-input') },
        { label: '选择器 · 占位符', expected: ph, actual: placeholderOf('.arco-select-view input') },
        { label: '日期选择器 · 占位符', expected: ph, actual: placeholderOf('.arco-picker input') },
      ];
    },
  },
];

export const Measure: StoryObj = {
  name: '实测',
  render: () => <MeasurePage spec={fieldSpec} cases={[...sizeCases, ...colorCases]} note="悬停、聚焦态需要真实的鼠标 / 键盘操作，在浏览器里手动检查（结果记在优化说明）。" />,
};

export const Changes: StoryObj = {
  name: '优化说明',
  render: () => <ChangesPage spec={fieldSpec} />,
};

/** 分类页里展示：示例 / 规格 / 优化说明 */
export const FieldDoc = () => <SpecTabs spec={fieldSpec} demo={<Demo />} />;
