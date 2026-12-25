# 标签 Tag

标注分类和状态

- 看效果：https://shanew923.github.io/design-system/#/component/tag
- 尺寸、颜色和改动：[tag.md](../../components/tag.md)

## 引用

```tsx
import { Tag } from '@ds/react-arco';
```

## 适用

- 标出审批状态或关键词时用标签，扫读列表就能识别分类。
- 展示已选的筛选条件时用可关闭标签，便于逐项移除。

## 不适用

- 只需提示未读数量时用徽标，避免把数字误读为分类。

## 示例

### 基本用法

关闭标签即移除已选状态，点击「恢复标签」可还原。

```tsx
import { useState } from 'react';
import { Button, Tag } from '@ds/react-arco';

export default function Example() {
  const [visible, setVisible] = useState(true);
  if (!visible) {
    return (
      <Button type="text" size="small" onClick={() => setVisible(true)}>
        恢复标签
      </Button>
    );
  }
  return (
    <Tag color="green" closable onClose={() => setVisible(false)}>
      已完成
    </Tag>
  );
}
```

### 尺寸

小号

```tsx
<Tag size="small">已发布</Tag>
```

默认

```tsx
<Tag size="default">已发布</Tag>
```

中号

```tsx
<Tag size="medium">已发布</Tag>
```

大号

```tsx
<Tag size="large">已发布</Tag>
```

### 颜色

```tsx
<Tag color="gray">灰</Tag>
<Tag color="blue">蓝</Tag>
<Tag color="green">绿</Tag>
<Tag color="orange">橙</Tag>
<Tag color="red">红</Tag>
<Tag color="gold">黄</Tag>
<Tag color="purple">紫</Tag>
<Tag color="cyan">青</Tag>
```

### 描边

```tsx
<Tag bordered>默认</Tag>
<Tag bordered color="gray">灰</Tag>
<Tag bordered color="blue">蓝</Tag>
<Tag bordered color="green">绿</Tag>
<Tag bordered color="orange">橙</Tag>
<Tag bordered color="red">红</Tag>
<Tag bordered color="gold">黄</Tag>
<Tag bordered color="purple">紫</Tag>
<Tag bordered color="cyan">青</Tag>
```

### 可关闭标签

```tsx
<Tag closable>已选项一</Tag>
<Tag closable>已选项二</Tag>
```

## 属性

### Tag

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `color` | `string` | - | 设置标签背景颜色 |
| `bordered` | `Boolean` | - | 是否显示边框 |
| `size` | `small \| default \| medium \| large` | `default` | 标签尺寸 |
| `visible` | `boolean` | - | 设置标签显示隐藏 |
| `closable` | `boolean` | - | 是否可关闭标签 |
| `checkable` | `boolean` | - | 是否支持选中 |
| `defaultChecked` | `boolean` | - | 是否默认选中 |
| `checked` | `boolean` | - | 是否选中（受控模式） |
| `icon` | `ReactNode` | - | 设置图标 |
| `closeIcon` | `ReactNode` | - | 自定义关闭图标 |
| `onClose` | `(e: any) => Promise<any> \| void` | - | 关闭标签回调函数 |
| `onCheck` | `(checked: boolean) => void` | - | 选中的回调 |
| `fill` | `boolean` | - | 是否填充标签背景。 |
