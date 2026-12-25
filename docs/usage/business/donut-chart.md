# 环图 DonutChart

只看一组类别的份额时使用，图例同时给出数值和占比

- 看效果：https://shanew923.github.io/design-system/#/business/donut-chart

## 用在哪里

- [数据概览](../pattern/dashboard.md)：放在总量旁拆解来源，圆心总数与分类占比可以同时阅读。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 圆环 | 自动 | 扇区表示占比 |
| 总量 | 自动 | 汇总各分类 |
| 分类明细 | 自动 | 对照名称和数值 |

## 状态和变体

- 加载中：等待数据时不显示总数。
- 暂无数据：无数据时不绘制扇区。
- 加载失败：卡片内展示失败提示。

## 适用

- 比较少量类别的比例
- 需要同时看总量与分项

## 不适用

- 数量相近，用柱图
- 时间变化，用趋势图

## 规则

| 规则 | 原因 |
| --- | --- |
| 类别过多合并为其他 | 避免细小扇区 |
| 圆心显示总量 | 给比例提供基数 |
| 图例保留具体数值 | 不必估算角度 |

## 示例

```tsx
import { useState } from 'react';
import { DonutChart } from '@ds/business';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const data = [
    {
      category: '研发',
      series: '完成',
      value: 18,
    },
    {
      category: '设计',
      series: '完成',
      value: 12,
    },
    {
      category: '产品',
      series: '完成',
      value: 15,
    },
  ];

  return (
    <DonutChart
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      title="部门构成"
      data={data}
    />
  );
}
```

## 属性

### DonutChart

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
| `title` | `ReactNode` | - | 标题内容 |
| `children` | `ReactNode` | - | 主体内容 |
| `data`（必填） | `ChartDatum[]` | - | 每项包含类别、系列名称和数值 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `controls` | `ReactNode` | - | 图表右上角的筛选或切换控件 |
| `onCategorySelect` | `(category: string) => void` | - | 选中图形或数据行时回传对应类别 |
| `activeCategory` | `string` | - | 联动筛选时当前选中的类别：图表保留全部类别，其余类别变淡。 |
| `subtitle` | `ReactNode` | - | 标题旁的辅助说明 |
| `tabs` | `ReactNode` | - | 切换卡片内容的标签栏 |
| `more` | `{ label?: string; href?: string; onClick?: () => void }` | - | 更多操作入口 |
| `state` | `error \| loading \| ready \| empty` | `ready` | 当前加载或展示状态 |
| `emptyText` | `ReactNode` | `暂无图表数据` | 无数据时的提示文字 |
| `emptyAction` | `ReactNode` | - | 空状态下可执行的操作 |
| `onRetry` | `() => void` | - | 点击重试时重新获取数据 |
