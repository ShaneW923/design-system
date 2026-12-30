# 热力图 HeatmapChart

同时比较日期和时段两个维度的强度时使用，颜色深浅便于发现集中区

- 看效果：https://shanew923.github.io/design-system/#/business/heatmap-chart

## 用在哪里

- [数据概览](../pattern/dashboard.md)：按日期和时段交叉排列，用颜色深浅找到任务集中时段。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 色块区 | 自动 | 每格对应两个维度的交点 |
| 色阶 | 自动 | 标明高低方向 |
| 数据入口 | 必有 | 精确核对交点值 |

## 状态和变体

- 加载中：数据返回前不着色。
- 暂无数据：没有交点数据时显示空提示。
- 加载失败：读取失败时不显示强度。

## 适用

- 对照星期和时段
- 识别密集区域

## 不适用

- 单维分类，用柱图
- 单个序列，用趋势图

## 规则

| 规则 | 原因 |
| --- | --- |
| 同图共用连续色阶 | 深浅含义保持一致 |
| 保留高低图例 | 避免误读方向 |
| 提供数值表 | 接近的颜色难以精确区分 |

## 示例

```tsx
import { useState } from 'react';
import { HeatmapChart } from '@ds/business';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const days = ['周一', '周二', '周三', '周四', '周五'];
  const counts = [
    [0, 8],
    [4, 10],
    [12, 15],
    [7, 9],
    [8, 14],
  ];
  const data = days.flatMap((category, i) =>
    ['上午', '下午'].map((series, j) => ({
      category,
      series,
      value: counts[i][j],
    })),
  );
  return (
    <HeatmapChart
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      title="活跃时段"
      data={data}
    />
  );
}
```

## 属性

### HeatmapChart

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `valueLabel` | `string` | `数值` | 数值代表什么，用在图表的文字说明里 |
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
