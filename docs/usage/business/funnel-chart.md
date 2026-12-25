# 漏斗图 FunnelChart

流程顺序固定且需要比较相邻步骤时使用，方便看出在哪一步流失

- 看效果：https://shanew923.github.io/design-system/#/business/funnel-chart

## 用在哪里

- [数据概览](../pattern/dashboard.md)：沿业务步骤对照每个阶段的人数和流失，放在目标概览之后便于找原因。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 摘要 | 必有 | 说明流程范围 |
| 漏斗 | 自动 | 按步骤排列 |
| 步骤明细 | 自动 | 列出各步数量和转化 |

## 状态和变体

- 加载中：等待时不显示转化率。
- 暂无数据：没有流程数据时显示空提示。
- 加载失败：加载失败时不推算后续结果。

## 适用

- 观察固定流程的流失
- 比较相邻步骤的转化

## 不适用

- 独立类别，用柱图
- 单个目标，用仪表图

## 规则

| 规则 | 原因 |
| --- | --- |
| 保持业务顺序 | 排序会打乱转化路径 |
| 列出每步数量 | 避免只看比例 |
| 标明比较基准 | 区分逐步转化和整体转化 |

## 示例

```tsx
import { useState } from 'react';
import { FunnelChart } from '@ds/business';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const data = [
    {
      category: '申请',
      series: '完成',
      value: 18,
    },
    {
      category: '通过',
      series: '完成',
      value: 12,
    },
    {
      category: '完成',
      series: '完成',
      value: 9,
    },
  ];

  return (
    <FunnelChart
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      title="申请转化"
      data={data}
    />
  );
}
```

## 属性

### FunnelChart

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
