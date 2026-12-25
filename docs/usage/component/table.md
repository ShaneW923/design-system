# 表格 Table

浏览、排序和选择多行数据

- 看效果：https://shanew923.github.io/design-system/#/component/table
- 尺寸、颜色和改动：[table.md](../../components/table.md)

## 引用

```tsx
import { Avatar, Space, Table, Tag } from '@ds/react-arco';
```

## 适用

- 多条记录需要按相同字段比较、排序或批量操作时用表格，列对齐便于逐项核对。

## 不适用

- 按顺序浏览摘要时用列表，容纳不同长度的内容。
- 每个项目有独立封面和操作时用卡片，强调单个对象。

## 示例

### 基本用法

对照项目负责人、状态和截止日期，点击「进度」表头可以排序。

```tsx
import { Avatar, Space, Table, Tag, type TableProps } from '@ds/react-arco';

const data = [
  { key: '1', name: '客户管理', owner: '陈晨', status: '进行中', due: '2026-12-25', progress: 80 },
  { key: '2', name: '订单中心', owner: '林宁', status: '已完成', due: '2026-12-18', progress: 100 },
  { key: '3', name: '库存盘点', owner: '周航', status: '进行中', due: '2026-12-30', progress: 45 },
  { key: '4', name: '销售报表', owner: '李晴', status: '待开始', due: '2027-01-08', progress: 0 },
];

const columns: TableProps<(typeof data)[number]>['columns'] = [
  { title: '项目名称', dataIndex: 'name' },
  {
    title: '负责人',
    dataIndex: 'owner',
    render: (name: string) => (
      <Space size={6}>
        <Avatar size={20}>{name[0]}</Avatar>
        {name}
      </Space>
    ),
  },
  {
    title: '状态',
    dataIndex: 'status',
    render: (status: string) => (
      <Tag size="small" color={status === '已完成' ? 'green' : status === '进行中' ? 'blue' : undefined}>
        {status}
      </Tag>
    ),
  },
  { title: '截止日期', dataIndex: 'due', width: 116 },
  {
    title: '进度',
    dataIndex: 'progress',
    align: 'right',
    sorter: (a, b) => a.progress - b.progress,
    render: (value: number) => value + '%',
  },
];

export default function Example() {
  return (
    <Table columns={columns} data={data} pagination={false} scroll={{ x: 448 }} style={{ width: '100%' }} />
  );
}
```

### 密度

紧凑 · 38px

```tsx
<Table density="compact" columns={[{"title":"模块","dataIndex":"name"},{"title":"任务","dataIndex":"total","align":"right"},{"title":"完成","dataIndex":"done","align":"right"}]} data={[{"key":1,"name":"客户","total":20,"done":16},{"key":2,"name":"订单","total":32,"done":32},{"key":3,"name":"库存","total":40,"done":18}]} pagination={false} />
```

适中 · 46px

```tsx
<Table density="default" columns={[{"title":"模块","dataIndex":"name"},{"title":"任务","dataIndex":"total","align":"right"},{"title":"完成","dataIndex":"done","align":"right"}]} data={[{"key":1,"name":"客户","total":20,"done":16},{"key":2,"name":"订单","total":32,"done":32},{"key":3,"name":"库存","total":40,"done":18}]} pagination={false} />
```

宽松 · 54px

```tsx
<Table density="loose" columns={[{"title":"模块","dataIndex":"name"},{"title":"任务","dataIndex":"total","align":"right"},{"title":"完成","dataIndex":"done","align":"right"}]} data={[{"key":1,"name":"客户","total":20,"done":16},{"key":2,"name":"订单","total":32,"done":32},{"key":3,"name":"库存","total":40,"done":18}]} pagination={false} />
```

### 行选择

```tsx
const tableData = [
  { key: '1', name: '客户管理', status: '进行中', owner: '张三', amount: 12345.6 },
  { key: '2', name: '订单中心', status: '已完成', owner: '李四', amount: 980 },
  { key: '3', name: '库存盘点', status: '待处理', owner: '王五', amount: 5600 },
];

const tableColumns = [
  { title: '名称', dataIndex: 'name', width: 180 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 120,
    render: (status: string) => (
      <Tag size="small" color={status === '已完成' ? 'green' : status === '待处理' ? 'orange' : 'arcoblue'}>
        {status}
      </Tag>
    ),
  },
  { title: '负责人', dataIndex: 'owner', width: 120 },
  {
    title: '金额',
    dataIndex: 'amount',
    width: 160,
    align: 'right' as const,
    sorter: (a: (typeof tableData)[number], b: (typeof tableData)[number]) => a.amount - b.amount,
    render: (amount: number) => `¥${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}`,
  },
];

<Table
  columns={tableColumns}
  data={tableData}
  pagination={false}
  rowSelection={{ type: 'checkbox' }}
/>
```

