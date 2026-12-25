# 图表卡片 ChartCard

图形需要摘要和原始数值对照时使用，读者能切换到数据表

- 看效果：https://shanew923.github.io/design-system/#/business/chart-card

## 用在哪里

- [数据概览](../pattern/dashboard.md)：在筛选栏下统一放图表、摘要与原始数值，查数据时保留筛选上下文。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 标题 | 可选 | 标识统计主题 |
| 摘要 | 必有 | 概述数据范围 |
| 数据入口 | 必有 | 图表与表格相互切换 |

## 状态和变体

- 加载中：保留卡片标题等待数据。
- 暂无数据：没有数据时用空提示。
- 加载失败：点重试后恢复进度和数据入口。

## 适用

- 图形需要文字摘要
- 需要查看精确数据

## 不适用

- 单一数字，用指标卡
- 普通内容，用工作台卡片

## 规则

| 规则 | 原因 |
| --- | --- |
| 摘要解释趋势或范围 | 不依赖图形也能理解 |
| 表格和图共用数据 | 避免数值不一致 |
| 空结果不画趋势 | 不能把缺失当成零 |

## 示例

```tsx
import { useState } from 'react';
import { ChartCard, Sparkline } from '@ds/business';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const values = [8, 12, 18];
  const data = values.map((value, i) => ({
    category: '第' + (i + 1) + '周',
    series: '累计',
    value,
  }));
  return (
    <ChartCard
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      data={data}
      title="完成进度"
      summary={'共 ' + values[values.length - 1] + ' 项'}
    >
      <Sparkline label="进度" values={values} />
    </ChartCard>
  );
}
```

## 属性

### ChartCard

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data`（必填） | `ChartDatum[]` | - | 每项包含类别、系列名称和数值 |
| `summary`（必填） | `string` | - | 图表摘要，说明数据范围或关键结论 |
| `controls` | `ReactNode` | - | 图表右上角的筛选或切换控件 |
| `onCategorySelect` | `(category: string) => void` | - | 选中图形或数据行时回传对应类别 |
| `activeCategory` | `string` | - | 联动筛选时当前选中的类别：图表保留全部类别，其余类别变淡。 |
| `title` | `ReactNode` | - | 标题内容 |
| `subtitle` | `ReactNode` | - | 标题旁的辅助说明 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `tabs` | `ReactNode` | - | 切换卡片内容的标签栏 |
| `more` | `{ label?: string; href?: string; onClick?: () => void }` | - | 更多操作入口 |
| `state` | `error \| loading \| ready \| empty` | `ready` | 当前加载或展示状态 |
| `emptyText` | `ReactNode` | `暂无图表数据` | 无数据时的提示文字 |
| `emptyAction` | `ReactNode` | - | 空状态下可执行的操作 |
| `onRetry` | `() => void` | - | 点击重试时重新获取数据 |
| `children` | `ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
