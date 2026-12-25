# 柱图 BarChart

比较部门、项目等不同类别的数值，柱长能直观看出差距

- 看效果：https://shanew923.github.io/design-system/#/business/bar-chart

## 用在哪里

- [团队工作台](../pattern/team-workbench.md)：在团队工作台并排比较类别数量，以柱长判断差距。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 摘要 | 必有 | 概括数据内容 |
| 绘图区 | 自动 | 用柱长表达数量 |
| 数据表 | 必有 | 可逐项核对 |

## 状态和变体

- 堆叠：同时看总量和构成，系列不超过五个。
- 横向比较：长名称放在横向柱左侧。
- 加载中：等待期间保留位置。
- 暂无数据：无分类数据时不画空柱。
- 加载失败：失败时说明图表未能读取。

## 适用

- 分类间比较数量
- 长名称需要横向排列

## 不适用

- 连续变化，用趋势图
- 部分占整体，用环图

## 规则

| 规则 | 原因 |
| --- | --- |
| 长名称用横向柱 | 给标签留空间 |
| 堆叠系列不超过五个 | 减少颜色辨认负担 |
| 保留数值表 | 精确比较相近的柱高 |

## 示例

```tsx
import { useState } from 'react';
import { BarChart } from '@ds/business';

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
    <BarChart
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      title="本周完成任务"
      data={data}
    />
  );
}
```

## 属性

### BarChart

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `horizontal` | `boolean` | - | 横向排列柱条 |
| `stacked` | `boolean` | - | 将同一类别的系列堆叠显示 |
| `percent` | `boolean` | - | 按百分比堆叠各系列 |
| `height` | `number` | `240` | 绘图区高度，单位为像素 |
| `summary` | `string` | - | 图表摘要，说明数据范围或关键结论 |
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
