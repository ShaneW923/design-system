# 组合列表项 CompositeListItem

一条记录包含多组信息和处理动作时使用，分列能同时查看相关字段

- 看效果：https://shanew923.github.io/design-system/#/business/composite-list-item

## 用在哪里

- [组合列表](../pattern/contracts.md)：合同编号、明细和尾部汇总属于同一笔合同，放进一个条目便于对照。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 列标题 | 可选 | 解释下面每个值 |
| 明细列 | 必有 | 按相同列宽对齐内容 |

## 状态和变体

- 带列标题：每列上方显示字段名。
- 不带列标题：信息含义清楚时省去列头。
- 首行、尾行和阶段：对照普通首行、阶段进度和尾部汇总。

## 适用

- 记录内有多列明细
- 需要共用的单号行和汇总行

## 不适用

- 纯标题摘要，用列表项
- 大量同行数据，用基础表格

## 规则

| 规则 | 原因 |
| --- | --- |
| 共用单号放首行 | 多列不必重复 |
| 列含义不明显时保留标题 | 便于对齐阅读 |
| 合计放尾行 | 读完明细再核对结果 |

## 示例

```tsx
import { CompositeListItem } from '@ds/business';

export default function Example() {
  return (
    <CompositeListItem
      columnTitles
      columns={[
        {
          key: 'name',
          title: '合同',
          render: '技术服务',
        },
        {
          key: 'state',
          title: '状态',
          render: '审核中',
        },
        {
          key: 'person',
          title: '负责人',
          render: '林宁',
        },
        {
          key: 'date',
          title: '到期时间',
          render: '12月28日',
        },
      ]}
    />
  );
}
```

## 属性

### CompositeListItem

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `header` | `ReactNode` | - | 列表或条目的顶部内容 |
| `columns`（必填） | `CompositeListColumn[]` | - | 每列的标题、宽度与内容 |
| `footer` | `ReactNode` | - | 列表或条目的底部内容 |
| `columnTitles` | `boolean \| ReactNode[]` | - | 显示各列标题 |
| `selected` | `boolean` | - | 当前选中状态 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### ListItemBar

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `ListBarField[]` | `[]` | 首行或尾行的字段与值 |
| `variant` | `header \| footer` | `header` | 展示形式 |
| `selection` | `{ checked: boolean; onChange: (checked: boolean) => void; label: string; disabled?: boolean; }` | - | 勾选控件 |
| `tags` | `ReactNode` | - | 标题附近的标签 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `title` | `ReactNode` | - | 标题内容 |
| `stages` | `string[]` | - | 按推进顺序展示的阶段名称 |
| `current` | `number` | `1` | 当前阶段序号，从一开始 |
| `onDetail` | `() => void` | - | 打开记录详情 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### ListActions

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `actions` | `ListAction[]` | `[]` | 可执行的操作 |
| `card` | `boolean` | - | 使用独立卡片承载内容 |
| `disabled` | `boolean` | - | 禁止操作并显示禁用状态 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
