# 分割线 Divider

分隔相邻内容

- 看效果：https://shanew923.github.io/design-system/#/component/divider
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Divider } from '@ds/react-arco';
```

## 适用

- 相邻内容需要明确分组时用水平分割线，便于识别阅读边界。
- 同一行有独立的文字操作时用竖线，避免连读。

## 不适用

- 仅需拉开同组控件的距离时用间距组件，减少无意义的线条。

## 规则

- 同一组操作只在相邻项之间加竖线，首尾不加。

## 示例

### 基本用法

用分组标题划分长表单。

```tsx
import { Divider } from '@ds/react-arco';

export default function Example() {
  return <Divider orientation="left">基本信息</Divider>;
}
```

### 方向

水平

```tsx
<div>订单信息<Divider type="horizontal" />物流信息</div>
```

垂直

```tsx
<div>订单信息<Divider type="vertical" />物流信息</div>
```

## 属性

### Divider

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `type` | `horizontal \| vertical` | `horizontal` | 分割线的类型，是水平还是竖直，分别对应 `horizontal` 和 `vertical` |
| `orientation` | `left \| right \| center` | `center` | 分割线文字的位置 |
