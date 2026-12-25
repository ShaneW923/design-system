# 指标卡 MetricCard

需要突出一个关键数及变化幅度时使用，对比口径能帮助理解涨跌

- 看效果：https://shanew923.github.io/design-system/#/business/metric-card

## 用在哪里

- [数据概览](../pattern/dashboard.md)：放在时间筛选下方，先看当前数值和目标，再从下方图表追查变化。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 指标名 | 必有 | 说明数值口径 |
| 数值 | 必有 | 主数字与单位一起显示 |
| 比较 | 可选 | 注明参照区间 |
| 迷你趋势 | 可选 | 用近期采样补充变化方向 |

## 状态和变体

- 单张和成组：一组指标使用一致的数字层级。
- 目标和选中：目标进度和当前选中项分开表达。
- 加载中：等数据返回时保留卡片位置。
- 暂无数据：没有记录时不把完成数写成零。
- 加载失败：失败提示限制在单张卡片内。
- 迷你趋势：按时间先后展示七次采样。

## 适用

- 突出一个关键结果
- 需要同时看变化和目标进度

## 不适用

- 逐点查值，用趋势图
- 比较分类总量，用柱图

## 规则

| 规则 | 原因 |
| --- | --- |
| 标明单位和对比区间 | 区分数量和变化率 |
| 成本下降按改善处理 | 颜色要符合业务方向 |
| 迷你趋势只作辅助 | 小图难以精确读数 |

## 示例

```tsx
import { useState } from 'react';
import { MetricCard } from '@ds/business';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const values = [68, 74, 78, 73, 81, 85, 86];
  const latest = values[values.length - 1];
  const previousWeek = 82;

  return (
    <MetricCard
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      label="按时完成率"
      value={latest}
      unit="%"
      target={95}
      values={values}
      trend={latest - previousWeek}
      comparison="较上周"
      tooltip="按期交付的任务占已完成任务的比例"
    />
  );
}
```

## 属性

### MetricCard

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `tooltip` | `string` | - | 指标口径提示 |
| `target` | `number` | - | 用于计算完成度的目标值 |
| `selectable` | `boolean` | - | 允许选择 |
| `selected` | `boolean` | - | 当前选中状态 |
| `onSelect` | `() => void` | - | 选择当前指标时执行 |
| `icon` | `ReactNode` | - | 指标旁的图标 |
| `values` | `number[]` | - | 从早到晚排列的趋势数值 |
| `link` | `{ label?: string; href?: string; onClick?: () => void }` | - | 查看相关明细的入口 |
| `state` | `error \| loading \| ready \| empty` | - | 当前加载或展示状态 |
| `onRetry` | `() => void` | - | 点击重试时重新获取数据 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
| `label`（必填） | `string` | - | 用于识别内容的文字 |
| `value`（必填） | `ReactNode` | - | 当前值 |
| `unit` | `string` | - | 数值后显示的单位 |
| `trend` | `number` | - | 与对比区间相比的变化百分比 |
| `positive` | `up \| down` | `up` | 哪个方向是好的：默认上升好；逾期、成本等指标传 down，下降显示为绿色。 |
| `comparison` | `string` | - | 对比区间名称 |
| `size` | `small \| medium \| large` | `large` | 显示尺寸 |

### MetricGroup

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `MetricValueProps[]` | - | 按顺序排列的指标配置 |
| `card` | `boolean` | `true` | 使用独立卡片承载内容 |
| `size` | `small \| large \| medium` | `large` | 显示尺寸 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### Sparkline

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `values`（必填） | `number[]` | - | 从早到晚排列的趋势数值 |
| `label`（必填） | `string` | - | 用于识别内容的文字 |
| `compact` | `boolean` | - | 使用表格内的紧凑尺寸 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
