# 评论 Comment

展示留言与回复

- 看效果：https://shanew923.github.io/design-system/#/component/comment
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Comment } from '@ds/react-arco';
```

## 适用

- 成员围绕一项记录讨论时用评论，回复能追溯到具体发言人。

## 不适用

- 仅记录系统操作时间和结果时用时间轴，突出事件先后。

## 规则

- 回复放在原评论下，保留发言人和时间。

## 示例

### 基本用法

用 actions 放置点赞、收藏和回复。回复内容嵌套在原评论下，保留头像、姓名和时间。

```tsx
import { useState } from 'react';
import { Avatar, Button, Comment } from '@ds/react-arco';

export default function Example() {
  const [liked, setLiked] = useState(false);
  return (
    <Comment
      avatar={<Avatar size={32}>林</Avatar>}
      author="林宁"
      datetime="昨天 16:20"
      content="上海仓的 8 笔订单几点揽收？"
      actions={[
        <Button key="like" type="text" size="mini" aria-pressed={liked} onClick={() => setLiked(!liked)}>
          {liked ? '已赞' : '点赞'}
        </Button>,
        <Button key="reply" type="text" size="mini">
          回复
        </Button>,
      ]}
    />
  );
}
```

### 时间与操作区对齐

时间靠左 · 操作靠左

```tsx
<Comment avatar={photo} author="林宁"
  datetime="昨天 16:20" content={content}
  actions={actions} align={{
    datetime: "left", actions: "left"
  }} />
```

时间靠右 · 操作靠左

```tsx
<Comment avatar={photo} author="林宁"
  datetime="昨天 16:20" content={content}
  actions={actions} align={{
    datetime: "right", actions: "left"
  }} />
```

时间靠左 · 操作靠右

```tsx
<Comment avatar={photo} author="林宁"
  datetime="昨天 16:20" content={content}
  actions={actions} align={{
    datetime: "left", actions: "right"
  }} />
```

时间靠右 · 操作靠右

```tsx
<Comment avatar={photo} author="林宁"
  datetime="昨天 16:20" content={content}
  actions={actions} align={{
    datetime: "right", actions: "right"
  }} />
```

### 嵌套回复

```tsx
import { Avatar, Comment } from '@ds/react-arco';

<Comment
  avatar={<Avatar size={32}>林</Avatar>}
  author="林宁"
  datetime="昨天 16:20"
  content="上海仓的 8 笔订单几点揽收？"
>
  <Comment
    avatar={<Avatar size={32}>陈</Avatar>}
    author="陈晨"
    datetime="昨天 16:32"
    content="已联系快递员，17:00 到仓。"
  >
    <Comment
      avatar={<Avatar size={32}>周</Avatar>}
      author="周晴"
      datetime="昨天 16:40"
      content="8 笔订单都已打包，等快递员到仓就可以交接。"
    />
  </Comment>
</Comment>
```

### 评论列表

```tsx
import { Avatar, Comment, List } from '@ds/react-arco';

const comments = [
  { author: '林宁', datetime: '14:20', content: '已完成整理需求清单。' },
  { author: '陈晨', datetime: '15:30', content: '已完成确认交付范围。' },
  { author: '周晴', datetime: '16:05', content: '已完成更新项目计划。' },
];

<List
  dataSource={comments}
  render={({ author, datetime, content }) => (
    <List.Item key={author}>
      <Comment
        align={{ datetime: 'right' }}
        avatar={<Avatar size={32}>{author[0]}</Avatar>}
        author={author}
        datetime={datetime}
        content={content}
      />
    </List.Item>
  )}
/>
```

### 回复编辑器

```tsx
import { useState } from 'react';
import { Avatar, Button, Comment, Input, Space } from '@ds/react-arco';

function ReplyComment() {
  const [draft, setDraft] = useState('');
  const [replies, setReplies] = useState<string[]>([]);
  const send = () => {
    setReplies([...replies, draft.trim()]);
    setDraft('');
  };
  return (
    <Comment
      avatar={<Avatar size={32}>林</Avatar>}
      author="林宁"
      datetime="昨天 16:20"
      content="上海仓的 8 笔订单几点揽收？"
    >
      {replies.map((content, i) => (
        <Comment
          key={i}
          avatar={<Avatar size={32}>我</Avatar>}
          author="我"
          datetime="刚刚"
          content={content}
        />
      ))}
      <Input.TextArea
        value={draft}
        onChange={setDraft}
        placeholder="回复林宁"
        aria-label="回复林宁"
        maxLength={100}
        showWordLimit
      />
      <Space style={{ marginTop: 'var(--ds-space-8)' }}>
        <Button size="small" onClick={() => setDraft('')}>
          取消
        </Button>
        <Button type="primary" size="small" disabled={!draft.trim()} onClick={send}>
          发表回复
        </Button>
      </Space>
    </Comment>
  );
}
```

## 属性

### Comment

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `actions` | `ReactNode` | - | 操作列表 |
| `author` | `ReactNode` | - | 作者名 |
| `avatar` | `ReactNode` | - | 头像 |
| `content` | `ReactNode` | - | 评论内容 |
| `datetime` | `ReactNode` | - | 时间描述 |
| `align` | `'left' \| 'right' \| { datetime?: 'left' \| 'right'; actions?: 'left' \| 'right'; }` | - | 靠左/靠右 展示 datetime 和 actions |
