# 文章列表项 ArticleListItem

公告和知识文档以阅读为主时使用，摘要能帮助决定是否打开正文

- 看效果：https://shanew923.github.io/design-system/#/business/article-list-item

## 用在哪里

- [文章列表](../pattern/articles.md)：在内容列表逐篇展示摘要，读者可以结合作者和时间选择要看的文章。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 标题 | 必有 | 指明文章主题 |
| 摘要 | 必有 | 提供正文线索 |
| 署名和时间 | 必有 | 说明来源和时效 |

## 状态和变体

- 有配图和没有配图：没有配图时文字占满整行，不留空位。
- 长摘要：长摘要限制行数，保留底部信息。
- 只读文章：保留互动数量，点赞、收藏和评论均不可操作。

## 适用

- 公告或知识库摘要
- 需要文章级点赞收藏

## 不适用

- 短消息，用通知
- 结构化字段，用组合列表项

## 规则

| 规则 | 原因 |
| --- | --- |
| 标题与摘要分行 | 便于快速浏览 |
| 作者和时间放在底部 | 不打断正文 |
| 点赞与打开文章分开 | 避免误跳转 |

## 示例

```tsx
import { useState } from 'react';
import { ArticleListItem } from '@ds/business';

export default function Example({ readOnly = false }) {
  const [liked, set] = useState(false);
  const [saved, save] = useState(false);
  const [show, showComments] = useState(false);
  function toggleLike() {
    set((previous) => !previous);
  }

  return (
    <>
      <ArticleListItem
        title="版本更新"
        description="本周新增批量处理。"
        person="林一"
        time="12 月 9 日"
        liked={liked}
        likes={5 + Number(liked)}
        favorites={2 + Number(saved)}
        favorited={saved}
        onFavorite={readOnly ? undefined : () => save(!saved)}
        comments={1}
        onComment={
          readOnly ? undefined : () => showComments(!show)
        }
        onLike={readOnly ? undefined : toggleLike}
      />
      {show && <p>林宁 · 已更新操作说明。</p>}
    </>
  );
}
```

## 属性

### ArticleListItem

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title`（必填） | `string` | - | 标题内容 |
| `tags` | `ReactNode` | - | 标题附近的标签 |
| `description`（必填） | `ReactNode` | - | 补充说明或摘要 |
| `lines` | `1 \| 2` | `2` | 正文最多显示的行数 |
| `person`（必填） | `string` | - | 关联人员姓名 |
| `time`（必填） | `string` | - | 发布时间 |
| `media` | `ListMediaSource` | - | 配图、图片地址或媒体标识 |
| `onClick` | `() => void` | - | 点击条目时执行 |
| `likes` | `number` | `0` | 点赞数 |
| `liked` | `boolean` | - | 当前用户是否已点赞 |
| `onLike` | `() => void` | - | 切换点赞时执行 |
| `favorites` | `number` | `0` | 收藏数 |
| `favorited` | `boolean` | - | 当前用户是否已收藏 |
| `onFavorite` | `() => void` | - | 切换收藏时执行 |
| `comments` | `number` | `0` | 评论列表 |
| `onComment` | `() => void` | - | 点击评论时执行 |
| `actions` | `ReactNode` | - | 可执行的操作 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
