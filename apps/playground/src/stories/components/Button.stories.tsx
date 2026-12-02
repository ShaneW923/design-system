import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Space } from '@ds/react-arco';
import { IconDelete, IconPlus } from '@ds/react-arco/icon';
import { buttonSpec, controlSizeOrder, textRoles, type ControlSize, type TextRoleName } from '@ds/spec';
import { ChangesPage, colorCase, m, MeasurePage, SpecPage, statePicks, type MeasureCase } from '../../components/ComponentSpec';
import { SpecTabs } from '../../components/DemoPage';

// 规格 / 实测 / 优化说明：侧边栏隐藏（tags !dev），通过分类页的「示例 / 规格 / 优化说明」标签查看；实测页只用于回归检查
const meta: Meta = { title: 'Internal/按钮 Button', tags: ['!dev'], excludeStories: /Doc$/ };
export default meta;

type ArcoType = 'primary' | 'secondary' | 'outline' | 'dashed' | 'text';
const typeOf: Record<string, { type: ArcoType; status?: 'danger' }> = {
  primary: { type: 'primary' },
  secondary: { type: 'secondary' },
  outline: { type: 'outline' },
  dashed: { type: 'dashed' },
  text: { type: 'text' },
  danger: { type: 'primary', status: 'danger' },
};

function Demo() {
  return (
    <>
      {buttonSpec.variants.map((v) => (
        <div className="pg-demo-row" key={v.key}>
          <span className="pg-muted" style={{ width: 96 }}>{v.label}</span>
          {controlSizeOrder.map((s) => (
            <Button key={s} size={s} {...typeOf[v.key]}>
              按钮
            </Button>
          ))}
          <Button {...typeOf[v.key]} icon={v.key === 'danger' ? <IconDelete /> : <IconPlus />}>
            带图标
          </Button>
          <Button {...typeOf[v.key]} disabled>
            禁用
          </Button>
        </div>
      ))}
    </>
  );
}

export const Spec: StoryObj = {
  name: '规格',
  render: () => <SpecPage spec={buttonSpec} demo={<Demo />} />,
};

const sizeCases: MeasureCase[] = buttonSpec.sizes.map((row) => {
  const v = row.values;
  return {
    title: `尺寸 · ${row.label}（${row.size}）`,
    render: () => (
      <Space>
        <Button size={row.size as ControlSize} type="secondary">按钮</Button>
        <Button size={row.size as ControlSize} type="secondary" icon={<IconPlus />}>新建</Button>
        <Button size={row.size as ControlSize} type="secondary" icon={<IconPlus />} />
      </Space>
    ),
    measure: (root) => {
      const [plain, withIcon, iconOnly] = Array.from(root.querySelectorAll('.arco-btn'));
      const svg = withIcon.querySelector('svg')!;
      const span = withIcon.querySelector('span')!;
      const role = textRoles[v.textRole as TextRoleName];
      return [
        { label: '高度', expected: v.height, actual: m.height(plain) },
        { label: '左右内边距（含边框）', expected: v.paddingX, actual: m.inset(plain) },
        { label: '字号', expected: role.size, actual: m.fontSize(plain) },
        { label: '图标', expected: v.iconSize, actual: m.width(svg) },
        { label: '图标与文字间距', expected: v.iconGap, actual: m.gap(svg, span) },
        { label: '圆角', expected: v.radius, actual: m.radius(plain) },
        { label: '仅图标宽度', expected: v.iconOnly, actual: m.width(iconOnly) },
      ];
    },
  };
});

const colorCases: MeasureCase[] = buttonSpec.variants.map((variant) => {
  const t = typeOf[variant.key];
  const btn = (i: number) => (root: HTMLElement) => root.querySelectorAll('.arco-btn')[i];
  return colorCase(
    `颜色 · ${variant.label}`,
    () => (
      <Space>
        <Button {...t}>默认</Button>
        <Button {...t} disabled>禁用</Button>
      </Space>
    ),
    [...statePicks('默认', btn(0), variant.states.default), ...statePicks('禁用', btn(1), variant.states.disabled)],
  );
});

export const Measure: StoryObj = {
  name: '实测',
  render: () => (
    <MeasurePage
      spec={buttonSpec}
      cases={[...sizeCases, ...colorCases]}
      note="颜色只自动比对默认和禁用；悬停、按下在浏览器里手动悬停 / 按住检查。"
    />
  ),
};

export const Changes: StoryObj = {
  name: '优化说明',
  render: () => <ChangesPage spec={buttonSpec} />,
};

/** 分类页里展示：示例 / 规格 / 优化说明 */
export const ButtonDoc = () => <SpecTabs spec={buttonSpec} demo={<Demo />} />;