### 斑马纹

```tsx
const tableData = [
  { key: '1', name: '客户管理', status: '进行中', owner: '张三', amount: 12345.6 },
  { key: '2', name: '订单中心', status: '已完成', owner: '李四', amount: 980 },
  { key: '3', name: '库存盘点', status: '待处理', owner: '王五', amount: 5600 },
];

const tableColumns = [
  { title: '名称', dataIndex: 'name', width: 180 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 120,
    render: (status: string) => (
      <Tag size="small" color={status === '已完成' ? 'green' : status === '待处理' ? 'orange' : 'arcoblue'}>
        {status}
      </Tag>
    ),
  },
  { title: '负责人', dataIndex: 'owner', width: 120 },
  {
    title: '金额',
    dataIndex: 'amount',
    width: 160,
    align: 'right' as const,
    sorter: (a: (typeof tableData)[number], b: (typeof tableData)[number]) => a.amount - b.amount,
    render: (amount: number) => `¥${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}`,
  },
];

<Table stripe columns={tableColumns} data={tableData} pagination={false} />
```

### 单元格分割线

```tsx
const tableData = [
  { key: '1', name: '客户管理', status: '进行中', owner: '张三', amount: 12345.6 },
  { key: '2', name: '订单中心', status: '已完成', owner: '李四', amount: 980 },
  { key: '3', name: '库存盘点', status: '待处理', owner: '王五', amount: 5600 },
];

const tableColumns = [
  { title: '名称', dataIndex: 'name', width: 180 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 120,
    render: (status: string) => (
      <Tag size="small" color={status === '已完成' ? 'green' : status === '待处理' ? 'orange' : 'arcoblue'}>
        {status}
      </Tag>
    ),
  },
  { title: '负责人', dataIndex: 'owner', width: 120 },
  {
    title: '金额',
    dataIndex: 'amount',
    width: 160,
    align: 'right' as const,
    sorter: (a: (typeof tableData)[number], b: (typeof tableData)[number]) => a.amount - b.amount,
    render: (amount: number) => `¥${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}`,
  },
];

<Table border={{ cell: true }} columns={tableColumns} data={tableData} pagination={false} />
```

### 固定列

```tsx
import { Button, Table, Tag } from '@ds/react-arco';

const tableData = [
  { key: '1', name: '客户管理', status: '进行中', owner: '张三', amount: 12345.6 },
  { key: '2', name: '订单中心', status: '已完成', owner: '李四', amount: 980 },
  { key: '3', name: '库存盘点', status: '待处理', owner: '王五', amount: 5600 },
];

const tableColumns = [
  { title: '名称', dataIndex: 'name', width: 180 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 120,
    render: (status: string) => (
      <Tag size="small" color={status === '已完成' ? 'green' : status === '待处理' ? 'orange' : 'arcoblue'}>
        {status}
      </Tag>
    ),
  },
  { title: '负责人', dataIndex: 'owner', width: 120 },
  {
    title: '金额',
    dataIndex: 'amount',
    width: 160,
    align: 'right' as const,
    sorter: (a: (typeof tableData)[number], b: (typeof tableData)[number]) => a.amount - b.amount,
    render: (amount: number) => `¥${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}`,
  },
];

<Table
  columns={[
    { ...tableColumns[0], fixed: 'left' },
    ...tableColumns.slice(1),
    { title: '备注', dataIndex: 'note', width: 300 },
    {
      title: '操作',
      fixed: 'right',
      width: 100,
      render: () => (
        <Button type="text" size="mini">
          编辑
        </Button>
      ),
    },
  ]}
  data={tableData}
  scroll={{ x: 1000 }}
  pagination={false}
/>
```

## 属性

