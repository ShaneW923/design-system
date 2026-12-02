import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, Button, Card, Space, Table, Tag } from '@ds/react-arco';
import { tableDensities, tableDensityOrder, tableSpec, type TableDensity } from '@ds/spec';
import { ChangesPage, colorCase, MeasurePage, SpecPage, type MeasureCase, type MeasureRow } from '../../components/ComponentSpec';
import { SpecTabs } from '../../components/DemoPage';

// 规格 / 实测 / 优化说明：侧边栏隐藏（tags !dev），通过分类页的「示例 / 规格 / 优化说明」标签查看；实测页只用于回归检查
const meta: Meta = { title: 'Internal/表格 Table', tags: ['!dev'], excludeStories: /Doc$/ };
export default meta;

interface Row {
  key: string;
  name: string;
  status: [string, string];
  owner: string;
  amount: number;
  note?: string;
}

const data: Row[] = [
  { key: '1', name: '{对象}名称一', status: ['进行中', 'arcoblue'], owner: '张三', amount: 12345.6, note: '备注内容' },
  { key: '2', name: '{对象}名称二', status: ['已完成', 'green'], owner: '李四', amount: 980 },
  { key: '3', name: '{对象}名称三', status: ['异常', 'red'], owner: '王五', amount: 1200000 },
  { key: '4', name: '{对象}名称四', status: ['待处理', 'orange'], owner: '赵六', amount: 56.5, note: '' },
];

