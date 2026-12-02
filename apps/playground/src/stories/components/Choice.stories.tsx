import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox, Radio, Space, Switch } from '@ds/react-arco';
import { checkboxSpec, switchSpec, textRoles, type TextRoleName } from '@ds/spec';
import { ChangesPage, colorCase, contrastRow, m, MeasurePage, SpecPage, statePicks, type MeasureCase } from '../../components/ComponentSpec';
import { SpecTabs } from '../../components/DemoPage';

// 规格 / 实测 / 优化说明：侧边栏隐藏（tags !dev），通过分类页的「示例 / 规格 / 优化说明」标签查看；实测页只用于回归检查
const meta: Meta = { title: 'Internal/选择类 Choice', tags: ['!dev'], excludeStories: /Doc$/ };
export default meta;

// ———————— 多选框 / 单选框 ————————

function ChoiceDemo() {
  return (
    <>
      <div className="pg-demo-row">
        <span className="pg-muted" style={{ width: 96 }}>多选框</span>
        <Checkbox>未选中</Checkbox>
        <Checkbox defaultChecked>选中</Checkbox>
        <Checkbox indeterminate>半选</Checkbox>
        <Checkbox disabled>禁用</Checkbox>
        <Checkbox disabled defaultChecked>选中禁用</Checkbox>
      </div>
      <div className="pg-demo-row">
        <span className="pg-muted" style={{ width: 96 }}>单选框</span>
        <Radio.Group defaultValue="a" options={[{ label: '选项 A', value: 'a' }, { label: '选项 B', value: 'b' }, { label: '禁用', value: 'c', disabled: true }]} />
        <Radio disabled checked>选中禁用</Radio>
      </div>
    </>
  );
}

export const CheckboxSpec: StoryObj = {
  name: '多选框 / 单选框 · 规格',
  render: () => <SpecPage spec={checkboxSpec} demo={<ChoiceDemo />} />,
};

const unchecked = checkboxSpec.variants.find((v) => v.key === 'unchecked')!.states;
const checked = checkboxSpec.variants.find((v) => v.key === 'checked')!.states;

const choiceCases: MeasureCase[] = [
  ...(['checkbox', 'radio'] as const).map((kind): MeasureCase => {
    const v = checkboxSpec.sizes.find((r) => r.size === kind)!.values;
    const C = kind === 'checkbox' ? Checkbox : Radio;
    return {
      title: `尺寸 · ${kind === 'checkbox' ? '多选框' : '单选框'}`,
      render: () => (
        <Space>
          <C>选项</C>
          <C checked>选中</C>
        </Space>
      ),
      measure: (root) => {
        const mask = root.querySelector(`.arco-${kind}-mask`)!;
        const text = root.querySelector(`.arco-${kind}-text`)!;
        const r = getComputedStyle(mask).borderTopLeftRadius;
        return [
          { label: '方框', expected: v.box, actual: m.width(mask) },
          { label: '边框宽', expected: v.border, actual: parseFloat(getComputedStyle(mask).borderTopWidth) },
          { label: '圆角', expected: v.radius === 'full' ? '50%' : v.radius, actual: r.endsWith('%') ? r : parseFloat(r) },
          { label: '字号', expected: textRoles[v.textRole as TextRoleName].size, actual: m.fontSize(text) },
          { label: '方框与文字', expected: v.gap, actual: m.gap(mask, text) },
          ...(kind === 'radio'
            ? [
                (() => {
                  // 白点是 ::after 缩放出来的：宽度 × 缩放比例
                  const checkedMask = root.querySelectorAll('.arco-radio-mask')[1];
                  const cs = getComputedStyle(checkedMask, '::after');
                  const scale = new DOMMatrix(cs.transform).a;
                  return { label: '选中白点', expected: v.dot, actual: Math.round(parseFloat(cs.width) * scale * 10) / 10 };
                })(),
              ]
            : []),
        ];
      },
    };
  }),
  ...(['checkbox', 'radio'] as const).map((kind) => {
    const C = kind === 'checkbox' ? Checkbox : Radio;
    const mask = (i: number) => (root: HTMLElement) => root.querySelectorAll(`.arco-${kind}-mask`)[i];
    const text = (i: number) => (root: HTMLElement) => root.querySelectorAll(`.arco-${kind}-text`)[i];
    // 单选框的白色内圈画在 ::after 上
    const pseudo = kind === 'radio' ? '::after' : undefined;
    const base = colorCase(
      `颜色 · ${kind === 'checkbox' ? '多选框' : '单选框'}`,
      () => (
        <Space>
          <C>未选</C>
          <C checked>选中</C>
          <C disabled>禁用</C>
          <C disabled checked>选中禁用</C>
        </Space>
      ),
      [
        { label: '未选中', el: mask(0), prop: 'borderTopColor', expected: unchecked.default.border },
        { label: '未选中', el: mask(0), prop: 'backgroundColor', expected: unchecked.default.background, pseudo },
        { label: '未选中', el: text(0), prop: 'color', expected: unchecked.default.text },
        { label: '选中', el: mask(1), prop: 'backgroundColor', expected: checked.default.background },
        { label: '禁用', el: mask(2), prop: 'borderTopColor', expected: unchecked.disabled.border },
        { label: '禁用', el: mask(2), prop: 'backgroundColor', expected: unchecked.disabled.background, pseudo },
        { label: '禁用', el: text(2), prop: 'color', expected: unchecked.disabled.text },
        { label: '选中禁用', el: mask(3), prop: 'backgroundColor', expected: checked.disabled.background },
        { label: '选中禁用', el: mask(3), prop: 'borderTopColor', expected: checked.disabled.border },
        kind === 'checkbox'
          ? { label: '选中禁用 · 勾', el: (r) => r.querySelectorAll('.arco-checkbox-mask-icon')[3], prop: 'color', expected: checked.disabled.icon }
          : { label: '选中禁用 · 圆点', el: mask(3), prop: 'backgroundColor', expected: checked.disabled.icon, pseudo: '::after' },
      ],
    );
    /** 勾 / 圆点叠在方框底色、页面背景上的对比度：可用状态 ≥ 3；禁用状态 WCAG 不要求，只要求看得见（≥ 1.5） */
    const markContrast = (root: HTMLElement, i: number, label: string, min: number) => {
      const box = root.querySelectorAll(`.arco-${kind}-mask`)[i];
      const mark =
        kind === 'checkbox'
          ? getComputedStyle(root.querySelectorAll('.arco-checkbox-mask-icon')[i]).color
          : getComputedStyle(box, '::after').backgroundColor;
      return contrastRow(label, mark, [getComputedStyle(box).backgroundColor, getComputedStyle(root).backgroundColor], min);
    };
    return {
      ...base,
      measure: (root: HTMLElement) => [...base.measure(root), markContrast(root, 1, '选中 · 勾', 3), markContrast(root, 3, '选中禁用 · 勾', 1.5)],
    };
  }),
];

