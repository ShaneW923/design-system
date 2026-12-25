# 颜色选择器 ColorPicker

预览并选择颜色

- 看效果：https://shanew923.github.io/design-system/#/component/color-picker
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { ColorPicker } from '@ds/react-arco';
```

## 适用

- 允许用户自定义图表或分类颜色时用颜色选择器，可直接预览结果。

## 不适用

- 只有固定业务状态时用选择器，避免随意改变状态色的含义。

## 规则

- 颜色旁保留文字名称或色值，便于核对。

## 示例

### 基本用法

选择标记色并查看色值。

```tsx
import { ColorPicker } from '@ds/react-arco';

export default function Example() {
  return <ColorPicker defaultValue="#1B66D1" showText />;
}
```

### 色值

色块

```tsx
<ColorPicker defaultValue="#1B66D1" />
```

显示色值

```tsx
<ColorPicker defaultValue="#1B66D1" showText />
```

### RGB 与透明度

```tsx
<ColorPicker format="rgb" defaultValue="#1B66D1" showText />
```

### 仅限实色

```tsx
<ColorPicker disabledAlpha showPreset defaultValue="#1B66D1" showText />
```

## 属性

### ColorPicker

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `defaultValue` | `string \| GradientColor[]` | - | 默认值 |
| `value` | `string \| GradientColor[]` | - | 颜色值，受控模式 |
| `showText` | `boolean` | - | 显示颜色值 |
| `format` | `hex \| rgb` | - | 颜色值的格式 |
| `mode` | `'single' \| 'gradient' \| ['single', 'gradient']` | `single` | 单一颜色或渐变色模式 |
| `disabled` | `boolean` | - | 禁用 |
| `size` | `default \| mini \| small \| large` | `default` | 输入框的尺寸 |
| `defaultPopupVisible` | `boolean` | - | 默认弹出框是打开还是关闭 |
| `popupVisible` | `boolean` | - | 弹出框是打开还是关闭。(受控) |
| `unmountOnExit` | `boolean` | `true` | 隐藏后是否销毁 DOM 结构 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以接受所有 Trigger 组件的 Props |
| `disabledAlpha` | `boolean` | - | 禁用透明通道 |
| `showHistory` | `boolean` | - | 显示历史颜色 |
| `historyColors` | `string[]` | - | 历史颜色的颜色数组 |
| `showPreset` | `boolean` | - | 显示预设颜色 |
| `presetColors` | `string[]` | - | 预设颜色的颜色数组 |
| `triggerElement` | `ReactNode \| ((params: { value: string \| GradientColor[]; }) => ReactNode)` | - | 自定义触发元素。 |
| `onChange` | `(value: string \| GradientColor[]) => void` | - | 颜色值改变时触发 |
| `onVisibleChange` | `(visible: boolean) => void` | - | 下拉框收起展开时触发。 |
| `renderFooter` | `() => ReactNode` | - | 自定义面板底部内容 |
