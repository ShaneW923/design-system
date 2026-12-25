# 返回顶部 BackTop

返回滚动区域顶部

- 看效果：https://shanew923.github.io/design-system/#/component/back-top
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { BackTop, Button } from '@ds/react-arco';
```

## 适用

- 长列表经常需要回到顶部修改筛选条件时用返回顶部，减少连续滚动。

## 不适用

- 需前往某个指定分组时用锚点，直接抵达目标位置。

## 规则

- 返回入口绑定实际滚动区域，回到顶部后隐藏。

## 示例

### 基本用法

滚动一百像素后在容器内显示返回入口。

```tsx
import { BackTop } from '@ds/react-arco';

export default function Example() {
  return <BackTop visibleHeight={200} />;
}
```

### 返回入口

默认图标

```tsx
<BackTop target={()=>scroller.current!} visibleHeight={100} style={{position:"absolute",right:18,bottom:18}} />
```

文字按钮

```tsx
<BackTop target={()=>scroller.current!} visibleHeight={100} style={{position:"absolute",right:18,bottom:18}}><Button size="small" type="primary">回到首条</Button></BackTop>
```

## 属性

### BackTop

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `visibleHeight` | `number` | `400` | 当滚动到这个高度时，显示返回顶部按钮。 |
| `target` | `() => HTMLElement \| Window` | `() => window` | 设置需要监听其滚动事件的元素，值为一个返回对应 `DOM` 元素的函数。 |
| `onClick` | `() => void` | - | 点击返回顶部时的回调函数。 |
| `easing` | `string` | `quartOut` | 滚动到顶部的缓动方式类型, 所有类型：[easing](https://github.com/PengJiyuan/b-tween)。 |
| `duration` | `number` | `400` | 滚动到顶部的时间。 |