export const CheckboxMeasure: StoryObj = {
  name: '多选框 / 单选框 · 实测',
  render: () => <MeasurePage spec={checkboxSpec} cases={choiceCases} note="悬停边框在浏览器里手动悬停检查。" />,
};

export const CheckboxChanges: StoryObj = {
  name: '多选框 / 单选框 · 优化说明',
  render: () => <ChangesPage spec={checkboxSpec} />,
};

// ———————— 开关 ————————

function SwitchDemo() {
  return (
    <div className="pg-demo-row">
      <Switch />
      <Switch defaultChecked />
      <Switch disabled />
      <Switch disabled defaultChecked />
      <Switch size="small" />
      <Switch size="small" defaultChecked />
    </div>
  );
}

export const SwitchSpec: StoryObj = {
  name: '开关 · 规格',
  render: () => <SpecPage spec={switchSpec} demo={<SwitchDemo />} />,
};

const off = switchSpec.variants.find((v) => v.key === 'off')!.states;
const on = switchSpec.variants.find((v) => v.key === 'on')!.states;

const switchCases: MeasureCase[] = [
  ...switchSpec.sizes.map(
    (row): MeasureCase => ({
      title: `尺寸 · ${row.label}`,
      render: () => <Switch size={row.size as 'default' | 'small'} />,
      measure: (root) => {
        const sw = root.querySelector('.arco-switch')!;
        const dot = root.querySelector('.arco-switch-dot')!;
        return [
          { label: '高度', expected: row.values.height, actual: m.height(sw) },
          { label: '宽度', expected: row.values.width, actual: m.width(sw) },
          { label: '圆点', expected: row.values.dot, actual: m.width(dot) },
          { label: '圆点边距', expected: row.values.inset, actual: Math.round(dot.getBoundingClientRect().left - sw.getBoundingClientRect().left) },
        ];
      },
    }),
  ),
  colorCase(
    '颜色',
    () => (
      <Space>
        <Switch />
        <Switch checked />
        <Switch disabled />
        <Switch disabled checked />
      </Space>
    ),
    [
      ...statePicks('关', (r) => r.querySelectorAll('.arco-switch')[0], { background: off.default.background }),
      ...statePicks('开', (r) => r.querySelectorAll('.arco-switch')[1], { background: on.default.background }),
      ...statePicks('关 · 禁用', (r) => r.querySelectorAll('.arco-switch')[2], { background: off.disabled.background, opacity: off.disabled.opacity }),
      ...statePicks('开 · 禁用', (r) => r.querySelectorAll('.arco-switch')[3], { background: on.disabled.background, opacity: on.disabled.opacity }),
      ...statePicks('圆点', (r) => r.querySelector('.arco-switch-dot'), { background: off.default.icon }),
    ],
  ),
];

export const SwitchMeasure: StoryObj = {
  name: '开关 · 实测',
  render: () => <MeasurePage spec={switchSpec} cases={switchCases} />,
};

export const SwitchChanges: StoryObj = {
  name: '开关 · 优化说明',
  render: () => <ChangesPage spec={switchSpec} />,
};

/** 分类页里展示：示例 / 规格 / 优化说明 */
export const CheckboxDoc = () => <SpecTabs spec={checkboxSpec} demo={<ChoiceDemo />} />;

/** 分类页里展示：示例 / 规格 / 优化说明 */
export const SwitchDoc = () => <SpecTabs spec={switchSpec} demo={<SwitchDemo />} />;
