# 公告 NoticeCard

工作台展示团队发布的信息时使用，集中浏览并区分已读状态

- 看效果：https://shanew923.github.io/design-system/#/business/notice-card

## 用在哪里

- [个人工作台](../pattern/personal-workbench.md)：公告独立放在工作台下方，用未读点区分新内容，避免与待处理任务混在一起。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 标题 | 必有 | 标识公告区域 |
| 未读点 | 自动 | 阅读后保留占位 |
| 公告名称 | 必有 | 打开正文 |

## 状态和变体

- 加载中：标题保留，正文等待加载。
- 暂无数据：暂无公告时显示空提示。
- 加载失败：在公告卡片内重试，恢复未读公告。

## 适用

- 团队发布短公告
- 需要区分已读与未读

## 不适用

- 需要审批，用待办
- 跨模块消息，用通知

## 规则

| 规则 | 原因 |
| --- | --- |
| 标题作为阅读入口 | 减少重复按钮 |
| 已读后保留圆点位置 | 标题保持对齐 |
| 补充发布时间 | 便于判断时效 |

## 示例

```tsx
import { NoticeCard } from '@ds/business';
import { useState } from 'react';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const [read, setRead] = useState(false);
  const items = [
    {
      id: '1',
      title: '服务升级',
      time: '10:30',
      type: '通知',
      person: '陈二',
      body: '本周五升级服务。',
      read,
    },
  ];
  return (
    <NoticeCard
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      items={items}
      onRead={() => setRead(true)}
    />
  );
}
```

## 属性

### NoticeCard

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `NoticeItem[]` | - | 按显示顺序传入的条目 |
| `types` | `string[]` | `['公告', '通知', '文档']` | 分类标签，「全部」始终在最前 |
| `title` | `string` | `公告与知识` | 标题内容 |
| `onRead`（必填） | `(id: string) => void` | - | 标记指定消息为已读 |
| `state` | `error \| loading \| ready \| empty` | - | 当前加载或展示状态 |
| `onRetry` | `() => void` | - | 点击重试时重新获取数据 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
