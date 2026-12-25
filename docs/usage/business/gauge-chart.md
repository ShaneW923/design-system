# 仪表图 GaugeChart

只追踪一个目标的完成比例时使用，弧长直观表示离目标还有多远

- 看效果：https://shanew923.github.io/design-system/#/business/gauge-chart

## 用在哪里

- [数据概览](../pattern/dashboard.md)：放在目标区域，直接对照本期完成数与计划值。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 半圆刻度 | 自动 | 弧长对应完成比例 |
| 进度值 | 自动 | 突出当前完成度 |
| 摘要 | 必有 | 说明实际和目标 |

## 状态和变体

- 达标：完成量与目标相等，弧线填满。
- 尚未开始：已有目标但完成量为零。
- 加载中：等待目标数据时保留卡片。
- 暂无数据：没有记录时显示空提示。
- 加载失败：点重试恢复目标进度。

## 适用

- 追踪单一目标
- 需要强调距达标还有多少

## 不适用

- 多个团队比较，用柱图
- 历史进展，用趋势图

## 规则

| 规则 | 原因 |
| --- | --- |
| 给出实际值与目标 | 解释比例的分母 |
| 半圆只表达一个目标 | 避免多重刻度混淆 |
| 区分零值和无数据 | 尚未开始也有明确进度 |

## 示例

```tsx
import { GaugeChart } from '@ds/business';
import { useState } from 'react';

export default function Example({
  initial = 'ready',
}: {
  initial?: 'ready' | 'loading' | 'empty' | 'error';
}) {
  const [state, setState] = useState(initial);

  return (
    <GaugeChart
      title="季度目标"
      state={state}
      onRetry={() => setState('ready')}
      value={86}
      target={100}
    />
  );
}
```

## 属性

### GaugeChart

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value`（必填） | `number` | - | 当前值 |
| `target`（必填） | `number` | - | 用于计算完成度的目标值 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
| `title` | `ReactNode` | - | 标题内容 |
| `children` | `ReactNode` | - | 主体内容 |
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
