# 头像 Avatar

用图片、文字或图标标识成员，空间有限时可将多人头像叠放。

- 看效果：https://shanew923.github.io/design-system/#/component/avatar
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Avatar, Button, Space } from '@ds/react-arco';
```

## 适用

- 成员列表或评论中需要快速辨认人员时用头像，配合姓名避免同姓混淆。

## 不适用

- 查看照片细节时用图片组件，保留预览和放大能力。

## 规则

- 表格、列表里的人员用 20 或 24 的头像 + 姓名。
- 头像重叠排列时，头像和剩余人数都用不透明底色，避免重叠处透出下层头像。

## 示例

### 基本用法

用不同底色区分成员。悬停「+2」查看其余头像，也可以展开全部成员。

```tsx
import { useState } from 'react';
import { Avatar, Button, Space } from '@ds/react-arco';

const members = [
  ['林宁', 'blue'],
  ['陈晨', 'cyan'],
  ['周晴', 'purple'],
  ['王宇', 'orange'],
  ['赵云', 'blue'],
  ['孙悦', 'cyan'],
];

export default function Example() {
  const [expanded, setExpanded] = useState(false);
  return (
    <Space direction="vertical" align="center" size={16}>
      <Avatar.Group
        size={48}
        maxCount={expanded ? members.length : 4}
        maxStyle={{
          backgroundColor: 'var(--ds-color-fill-person-group)',
          color: 'var(--ds-color-text-selected)',
        }}
      >
        {members.map(([name, color]) => (
          <Avatar key={name} style={{ backgroundColor: `var(--ds-color-fill-avatar-${color})` }}>
            <span title={name}>{name[0]}</span>
          </Avatar>
        ))}
      </Avatar.Group>
      <Button size="small" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
        {expanded ? '收起成员' : `查看全部 ${members.length} 人`}
      </Button>
    </Space>
  );
}
```

### 尺寸

20

```tsx
<Avatar size={20} style={{ backgroundColor: 'var(--ds-color-fill-avatar-blue)' }}>林</Avatar>
```

24

```tsx
<Avatar size={24} style={{ backgroundColor: 'var(--ds-color-fill-avatar-blue)' }}>林</Avatar>
```

32

```tsx
<Avatar size={32} style={{ backgroundColor: 'var(--ds-color-fill-avatar-blue)' }}>林</Avatar>
```

40

```tsx
<Avatar size={40} style={{ backgroundColor: 'var(--ds-color-fill-avatar-blue)' }}>林</Avatar>
```

48

```tsx
<Avatar size={48} style={{ backgroundColor: 'var(--ds-color-fill-avatar-blue)' }}>林</Avatar>
```

64

```tsx
<Avatar size={64} style={{ backgroundColor: 'var(--ds-color-fill-avatar-blue)' }}>林</Avatar>
```

### 形状

圆形

```tsx
<Avatar shape="circle" style={{ backgroundColor: 'var(--ds-color-fill-avatar-cyan)' }}>陈</Avatar>
```

方形

```tsx
<Avatar shape="square" style={{ backgroundColor: 'var(--ds-color-fill-avatar-cyan)' }}>陈</Avatar>
```

### 实色底

蓝色

```tsx
<Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-blue)' }}>周</Avatar>
```

青色

```tsx
<Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-cyan)' }}>周</Avatar>
```

紫色

```tsx
<Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-purple)' }}>周</Avatar>
```

橙色

```tsx
<Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-orange)' }}>周</Avatar>
```

### 内容类型

```tsx
import { Avatar } from '@ds/react-arco';
import { IconUser } from '@ds/react-arco/icon';

<Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-blue)' }}>林</Avatar>
<Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-cyan)' }}>
  <IconUser />
</Avatar>
<Avatar>
  <img src="/images/avatar.jpg" alt="陈晨" />
</Avatar>
```

### 头像组

```tsx
<Avatar.Group
  size={32}
  maxCount={3}
  maxStyle={{
    backgroundColor: 'var(--ds-color-fill-person-group)',
    color: 'var(--ds-color-text-selected)',
  }}
>
  <Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-blue)' }}>林</Avatar>
  <Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-cyan)' }}>陈</Avatar>
  <Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-purple)' }}>周</Avatar>
  <Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-orange)' }}>王</Avatar>
  <Avatar>
    <img src="/images/avatar.jpg" alt="孙悦" />
  </Avatar>
</Avatar.Group>
```

### 更换头像

```tsx
import { Avatar, Space } from '@ds/react-arco';
import { IconCamera, IconEdit } from '@ds/react-arco/icon';

<Space size={32}>
  <Avatar size={56} triggerIcon={<IconCamera />} onClick={() => {}}>
    <img src="/images/avatar.jpg" alt="林宁" />
  </Avatar>
  <Avatar size={56} triggerType="mask" triggerIcon={<IconEdit />} onClick={() => {}}>
    <img src="/images/avatar.jpg" alt="林宁" />
  </Avatar>
</Space>
```

### 自动调整字号

```tsx
function NameAvatar({ name }: { name: string }) {
  return (
    <Avatar key={name} size={64} autoFixFontSize>
      {name}
    </Avatar>
  );
}

<NameAvatar name="设计组" />
```

## 属性

### Avatar

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `shape` | `circle \| square` | `circle` | 头像的形状，有圆形(circle)和正方形(square)两种 |
| `size` | `number` | - | 头像的尺寸大小，单位是 `px` |
| `autoFixFontSize` | `boolean` | `true` | 是否自动根据头像尺寸调整字体大小。 |
| `triggerIcon` | `ReactNode` | - | 可点击的头像交互图标。 |
| `triggerIconStyle` | `CSSProperties` | - | 交互图标的样式 |
| `triggerType` | `mask \| button` | `button` | 可点击的头像交互类型。 |
| `onClick` | `(e: any) => void` | - | 点击回调 |

### Avatar.Group

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `shape` | `circle \| square` | `circle` | 头像的形状，(优先级低于 Avatar 组件本身) |
| `size` | `number` | - | 头像的尺寸大小，单位是 `px`，(优先级低于 Avatar 组件本身) |
| `autoFixFontSize` | `boolean` | `true` | 是否自动根据头像尺寸调整字体大小，(优先级低于 Avatar 组件本身) |
| `zIndexAscend` | `boolean` | - | 头像组内的头像 `z-index` 递增，默认是递减。 |
| `maxCount` | `number` | - | 头像组最多显示的头像数量，多余头像将以 `+x` 的形式展示。 |
| `maxStyle` | `CSSProperties` | - | 多余头像样式。 |
| `maxPopoverTriggerProps` | `TriggerProps` | - | 多余头像气泡的 `TriggerProps`。 |
