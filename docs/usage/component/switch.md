# 开关 Switch

立即开启或关闭设置

- 看效果：https://shanew923.github.io/design-system/#/component/switch
- 尺寸、颜色和改动：[switch.md](../../components/switch.md)

## 引用

```tsx
import { Switch } from '@ds/react-arco';
```

## 适用

- 只有开和关两种状态且立即生效时用开关，切换后可以直接看到当前值。

## 不适用

- 需要点保存才生效时用复选框，避免误以为已更新。

## 示例

### 基本用法

点击立即切换接收通知设置。

```tsx
import { Switch } from '@ds/react-arco';

export default function Example() {
  return <Switch defaultChecked aria-label="接收通知" />;
}
```

### 尺寸

小号

```tsx
<Switch size="small" defaultChecked />
```

默认

```tsx
<Switch size="default" defaultChecked />
```

### 状态

默认关闭

```tsx
<Switch />
```

默认开启

```tsx
<Switch defaultChecked />
```

禁用

```tsx
<Switch disabled defaultChecked />
```

## 属性

### Switch

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean` | - | 是否禁用 |
| `onChange` | `(value: boolean, event: any) => void` | - | 点击开关的回调 |
| `size` | `small \| default` | - | 开关的尺寸，有 `small` 和 `default` 可供选择。 |
| `type` | `circle \| round \| line` | `circle` | 三种样式类型 |
| `checkedText` | `ReactNode` | - | 开关打开时的文案，small 尺寸不生效。 |
| `uncheckedText` | `ReactNode` | - | 开关关闭时的文案，small 尺寸不生效。 |
| `uncheckedIcon` | `ReactNode` | - | 开关关闭时，按钮上显示的图标 |
| `checkedIcon` | `ReactNode` | - | 开关打开时，按钮上显示的图标 |
| `defaultChecked` | `boolean` | - | 默认是否选中 |
| `checked` | `boolean` | - | 开关是否打开 |
| `loading` | `boolean` | - | 加载中状态 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
