# 图片轮播 Carousel

轮流展示图片或内容

- 看效果：https://shanew923.github.io/design-system/#/component/carousel
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Carousel } from '@ds/react-arco';
```

## 适用

- 有限区域需轮流浏览同类图片时用轮播，保留手动切换入口。

## 不适用

- 需要同时比较多张图片时用图片预览组，避免反复切换记忆。

## 规则

- 关键结论单独展示，避免用户等待轮播才能看到。

## 示例

### 基本用法

用左右箭头切换雪山、海湾和丘陵三张风景图。

```tsx
import { Carousel } from '@ds/react-arco';

export default function Example() {
  return (
    <Carousel style={{ width: 600, height: 375 }} indicatorType="dot" showArrow="hover">
      <img src="/images/cover-1.jpg" alt="第一张图片的说明" />
      <img src="/images/cover-2.jpg" alt="第二张图片的说明" />
    </Carousel>
  );
}
```

### 指示器

圆点

```tsx
<Carousel indicatorType="dot" style={{ width: "100%", aspectRatio: "8 / 5", height: "auto" }}>
  {slides}
</Carousel>
```

线条

```tsx
<Carousel indicatorType="line" style={{ width: "100%", aspectRatio: "8 / 5", height: "auto" }}>
  {slides}
</Carousel>
```

### 自动播放

```tsx
const slides = [
  <img key="1" src="/images/cover-1.jpg" alt="第一张图片的说明" />,
  <img key="2" src="/images/cover-2.jpg" alt="第二张图片的说明" />,
];

<Carousel
  autoPlay={{ interval: 4000, hoverToPause: true }}
  indicatorType="line"
  style={{ width: 600, height: 375 }}
>
  {slides}
</Carousel>
```

### 淡入淡出

```tsx
const slides = [
  <img key="1" src="/images/cover-1.jpg" alt="第一张图片的说明" />,
  <img key="2" src="/images/cover-2.jpg" alt="第二张图片的说明" />,
];

<Carousel animation="fade" showArrow="always" style={{ width: 600, height: 375 }}>
  {slides}
</Carousel>
```

### 纵向切换

```tsx
const slides = [
  <img key="1" src="/images/cover-1.jpg" alt="第一张图片的说明" />,
  <img key="2" src="/images/cover-2.jpg" alt="第二张图片的说明" />,
];

<Carousel
  direction="vertical"
  indicatorPosition="right"
  style={{ width: 600, height: 375 }}
>
  {slides}
</Carousel>
```

## 属性

### Carousel

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `currentIndex` | `number` | `0` | 当前展示索引 |
| `autoPlay` | `boolean \| { interval?: number; hoverToPause?: boolean; }` | - | 是否自动循环展示，或者传入 `{ interval: 自动切换的时间间隔(默认: 3000), hoverToPause: 鼠标悬浮时是否暂停自动切换(默认: true) }` 进行高级配置 (`2.14.0` 支持传入对象) |
| `miniRender` | `boolean` | - | 是否仅渲染满足动画效果的最少数量的 children |
| `autoPlaySpeed` | `number` | - | 自动播放间隔。 |
| `moveSpeed` | `number` | `500` | 幻灯片移动速率(ms) |
| `animation` | `slide \| card \| fade` | `slide` | 切换动画 |
| `trigger` | `click \| hover` | `click` | 幻灯片切换触发方式, click/hover 指示器 |
| `direction` | `horizontal \| vertical` | `horizontal` | 幻灯片移动方向 |
| `showArrow` | `always \| hover \| never` | `always` | 切换箭头显示时机 |
| `arrowClassName` | `string \| string[]` | - | 切换箭头样式 |
| `icons` | `{ prev?: ReactNode; next?: ReactNode; }` | - | 自定义图标 |
| `indicatorType` | `line \| dot \| slider \| never` | `dot` | 指示器类型，可为小方块和小圆点或不显示 |
| `indicatorPosition` | `bottom \| top \| left \| right \| outer \| outer-right` | `bottom` | 指示器位置 |
| `indicatorClassName` | `string \| string[]` | - | 指示器的样式 |
| `timingFunc` | `string` | `cubic-bezier(0.34, 0.69, 0.1, 1)` | 过渡速度曲线, 默认匀速 [transition-timing-function](https://developer.mozilla.org/zh-CN/docs/Web/CSS/transition-timing-function) |
| `onChange` | `(index: number, prevIndex: number, isManual: boolean) => void` | - | 幻灯片发生切换时的回调函数。 |
| `carousel` | `MutableRefObject<CarouselHandle>` | - | 用于获得带有 API 方法的 Carousel 引用。 |
