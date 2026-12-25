# 徽标 Badge

数字显示未读数量，红点提醒有新通知，状态点配合文字说明审批进度。

- 看效果：https://shanew923.github.io/design-system/#/component/badge
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Badge, Button, Space } from '@ds/react-arco';
import { IconEmail, IconNotification } from '@ds/react-arco/icon';
```

## 适用

- 提醒未读数量时用徽标，用户能直接找到对应入口。
- 紧凑列表中用状态点搭配文字，扫读时能区分结果。

## 不适用

- 需要展示多个分类或关键词时用标签，给每项独立的文字边界。

## 规则

- 状态点必须带文字，颜色只做辅助。

## 示例

### 基本用法

审批消息显示未读数量。全部标为已读后隐藏数字，收到新消息时重新显示。

```tsx
import { useState } from 'react';
import { Badge, Button, Space } from '@ds/react-arco';
import { IconEmail } from '@ds/react-arco/icon';

export default function Example() {
  const [unread, setUnread] = useState(3);
  return (
    <Space direction="vertical" align="center" size={12}>
      <Badge count={unread}>
        <IconEmail style={{ fontSize: 40, color: 'var(--ds-color-icon-brand)' }} />
      </Badge>
      <span aria-live="polite">审批消息 · {unread ? `${unread} 条未读` : '全部已读'}</span>
      <Button size="small" onClick={() => setUnread(unread ? 0 : 3)}>
        {unread ? '全部标为已读' : '模拟新消息'}
      </Button>
    </Space>
  );
}
```

### 未读数量

0 条时隐藏徽标，超过上限时显示 99+。

0 条未读

```tsx
<Badge count={0} maxCount={99}><IconEmail style={{ fontSize: 32, color: 'var(--ds-color-icon-brand)' }} /></Badge>
```

8 条未读

```tsx
<Badge count={8} maxCount={99}><IconEmail style={{ fontSize: 32, color: 'var(--ds-color-icon-brand)' }} /></Badge>
```

120 条未读

```tsx
<Badge count={120} maxCount={99}><IconEmail style={{ fontSize: 32, color: 'var(--ds-color-icon-brand)' }} /></Badge>
```

### 新通知

只需提醒有新内容、不必说明数量时使用红点。

全部已读

```tsx
<Badge dot count={0}><IconNotification style={{ fontSize: 32, color: 'var(--ds-color-icon-brand)' }} /></Badge>
```

有新通知

```tsx
<Badge dot count={1}><IconNotification style={{ fontSize: 32, color: 'var(--ds-color-icon-brand)' }} /></Badge>
```

### 审批状态

状态点必须配合文字，颜色只做辅助。

## 属性

### Badge

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `count` | `number \| ReactNode` | `0` | 徽标显示的数字 |
| `text` | `string` | - | 自定义提示内容 |
| `dot` | `boolean` | - | 显示为小红点 |
| `dotStyle` | `CSSProperties` | - | 徽标的样式 |
| `dotClassName` | `string \| string[]` | - | 徽标的类名 |
| `maxCount` | `number` | `99` | 徽标最大显示数值，如果 count 超过这个数值会显示为 `${maxCount}+` |
| `offset` | `[number, number]` | - | 设置徽标位置的偏移 |
| `color` | `'red' \| 'orangered' \| 'orange' \| 'gold' \| 'lime' \| 'green' \| 'cyan' \| 'arcoblue' \| 'purple' \| 'pinkpurple' \| 'magenta' \| 'gray' \| string` | - | 内置的一些颜色 |
| `status` | `default \| processing \| success \| warning \| error` | - | 徽标的状态类型 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
