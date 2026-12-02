import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, Pagination, Space, Table } from '@ds/react-arco';
import { paginationSpec } from '@ds/spec';
import { ChangesPage, colorCase, m, MeasurePage, SpecPage, type MeasureCase } from '../../components/ComponentSpec';
import { SpecTabs } from '../../components/DemoPage';

// 规格 / 实测 / 优化说明：侧边栏隐藏（tags !dev），通过分类页的「示例 / 规格 / 优化说明」标签查看；实测页只用于回归检查
const meta: Meta = { title: 'Internal/分页 Pagination', tags: ['!dev'], excludeStories: /Doc$/ };
export default meta;

const rows = (n: number) => Array.from({ length: n }, (_, i) => ({ key: String(i + 1), name: `{对象}名称 ${i + 1}`, owner: '张三' }));
const columns = [
  { title: '名称', dataIndex: 'name' },
  { title: '负责人', dataIndex: 'owner' },
];

function Demo() {
  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <Card title="表格下方（500 条，超过 10 页显示跳转）" bordered>
        <Table rowKey="key" columns={columns} data={rows(500)} />
      </Card>
      <Card title="表格下方（60 条，不显示跳转）" bordered>
        <Table rowKey="key" columns={columns} data={rows(60)} />
      </Card>
      <Card title="简洁分页（弹窗、抽屉、卡片里的小列表）" bordered>
        <Pagination simple total={50} />
      </Card>
    </Space>
  );
}

export const Spec: StoryObj = {
  name: '规格',
  render: () => <SpecPage spec={paginationSpec} demo={<Demo />} />,
};

const v = paginationSpec.sizes[0].values;
const states = (k: string) => paginationSpec.variants.find((x) => x.key === k)!.states;

const layoutCase: MeasureCase = {
  title: '尺寸与位置（表格下方）',
  render: () => <Table rowKey="key" columns={columns} data={rows(500)} />,
  measure: (root) => {
    const items = root.querySelectorAll('.arco-pagination-item');
    const pg = root.querySelector('.arco-pagination')!;
    const total = root.querySelector('.arco-pagination-total-text');
    const table = root.querySelector('.arco-table-container')!;
    const option = root.querySelector('.arco-pagination-option .arco-select-view');
    const jumper = root.querySelector('.arco-pagination-jumper-input');
    const tableBottom = table.getBoundingClientRect().bottom;
    return [
      { label: '页码高度', expected: v.height, actual: m.height(items[1]) },
      { label: '页码最小宽度', expected: v.minWidth, actual: Math.round(items[1].getBoundingClientRect().width) },
      { label: '页码间距', expected: v.gap, actual: m.gap(items[1], items[2]) },
      { label: '圆角', expected: v.radius, actual: m.radius(items[1]) },
      { label: '每页条数高度', expected: v.height, actual: option ? m.height(option) : '（未找到）' },
      { label: '跳转输入框高度', expected: v.height, actual: jumper ? m.height(jumper) : '（未找到）' },
      { label: '与表格间距', expected: v.marginTop, actual: Math.round(pg.getBoundingClientRect().top - tableBottom) },
      { label: '共 N 条在最左（距表格左缘）', expected: 0, actual: total ? Math.round(total.getBoundingClientRect().left - table.getBoundingClientRect().left) : '（未找到）' },
      { label: '页码组在最右（距表格右缘）', expected: 0, actual: Math.round(table.getBoundingClientRect().right - pg.lastElementChild!.getBoundingClientRect().right) },
      { label: '共 N 条文案', expected: '共 500 条', actual: total?.textContent ?? '' },
      { label: '默认每页', expected: 20, actual: root.querySelectorAll('tbody .arco-table-tr').length },
    ];
  },
};

const colors = colorCase('颜色', () => <Pagination total={50} defaultCurrent={2} />, [
  { label: '页码', el: (r) => r.querySelector('.arco-pagination-item:not(.arco-pagination-item-active):not(.arco-pagination-item-prev)'), prop: 'backgroundColor', expected: states('item').default.background },
  { label: '页码', el: (r) => r.querySelector('.arco-pagination-item:not(.arco-pagination-item-active):not(.arco-pagination-item-prev)'), prop: 'color', expected: states('item').default.text },
  { label: '当前页', el: (r) => r.querySelector('.arco-pagination-item-active'), prop: 'backgroundColor', expected: states('current').default.background },
  { label: '当前页', el: (r) => r.querySelector('.arco-pagination-item-active'), prop: 'color', expected: states('current').default.text },
]);

const disabledCase = colorCase('颜色 · 禁用（第 1 页的「上一页」）', () => <Pagination total={50} />, [
  { label: '上一页', el: (r) => r.querySelector('.arco-pagination-item-prev'), prop: 'color', expected: states('item').disabled.text },
]);

export const Measure: StoryObj = {
  name: '实测',
  render: () => <MeasurePage spec={paginationSpec} cases={[layoutCase, colors, disabledCase]} note=" 悬停需要真实鼠标，单独手动量。" />,
};

export const Changes: StoryObj = {
  name: '优化说明',
  render: () => <ChangesPage spec={paginationSpec} />,
};

/** 分类页里展示：示例 / 规格 / 优化说明 */
export const PaginationDoc = () => <SpecTabs spec={paginationSpec} demo={<Demo />} />;