const money = (n: number) => `¥${n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const columns = [
  { title: '名称', dataIndex: 'name', ellipsis: true },
  {
    title: '状态',
    dataIndex: 'status',
    render: (s: Row['status']) => (
      <Tag size="small" color={s[1]}>
        {s[0]}
      </Tag>
    ),
  },
  {
    title: '负责人',
    dataIndex: 'owner',
    render: (o: string) => (
      <Space size={6}>
        <Avatar size={20}>{o.slice(0, 1)}</Avatar>
        {o}
      </Space>
    ),
  },
  { title: '金额', dataIndex: 'amount', align: 'right' as const, sorter: (a: Row, b: Row) => a.amount - b.amount, render: money },
  { title: '备注', dataIndex: 'note' },
  {
    title: '操作',
    dataIndex: 'op',
    fixed: 'right' as const,
    width: 160,
    render: () => (
      <Space size={4}>
        <Button type="text" size="mini">编辑</Button>
        <Button type="text" size="mini">复制</Button>
        <Button type="text" size="mini">更多</Button>
      </Space>
    ),
  },
];

function Demo() {
  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      {tableDensityOrder.map((d) => (
        <Card key={d} title={`${tableDensities[d].label} · 行高 ${tableDensities[d].rowHeight}`} bordered>
          <Table density={d} rowKey="key" columns={columns} data={data} pagination={false} scroll={{ x: 960 }} rowSelection={{ type: 'checkbox', selectedRowKeys: ['2'] }} />
        </Card>
      ))}
      <Card title="斑马纹（宽表）" bordered>
        <Table rowKey="key" stripe columns={columns} data={data} pagination={false} scroll={{ x: 960 }} />
      </Card>
      <Card title="横线 + 竖线（交叉对比）" bordered>
        <Table rowKey="key" border={{ cell: true }} columns={columns} data={data} pagination={false} scroll={{ x: 960 }} />
      </Card>
    </Space>
  );
}

export const Spec: StoryObj = {
  name: '规格',
  render: () => <SpecPage spec={tableSpec} demo={<Demo />} />,
};

// —— 实测 ——
const rect = (el: Element | null) => (el ? Math.round(el.getBoundingClientRect().height * 100) / 100 : '（未找到）');
const css = (el: Element | null, p: keyof CSSStyleDeclaration) => (el ? String(getComputedStyle(el)[p]) : '（未找到）');
const pxNum = (v: string) => Math.round(parseFloat(v) * 100) / 100;

const smallCols = columns.slice(0, 4);

const densityCase = (d: TableDensity): MeasureCase => ({
  title: `尺寸 · ${tableDensities[d].label}`,
  render: () => <Table density={d} rowKey="key" columns={smallCols} data={data.slice(0, 2)} pagination={false} scroll={{ x: 560 }} />,
  measure: (root): MeasureRow[] => {
    const v = tableDensities[d];
    const th = root.querySelector('.arco-table-th');
    const tr = root.querySelector('tbody .arco-table-tr');
    const td = root.querySelector('tbody .arco-table-td');
    const thItem = root.querySelector('.arco-table-th-item');
    return [
      { label: '表头行高', expected: v.rowHeight, actual: rect(th) },
      { label: '内容行高', expected: v.rowHeight, actual: rect(tr) },
      { label: '表头左内边距', expected: v.paddingX, actual: thItem ? pxNum(css(thItem, 'paddingLeft')) : '—' },
      { label: '单元格左内边距', expected: v.paddingX, actual: td ? pxNum(css(td, 'paddingLeft')) : '—' },
      { label: '字号', expected: d === 'compact' ? 13 : 14, actual: td ? pxNum(css(td, 'fontSize')) : '—' },
      { label: '行高（文字）', expected: v.lineHeight, actual: td ? pxNum(css(td, 'lineHeight')) : '—' },
    ];
  },
});

const variant = (k: string) => tableSpec.variants.find((v) => v.key === k)!.states;

const colorCases: MeasureCase[] = [
  colorCase(
    '颜色 · 表头与内容',
    () => <Table rowKey="key" columns={smallCols} data={data.slice(0, 2)} pagination={false} />,
    [
      { label: '表头', el: (r) => r.querySelector('.arco-table-th'), prop: 'backgroundColor', expected: variant('header').default.background },
      { label: '表头', el: (r) => r.querySelector('.arco-table-th'), prop: 'color', expected: variant('header').default.text },
      { label: '表头', el: (r) => r.querySelector('.arco-table-th'), prop: 'borderBottomColor', expected: variant('header').default.border },
      { label: '内容', el: (r) => r.querySelector('tbody .arco-table-td'), prop: 'backgroundColor', expected: variant('row').default.background },
      { label: '内容', el: (r) => r.querySelector('tbody .arco-table-td'), prop: 'color', expected: variant('row').default.text },
      { label: '内容', el: (r) => r.querySelector('tbody .arco-table-td'), prop: 'borderBottomColor', expected: variant('row').default.border },
    ],
  ),
  {
    title: '外框（默认无）',
    render: () => <Table rowKey="key" columns={smallCols} data={data.slice(0, 1)} pagination={false} />,
    measure: (root) => {
      const c = root.querySelector('.arco-table-container');
      return [
        { label: '外框上边', expected: '0px', actual: css(c, 'borderTopWidth') },
        { label: '外框右边', expected: '0px', actual: css(c, 'borderRightWidth') },
      ];
    },
  },
  colorCase(
    '颜色 · 勾选的行',
    () => <Table rowKey="key" columns={smallCols} data={data.slice(0, 2)} pagination={false} rowSelection={{ type: 'checkbox', selectedRowKeys: ['1'] }} />,
    [{ label: '勾选行', el: (r) => r.querySelector('tbody .arco-table-row-checked .arco-table-td:nth-child(2)'), prop: 'backgroundColor', expected: variant('checked').default.background }],
  ),
  colorCase(
    '颜色 · 斑马纹',
    () => <Table rowKey="key" stripe columns={smallCols} data={data.slice(0, 2)} pagination={false} />,
    [
      { label: '偶数行', el: (r) => r.querySelectorAll('tbody .arco-table-tr')[1]?.querySelector('.arco-table-td') ?? null, prop: 'backgroundColor', expected: variant('stripe').default.background },
    ],
  ),
  colorCase(
    '颜色 · 展开内容',
    () => (
      <Table rowKey="key" columns={smallCols} data={data.slice(0, 1)} pagination={false} expandedRowRender={() => '展开内容'} defaultExpandedRowKeys={['1']} />
    ),
    [{ label: '展开区', el: (r) => r.querySelector('.arco-table-expand-content .arco-table-td'), prop: 'backgroundColor', expected: variant('expand').default.background }],
  ),
  colorCase(
    '颜色 · 排序列（不改底色）',
    () => (
      <Table
        rowKey="key"
        columns={smallCols.map((c) => (c.dataIndex === 'amount' ? { ...c, defaultSortOrder: 'ascend' as const } : c))}
        data={data.slice(0, 2)}
        pagination={false}
      />
    ),
    [
      { label: '排序列表头', el: (r) => r.querySelector('.arco-table-th.arco-table-col-sorted'), prop: 'backgroundColor', expected: variant('header').default.background },
      { label: '排序列内容', el: (r) => r.querySelector('.arco-table-td.arco-table-col-sorted'), prop: 'backgroundColor', expected: variant('row').default.background },
    ],
  ),
];

export const Measure: StoryObj = {
  name: '实测',
  render: () => (
    <MeasurePage
      spec={tableSpec}
      cases={[...tableDensityOrder.map(densityCase), ...colorCases]}
      note=" 悬停（普通行、勾选行、斑马纹行）需要真实鼠标，单独手动量。"
    />
  ),
};

export const Changes: StoryObj = {
  name: '优化说明',
  render: () => <ChangesPage spec={tableSpec} />,
};

/** 分类页里展示：示例 / 规格 / 优化说明 */
export const TableDoc = () => <SpecTabs spec={tableSpec} demo={<Demo />} />;
