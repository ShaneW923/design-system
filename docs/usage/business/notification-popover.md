# 通知 NotificationPopover

需要在当前任务中快速查看未读消息时使用，关闭后能继续工作

- 看效果：https://shanew923.github.io/design-system/#/business/notification-popover

## 用在哪里

- [侧边布局](../pattern/personal-workbench.md)：顶栏铃铛提示未读数，用户不离开当前页面就能判断是否需要处理。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 消息面板 | 必有 | 集中展示消息 |
| 消息列表 | 必有 | 按当前分类排列 |
| 未读标记 | 自动 | 已读后消失 |

## 状态和变体

- 有未读和没有未读：有未读时显示数量，全部读完后数量消失。
- 消息已读：已读消息仍可回看正文。
- 空收件箱：空列表保留分类入口。

## 适用

- 跨模块查看未读消息
- 需要快速标记已读

## 不适用

- 集中处理任务，用待办
- 阅读团队消息，用公告

## 规则

| 规则 | 原因 |
| --- | --- |
| 铃铛显示未读数 | 打开前知道是否有新消息 |
| 查看后更新已读 | 避免重复提醒 |
| 提供全部已读 | 减少重复点击 |

## 示例

```tsx
import { NotificationPopover } from '@ds/business';
import { useState } from 'react';
export default function Example({
  empty = false,
  seen = false,
}) {
  const [read, setRead] = useState(seen);
  return (
    <NotificationPopover
      items={
        empty
          ? []
          : [
              {
                id: '1',
                type: '通知',
                title: '评审提醒',
                time: '10:30',
                body: '评审将在十分钟后开始。',
                read,
              },
            ]
      }
      onRead={() => setRead(true)}
      onReadAll={() => setRead(true)}
    />
  );
}
```

## 属性

### NotificationPopover

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `NotificationItem[]` | - | 按显示顺序传入的条目 |
| `types` | `string[]` | `['通知', '待办', '公告']` | 分类标签，与每条的 type 对应 |
| `onRead`（必填） | `(id: string) => void` | - | 标记指定消息为已读 |
| `onReadAll`（必填） | `() => void` | - | 将全部通知标为已读 |
| `onViewAll` | `() => void` | - | 打开消息列表 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
