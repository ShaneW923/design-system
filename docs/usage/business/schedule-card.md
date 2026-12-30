# 日程 ScheduleCard

按日期查看会议或添加安排时使用，周视图能快速切换日期

- 看效果：https://shanew923.github.io/design-system/#/business/schedule-card

## 用在哪里

- [个人工作台](../pattern/personal-workbench.md)：放在待办旁，查看任务时能同时核对当天时间安排。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 月份 | 必有 | 提供日期背景 |
| 一周日期 | 必有 | 切换当天安排 |
| 空提示 | 自动 | 当前日期没有日程时显示 |

## 状态和变体

- 当天有安排：切换日期查看不同安排。
- 单场会议：上午会议显示开始时间和地点。
- 连续安排：同日有多项时按时间对照。

## 适用

- 一周内切换日期
- 在工作台快速添加会议

## 不适用

- 跨月总览，用日历
- 按状态处理事项，用待办

## 规则

| 规则 | 原因 |
| --- | --- |
| 今天与选中日期分别标识 | 避免误读日期 |
| 同日按开始时间排序 | 便于安排先后 |
| 类型保留文字 | 颜色不能替代说明 |

## 示例

```tsx
import { ScheduleCard, type ScheduleItem } from '@ds/business';
import { useState } from 'react';
export default function Example({ count = 0 }) {
  const [items, setItems] = useState<ScheduleItem[]>(
    ['09:00', '14:00'].slice(0, count).map((start, i) => ({
      id: String(i),
      date: '2026-12-24',
      start,
      minutes: 45,
      title: i ? '需求讨论' : '交付评审',
      place: '会议室',
      people: ['林宁'],
      type: '会议',
    })),
  );
  return (
    <ScheduleCard
      currentUser="林宁"
      today={new Date(2026, 11, 24)}
      items={items}
      onAdd={(item) => setItems([...items, item])}
    />
  );
}
```

## 属性

### ScheduleCard

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `ScheduleItem[]` | - | 按显示顺序传入的条目 |
| `onAdd`（必填） | `(item: ScheduleItem) => void` | - | 点击添加时执行 |
| `today` | `Date` | `new Date()` | 日程使用的基准日期 |
| `types` | `string[]` | `['会议', '评审', '协作']` | 日程类型，按顺序对应色条颜色 |
| `currentUser` | `string` | - | 当前用户姓名，新建的日程以本人为参与人 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