### Table

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `tableLayoutFixed` | `boolean` | - | 表格的 `table-layout` 属性设置为 `fixed`，设置为 `fixed` 后，表格的宽度不会被内容撑开超出 100%。 |
| `rowKey` | `React.Key \| ((record: T) => React.Key)` | `key` | 表格行 key 的取值字段 |
| `columns` | `ColumnProps<T>[]` | - | 列描述数据对象的数组 |
| `components` | `ComponentsProps` | - | 覆盖原生表格标签 |
| `data` | `T[]` | - | 表格数据 |
| `border` | `boolean \| { wrapper?: boolean; headerCell?: boolean; bodyCell?: boolean; cell?: boolean; }` | `false` | 边框设置 |
| `borderCell` | `boolean` | - | 是否显示单元格边框，作用等同于 `border={{ cell: true }}` |
| `hover` | `boolean` | `true` | 是否开启鼠标悬浮效果 |
| `defaultExpandAllRows` | `boolean` | - | 默认展开所有可展开的行 |
| `expandedRowKeys` | `(string \| number)[]` | - | 展开的行（受控） |
| `defaultExpandedRowKeys` | `(string \| number)[]` | - | 默认展开的行 |
| `expandedRowRender` | `(record: T, index: number) => ReactNode` | - | 点击展开额外的行，渲染函数。返回值为 `null` 时，不会渲染展开按钮 |
| `expandProps` | `ExpandProps<T>` | - | 自定义展开/关闭列的图标，宽度，标题，具体用法看这个例子 |
| `onExpand` | `(record: T, expanded: boolean) => void` | - | 点击展开的回调 |
| `onExpandedRowsChange` | `(expandedRows: (string \| number)[]) => void` | - | 点击展开时触发，参数为展开行数组 |
| `loading` | `boolean \| SpinProps` | - | 表格是否在加载中 |
| `noDataElement` | `string \| ReactNode` | `<Empty />` | 没有数据的时候显示的元素 |
| `showHeader` | `boolean` | `true` | 是否显示表头 |
| `showSorterTooltip` | `boolean \| TooltipProps` | `true` | 表头是否显示下一次排序的 tooltip 提示。可以设置对象，可以传 `Tooltip` 组件的所有参数。 |
| `stripe` | `boolean` | - | 是否开启斑马纹 |
| `size` | `default \| middle \| small \| mini` | - | 表格尺寸，分为 默认，`默认` `中` `小` `迷你` 四个尺寸 |
| `onChange` | `(pagination: PaginationProps, sorter: SorterInfo \| SorterInfo[], filters: Partial<Record<keyof T, string[]>>, extra: { currentData: T[]; currentAllData: T[]; action: 'paginate' \| 'sort' \| 'filter'; }) => void` | - | 分页、排序、筛选时的回调 |
| `pagination` | `PaginationProps \| boolean` | - | 分页器设置，参考Pagination组件，设置 `false` 不展示分页 |
| `renderPagination` | `(paginationNode?: ReactNode) => ReactNode` | - | 自定义分页渲染。 |
| `scroll` | `{ x?: number \| string \| boolean; y?: number \| string \| boolean; }` | - | 设置x轴或y轴的滚动。`x` 设置为 `true`，会给 table 添加 `table-layout: fixed` 以及给父元素添加 `overflow: auto`。 `y` 设置为 `true`，表头和表身会分离，放在两个 table 中 |
| `rowClassName` | `(record: T, index: number) => string` | - | 表格行的类名 |
| `rowSelection` | `RowSelectionProps<T>` | - | 设置表格行是否可选，选中事件等。配置项 |
| `onHeaderRow` | `(columns: ColumnProps<T>[], index: number) => RowCallbackProps` | - | 设置表头行单元格的各项事件回调 |
| `onRow` | `(record: T, index: number) => RowCallbackProps` | - | 设置表格行的各项事件回调 |
| `prefixCls` | `string` | - | 样式类名前缀。 |
| `placeholder` | `ReactNode` | `-` | 当单元格内容为空时，显示占位符，优先级低于 `column.placeholder`。 |
| `pagePosition` | `br \| bl \| tr \| tl \| topCenter \| bottomCenter` | `br` | 设置分页器的位置，有六个方位 `右下` `左下` `右上` `左上` `上中` `下中` |
| `childrenColumnName` | `string` | `children` | 树形数据在 `data` 中的字段名，默认是 `children` |
| `indentSize` | `number` | `15` | 树形数据每个层级向左偏移的像素 |
| `footer` | `(currentPageDate: any) => ReactNode` | - | 表格尾部 |
| `virtualized` | `boolean` | - | 表格开启虚拟滚动，用于处理大数据场景。( 注意：虚拟滚动会自动关闭对树形数据的支持 ) |
| `virtualListProps` | `AvailableVirtualListProps` | - | 用于配置虚拟滚动。 |
| `summary` | `(currentData?: T[]) => ReactNode` | - | 总结栏 |
| `density` | `default \| compact \| loose` | `default` | 表格密度（规范 · 表格）：紧凑 38 / 适中 46（默认）/ 宽松 54。 也可以直接用组件库的 size：small、mini → 紧凑，default、middle → 适中。 |

