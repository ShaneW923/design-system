# 列表项 ListItem

单条记录有标题、摘要或图片时使用，按条浏览能保留上下文

- 看效果：https://shanew923.github.io/design-system/#/business/list-item

## 用在哪里

- [组合列表](../pattern/contracts.md)：放在合同条目内，用标题和摘要识别对象，不必展开整份合同。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 标题 | 必有 | 标识这条记录 |
| 摘要 | 可选 | 放在标题下方补充背景 |

## 状态和变体

- 图片、标签和内容的组合：对照不同大小、配图和附加字段。
- 可勾选：观察选中、不可用和列表反馈。
- 禁用：不可用项保留可读的标题。
- 长摘要：摘要超过行数后省略。
- 卡片式：卡片内保留列表标题和补充信息。
- 卡片里放指标和表格：卡片也能容纳指标和简表。

## 适用

- 逐条浏览带摘要的记录
- 列表项需要附带图片或指标

## 不适用

- 多列并排比较，用组合列表项
- 带作者和发布时间，用文章列表项

## 规则

| 规则 | 原因 |
| --- | --- |
| 标题承载主要入口 | 不占用额外按钮 |
| 行内操作独立触发 | 避免误开详情 |
| 区分空列表和无结果 | 给出正确的恢复入口 |

## 示例

```tsx
import { useState } from 'react';
import { ListItem } from '@ds/business';

export default function Example() {
  const [open, change] = useState(false);
  const toggle = () => change(!open);

  return (
    <ListItem
      onClick={toggle}
      title="设计评审"
      description={
        open
          ? '周五前提交本周的调整方案。请附上交付链接和评审结论。'
          : '周五前提交本周的调整方案。'
      }
      lines={2}
    />
  );
}
```

## 属性

### ListItem

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title`（必填） | `string` | - | 标题内容 |
| `media` | `ListMediaSource` | - | 配图、图片地址或媒体标识 |
| `size` | `small \| large` | `small` | 显示尺寸 |
| `tags` | `ReactNode` | - | 标题附近的标签 |
| `tagsPosition` | `inline \| below \| bottom` | `inline` | 标签相对标题的位置 |
| `href` | `string` | - | 点击标题时前往的地址 |
| `onClick` | `() => void` | - | 点击条目时执行 |
| `description` | `ReactNode` | - | 补充说明或摘要 |
| `lines` | `1 \| 2` | `2` | 正文最多显示的行数 |
| `fields` | `{ label: string; value: ReactNode }[]` | - | 以标签和值展示的字段 |
| `meta` | `ReactNode[]` | - | 标题下方的关键信息 |
| `rating` | `number` | - | 评分数值 |
| `dateRange` | `{ start: string; end: string; description?: ReactNode }` | - | 展示的起止日期 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `actions` | `ListAction[]` | - | 可执行的操作 |
| `selected` | `boolean` | - | 当前选中状态 |
| `disabled` | `boolean` | - | 禁止操作并显示禁用状态 |
| `children` | `ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### ListView

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `{ key: string; content: ReactNode; disabled?: boolean }[]` | - | 按显示顺序传入的条目 |
| `selectable` | `boolean` | - | 允许选择 |
| `selectedKeys` | `string[]` | `[]` | 已选中条目的标识 |
| `onSelectionChange` | `(keys: string[]) => void` | - | 勾选改变时回传已选标识 |
| `separated` | `boolean` | - | 每条记录独立成块 |
| `header` | `ReactNode` | - | 列表或条目的顶部内容 |
| `footer` | `ReactNode` | - | 列表或条目的底部内容 |
| `loading` | `boolean` | - | 显示加载状态 |
| `empty` | `ReactNode` | `暂无记录` | 无数据时显示的内容 |
| `error` | `boolean` | - | 加载失败时显示的错误信息 |
| `onRetry` | `() => void` | - | 点击重试时重新获取数据 |
| `pagination` | `{ total: number; current: number; pageSize: number; onChange: (page: number) => void; }` | - | 分页信息及翻页回调 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### MediaProvider

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `resolve`（必填） | `MediaResolver` | - | 根据媒体标识查找图片地址 |
| `children`（必填） | `ReactNode` | - | 主体内容 |

### CardListItem

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title`（必填） | `string` | - | 标题内容 |
| `media` | `ListMediaSource` | - | 配图、图片地址或媒体标识 |
| `tags` | `ReactNode` | - | 标题附近的标签 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `fields` | `InfoField[]` | - | 以标签和值展示的字段 |
| `columns` | `1 \| 2 \| 3` | `3` | 内容分列方式 |
| `links` | `{ label: string; href?: string; onClick?: () => void }[]` | - | 相关链接 |
| `metrics` | `{ label: string; value: ReactNode; unit?: string; trend?: number }[]` | - | 展示的指标数据 |
| `actions` | `ListAction[]` | - | 可执行的操作 |
| `onClick` | `() => void` | - | 点击条目时执行 |
| `children` | `ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
