# 趋势图 TrendChart

按连续时间观察起伏时使用，折线能呈现变化方向

- 看效果：https://shanew923.github.io/design-system/#/business/trend-chart

## 用在哪里

- [个人工作台](../pattern/personal-workbench.md)：放在待办下方，处理眼前事项后还能查看一段时间内的任务变化。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 标题 | 可选 | 标出统计主题 |
| 摘要 | 必有 | 给出最高和最低数值 |
| 折线 | 自动 | 按时间连接各点 |
| 查看数据 | 必有 | 用同一批数据切换到表格 |

## 状态和变体

- 和上期对比：本期用实线、上期用虚线，不看颜色也能分清。
- 加载中：等待时保留标题和绘图位置。
- 暂无数据：没有采样点时显示空提示。
- 加载失败：读取失败时不画一条虚假的零线。

## 适用

- 观察随时间变化的数量
- 对照两个时期的走势

## 不适用

- 离散类别对比，用柱图
- 只看当前值，用指标卡

## 规则

| 规则 | 原因 |
| --- | --- |
| 时间由早到晚排列 | 便于识别转折 |
| 对照系列改用虚线 | 无需只凭颜色辨认 |
| 保留查看数据入口 | 可核对每个时间点 |

## 示例

```tsx
import { useState } from 'react';
import { TrendChart } from '@ds/business';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const data = [
    {
      category: '第一周',
      series: '完成',
      value: 18,
    },
    {
      category: '第二周',
      series: '完成',
      value: 12,
    },
    {
      category: '第三周',
      series: '完成',
      value: 15,
    },
  ];

  return (
    <TrendChart
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      title="每周完成量"
      data={data}
    />
  );
}
```

## 属性

### TrendChart

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `area` | `boolean` | - | 在折线下方填充面积 |
| `comparisonSeries` | `string` | - | 用虚线标出的对比系列名称 |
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
