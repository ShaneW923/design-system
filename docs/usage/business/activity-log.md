# 动态记录 ActivityLog

需要追溯谁在什么时候改了什么时使用，时间倒序便于找到最新变化

- 看效果：https://shanew923.github.io/design-system/#/business/activity-log

## 用在哪里

- [详情页](../pattern/details.md)：放在详情正文之后，将讨论与变更放在同一处，方便追溯来由。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 日期 | 可选 | 相同日期共用分组 |
| 事件 | 必有 | 展示人员与发生时间 |
| 变更内容 | 必有 | 解释具体操作 |

## 状态和变体

- 评论和变更混排：按时间排在一起，用「显示」切换只看评论或只看变更。
- 无记录：无记录时显示空提示。
- 发表评论：写完点发布，新评论立即出现在列表里。
- 暂无评论：当前没有评论时保留空提示。

## 适用

- 追踪项目变更
- 记录旁需要补充评论

## 不适用

- 有固定审批节点，用审批流
- 仅阅读通知，用公告

## 规则

| 规则 | 原因 |
| --- | --- |
| 同日事件共用日期 | 减少重复 |
| 保留操作时间和人员 | 便于核实来源 |
| 评论区与日志区分开 | 分清讨论和实际变更 |

## 示例

```tsx
import { ActivityLog } from '@ds/business';
export default function Example() {
  return (
    <ActivityLog
      items={[
        {
          id: '1',
          time: '2026-12-09 10:00',
          person: '林一',
          content: '更新了交付日期',
        },
        {
          id: '2',
          time: '2026-12-09 09:00',
          person: '陈晨',
          content: '提交了项目计划',
        },
      ]}
    />
  );
}
```

## 属性

### ActivityLog

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `ActivityItem[]` | - | 按显示顺序传入的条目 |
| `groupByDate` | `boolean` | `true` | 按日期分组展示动态 |
| `filters` | `boolean` | - | 是否显示动态类型筛选栏 |
| `maxItems` | `number` | - | 收起时最多显示的记录数 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### ActivityDiscussion

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `ActivityItem[]` | - | 按显示顺序传入的条目 |
| `comments` | `ActivityItem[]` | - | 评论列表 |
| `onCommentsChange` | `(comments: ActivityItem[]) => void` | - | 评论列表更新时回传全部评论 |
| `draft` | `string` | - | 当前评论草稿 |
| `onDraftChange` | `(value: string) => void` | - | 输入时回传新草稿 |
| `currentUser` | `string` | `我` | 当前用户姓名，发表评论时署名 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### CommentList

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `DetailComment[]` | - | 按显示顺序传入的条目 |
| `currentUser` | `string` | - | 当前用户姓名 |
| `onDelete` | `(id: string) => void \| Promise<void>` | - | 请求删除时执行 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### CommentInput

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `onPublish`（必填） | `(content: string) => void \| Promise<void>` | - | 发布时接收评论正文 |
| `draft` | `string` | - | 当前评论草稿 |
| `onDraftChange` | `(value: string) => void` | - | 输入时回传新草稿 |
| `phrases` | `string[]` | - | 可快速插入的常用语 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