### Table.columns

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 列的类名 |
| `align` | `left \| center \| right` | `left` | 设置列的对齐方式 |
| `ellipsis` | `boolean` | - | 单元格内容超出长度后，是否自动省略，显示 `...`。设置这个属性后，table 的 `table-layout` 将自动变成 `fixed`。 |
| `headerCellStyle` | `CSSProperties` | - | 表头单元格自定义样式 |
| `bodyCellStyle` | `CSSProperties` | - | 表身单元格自定义样式 |
| `cellStyle` | `CSSProperties` | - | 单元格样式。 |
| `title`（必填） | `React.ReactNode` | - | 列标题 |
| `width` | `number \| string` | - | 列宽度 |
| `dataIndex` | `string` | - | 列数据在数据项中对应的 `key`，用于取值显示，支持 `a[0].b.c[1]` 的嵌套写法， 详情看 [lodash.get](https://www.npmjs.com/package/lodash.get)。 |
| `key` | `string \| number` | - | React的 key值，如果不指定，默认取 `dataIndex` 的值 |
| `render` | `(col: any, item: T, index: number) => any` | - | 自定义单元格显示的内容 |
| `placeholder` | `ReactNode` | - | 当单元格内容为空时，显示占位符，优先级低于 `render`。 |
| `sorter` | `SorterFn \| boolean \| { compare?: SorterFn; multiple?: number; }` | - | 排序函数，如果想要服务端排序或者添加更多自定义操作，设置为true，利用`onChange`函数进行自定义排序 |
| `filters` | `{ text?: ReactNode; value?: any; [key: string]: any; }[]` | `[]` | 筛选项，需要配合 `onFilter` 或者 `onChange` 使用 |
| `defaultFilters` | `string[]` | - | 默认筛选条件 |
| `defaultSortOrder` | `ascend \| descend` | - | 默认排序方式 |
| `filteredValue` | `string[]` | - | 筛选的受控属性，值为筛选的 value 数组 |
| `sortOrder` | `ascend \| descend` | - | 排序的受控属性，可以控制列的排序，可设置为 `ascend` `descend` |
| `sortDirections` | `Array<'ascend' \| 'descend'>` | `['ascend','descend']` | 支持的排序方式。 |
| `filterMultiple` | `boolean` | `true` | 是否可以筛选多项 |
| `filterIcon` | `ReactNode` | - | 自定义筛选图标。 |
| `filterDropdown` | `(props: { filterKeys?: string[]; setFilterKeys?: (filterKeys: string[], callback?: Function) => void; confirm?: Function; }) => ReactNode` | - | 自定义筛选框。 |
| `filterDropdownProps` | `{ triggerProps?: TriggerProps; }` | - | 配置筛选弹出框的一些属性。 |
| `onFilterDropdownVisibleChange` | `(visible: boolean) => void` | - | 筛选框打开关闭的回调 |
| `onFilter` | `(value: any, row: any) => any` | - | 筛选函数，配合`filters` |
| `fixed` | `left \| right` | - | 固定头和列到左边或者右边 |
| `onHeaderCell` | `(column: any, index: any) => RowCallbackProps` | - | 设置头部单元格的各项事件回调 |
| `onCell` | `(record: any, index: any) => RowCallbackProps` | - | 设置表身单元格的各项事件回调 |
| `children` | `ColumnProps<T>[]` | - | 组件内显示的内容。 |
| `rowSpan` | `number` | - | 跨行数量。 |
| `colSpan` | `number` | - | 跨列数量。 |
| `headerCellProps` | `RowCallbackProps` | - | 表头单元格属性。 |
| `editable` | `boolean` | - | 是否允许编辑。 |
| `prefixCls` | `string` | - | 样式类名前缀。 |

### Table.rowSelection

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `checkAll` | `boolean` | - | 多选模式下是否开启全选功能 |
| `checkStrictly` | `boolean` | `true` | 设置为 `false` 的时候父子选择会自动关联。 |
| `checkCrossPage` | `boolean` | - | 多选模式下的复选框是否跨分页，只在非受控模式下生效。配合 preserveSelectedRowKeys: true 使用，可在受控模式下生效。 |
| `columnTitle` | `string \| ReactNode` | - | 自定义列表选择的标题 |
| `columnWidth` | `number` | - | 选择框列的宽度 |
| `checkboxProps` | `(record: T) => { [key: string]: any; }` | - | 选择框的属性配置 |
| `fixed` | `boolean` | - | 是否固定选择列到左边 |
| `onChange` | `(selectedRowKeys: (string \| number)[], selectedRows: T[]) => void` | - | 单选或多选的选中项发生改变时的回调 |
| `onSelect` | `(selected: boolean, record: T, selectedRows: T[]) => void` | - | 用户手动选择/取消选择的回调 |
| `onSelectAll` | `(selected: boolean, selectedRows: any) => void` | - | 用户手动选择/取消选择所有行的回调 |
| `preserveSelectedRowKeys` | `boolean` | - | 在数据项被删除时仍然保留选项的 `key` |
| `renderCell` | `(originNode: any, checked: boolean, record: T) => ReactNode` | - | 定制复选框，用法与 `column.render` 相同。 |
| `selectedRowKeys` | `(string \| number)[]` | - | Table选中的项，（受控模式，需要跟 `onChange` 配合使用） |
| `type` | `checkbox \| radio` | - | 多选或者单选 |
