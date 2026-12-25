# 锚点 Anchor

跳转到页面内的小节

- 看效果：https://shanew923.github.io/design-system/#/component/anchor
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Anchor } from '@ds/react-arco';
```

## 适用

- 长详情页需要在多个分组间跳转时用锚点，保留同页阅读位置。

## 不适用

- 跳转到不同模块时用导航菜单，明确页面边界。

## 规则

- 目录顺序与正文一致，每个链接指向唯一分组。

## 示例

### 基本用法

点击分组名称只滚动右侧内容。

```tsx
import { Anchor } from '@ds/react-arco';

export default function Example() {
  return (
    <Anchor>
      <Anchor.Link href="#base" title="基本信息" />
      <Anchor.Link href="#contact" title="联系人" />
      <Anchor.Link href="#files" title="附件" />
    </Anchor>
  );
}
```

### 方向

垂直

```tsx
<Anchor direction="vertical" affix={false} hash={false} scrollContainer={host}>
  <Anchor.Link href="#base" title="基本信息" />
  <Anchor.Link href="#contact" title="联系人" />
  <Anchor.Link href="#files" title="附件" />
</Anchor>
```

水平

```tsx
<Anchor direction="horizontal" affix={false} hash={false} scrollContainer={host}>
  <Anchor.Link href="#base" title="基本信息" />
  <Anchor.Link href="#contact" title="联系人" />
  <Anchor.Link href="#files" title="附件" />
</Anchor>
```

### 隐藏轨道

```tsx
<Anchor lineless>
  <Anchor.Link href="#base" title="基本信息" />
  <Anchor.Link href="#contact" title="联系人" />
  <Anchor.Link href="#files" title="附件" />
</Anchor>
```

## 属性

### Anchor

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `animation` | `boolean` | `true` | 是否平滑滚动 |
| `direction` | `vertical \| horizontal` | `vertical` | 方向 |
| `scrollContainer` | `string \| HTMLElement \| Window` | - | 滚动容器。传入选择器或者dom元素。 |
| `boundary` | `number \| 'end' \| 'start' \| 'center' \| 'nearest'` | `start` | 滚动边界值，设置该值为数字后，将会在距离滚动容器 boundary 距离时停止滚动。 设置为 end, start, center，目标元素将会对应滚动到底部，顶部，中间位置。 |
| `hash` | `boolean` | `true` | 是否改变 hash，设置为 `false` 点击锚点不会改变页面 hash。 |
| `affix` | `boolean` | `true` | 是否固定。当设置为 `true`时，锚点组件将会嵌套在固钉 组件内 |
| `affixStyle` | `CSSProperties` | - | 通过该属性可以设置 `Affix` 组件的样式 |
| `offsetTop` | `number` | - | 距离窗口顶部达到指定偏移量后触发。即 `Affix` 固钉组件的 `offsetTop` 属性 |
| `offsetBottom` | `number` | - | 距离窗口底部达到指定偏移量后触发。 `Affix` 固钉组件的 `offsetBottom` 属性 |
| `onChange` | `(newLink: string, oldLink: string) => void` | - | 滚动时锚点改变或点击锚点时触发 |
| `onSelect` | `(newLink: string, oldLink: string) => void` | - | 点击锚点时候触发 |
| `lineless` | `boolean` | - | 没有左侧轴线的样式。 |
| `targetOffset` | `number` | - | 容器中基准线的位置相对容器顶部的偏移量，在没有设置的时候，取值为滚动容器高度的一半。当锚点到达或离开基准线的时候会更新锚点的状态。 |

### Anchor.Link

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `href` | `string` | `#` | 锚点链接 |
| `title` | `string \| ReactNode` | - | 文本内容。可以是字符串或者自定义节点。 |
