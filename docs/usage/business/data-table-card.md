# 明细表卡片 DataTableCard

从汇总指标追到部门、项目或个人时使用，可以同时核对占比和趋势

- 看效果：https://shanew923.github.io/design-system/#/business/data-table-card

## 用在哪里

- [数据概览](../pattern/dashboard.md)：放在图形下方，先发现异常再逐行核对数值和走势。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 标题区 | 必有 | 标明明细范围 |
| 表格 | 必有 | 对齐每一行数据 |
| 占比 | 自动 | 对照条形与数值 |

## 状态和变体

- 切换统计维度：点「项目」或「成员」，明细和合计一起重新统计。
- 加载、空和失败：对比三种数据反馈。
- 暂无记录：筛选结果为空时保留表格结构。

## 适用

- 图表下方核对来源
- 需要同时查看占比和趋势

## 不适用

- 只看名次，用排行
- 批量维护记录，用基础表格

## 规则

| 规则 | 原因 |
| --- | --- |
| 合计覆盖全部筛选结果 | 避免误当本页小计 |
| 占比旁保留数字 | 方便核对相近的比例 |
| 走势放在同一行 | 不用跳到另一张图找对象 |

## 示例

```tsx
import { useState } from 'react';
import { Checkbox } from '@ds/react-arco';
import { DataTableCard, type DataTableRow } from '@ds/business';

const departments: DataTableRow[] = [
  { id: 'd1', name: '研发', value: 742, trend: 6.5, values: [96, 104, 99, 112, 108, 110, 113] },
  { id: 'd2', name: '产品', value: 518, trend: -2.1, values: [78, 74, 76, 71, 73, 75, 71] },
  { id: 'd3', name: '设计', value: 436, trend: 3.4, values: [58, 60, 61, 63, 62, 65, 67] },
];
const members: DataTableRow[] = [
  { id: 'm1', name: '林一', value: 132, trend: 8.2, values: [16, 17, 18, 19, 20, 20, 22] },
  { id: 'm2', name: '陈二', value: 118, trend: -1.5, values: [18, 17, 17, 16, 17, 17, 16] },
];

export default function Example() {
  const [filtered, setFiltered] = useState(false);
  return (
    <>
      <Checkbox checked={filtered} onChange={setFiltered}>
        只看产品部门
      </Checkbox>
      <DataTableCard
        title="完成任务明细"
        valueLabel="完成任务"
        unit="项"
        views={[
          {
            key: 'department',
            label: '部门',
            rows: filtered ? departments.slice(1, 2) : departments,
          },
          {
            key: 'member',
            label: '成员',
            rows: filtered ? members.slice(1) : members,
            person: true,
          },
        ]}
      />
    </>
  );
}
```

## 属性

### DataTableCard

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title`（必填） | `string` | - | 标题内容 |
| `views`（必填） | `DataTableView[]` | - | 可切换的维度和各自的明细，只有一个时不显示切换 |
| `valueLabel`（必填） | `string` | - | 数值列的名称，如「完成任务」 |
| `unit` | `string` | - | 数值的单位，用在详情里 |
| `comparison` | `string` | `环比` | 对比区间名称 |
| `fileName` | `string` | `title 的内容` | 导出文件的名称，不含扩展名 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### DashboardCardState

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `revision`（必填） | `string` | - | 值改变时重新请求卡片内容 |
| `title` | `ReactNode` | - | 标题内容 |
| `failFirst` | `boolean` | - | 首次加载模拟失败，供重试演示 |
| `empty` | `boolean` | - | 是否没有匹配数据 |
| `onClear` | `() => void` | - | 点击清空筛选时执行 |
| `children`（必填） | `(state: WorkbenchState, retry: () => void) => ReactNode` | - | 根据加载状态渲染卡片的函数 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `React.CSSProperties` | - | 根节点样式 |
