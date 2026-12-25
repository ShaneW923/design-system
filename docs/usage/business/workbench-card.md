# 工作台卡片 WorkbenchCard

待办、公告等独立信息区需要标题和加载反馈时使用，单卡失败不影响其他区块

- 看效果：https://shanew923.github.io/design-system/#/business/workbench-card

## 用在哪里

- [个人工作台](../pattern/personal-workbench.md)：待办和日程各占一张卡，单个数据源失败时能看清受影响的范围。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 标题 | 可选 | 说明信息范围 |
| 内容 | 必有 | 随加载结果变化 |

## 状态和变体

- 四种数据状态：正常、加载中、空和失败，标题始终保留。
- 当日无安排：没有安排时展示当天的空提示。
- 单卡重试：点重试，只恢复这张安排卡。

## 适用

- 工作台汇集多个数据源
- 需要单独刷新一块信息

## 不适用

- 整页留边，用页面容器
- 专门绘图，用图表卡片

## 规则

| 规则 | 原因 |
| --- | --- |
| 标题保留在内容外 | 加载时仍可辨认模块 |
| 错误限制在当前卡 | 其他任务可继续 |
| 更多入口靠近标题 | 便于查看完整列表 |

## 示例

```tsx
import {
  WorkbenchCard,
  type WorkbenchState,
} from '@ds/business';
import { useState } from 'react';
export default function Example({
  initial = 'ready',
}: {
  initial?: WorkbenchState;
}) {
  const [state, set] = useState(initial);
  return (
    <WorkbenchCard
      title="本周安排"
      subtitle="产品设计组"
      state={state}
      emptyText="今日暂无安排"
      onRetry={() => set('ready')}
    >
      <strong>周四 14:00</strong>
      <p>产品方案评审 · 第二会议室</p>
    </WorkbenchCard>
  );
}
```

## 属性

### WorkbenchCard

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | `ReactNode` | - | 标题内容 |
| `subtitle` | `ReactNode` | - | 标题旁的辅助说明 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `tabs` | `ReactNode` | - | 切换卡片内容的标签栏 |
| `more` | `{ label?: string; href?: string; onClick?: () => void }` | - | 更多操作入口 |
| `state` | `error \| loading \| ready \| empty` | `ready` | 当前加载或展示状态 |
| `emptyText` | `ReactNode` | `暂无内容` | 无数据时的提示文字 |
| `emptyAction` | `ReactNode` | - | 空状态下可执行的操作 |
| `onRetry` | `() => void` | - | 点击重试时重新获取数据 |
| `children` | `ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### WorkbenchGrid

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `WorkbenchGridItem[]` | - | 卡片内容及其在十二列网格中占用的列数 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
