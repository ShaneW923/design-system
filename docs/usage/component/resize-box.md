# 伸缩框 ResizeBox

拖动调整面板大小

- 看效果：https://shanew923.github.io/design-system/#/component/resize-box
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { ResizeBox } from '@ds/react-arco';
```

## 适用

- 列表与详情需要并排对照且阅读重点经常变化时用伸缩框，用户可调节可见范围。

## 不适用

- 固定比例排版用栅格，避免引入多余的拖动操作。

## 规则

- 分隔条两侧保留足以阅读核心内容的最小空间。

## 示例

### 基本用法

拖动分隔条调整列表与详情的宽度。

```tsx
import { ResizeBox } from '@ds/react-arco';

export default function Example() {
  return (
    <ResizeBox.Split
      direction="horizontal"
      min={0.3}
      max={0.7}
      style={{ height: 248, border: '1px solid var(--ds-color-border-medium)' }}
      panes={[<div key="list">客户列表</div>, <div key="detail">客户详情</div>]}
    />
  );
}
```

### 分栏方向

左右

```tsx
<ResizeBox.Split direction="horizontal" style={{height:248}} min={0.3} max={0.7} panes={[customerList,customerDetail]} />
```

上下

```tsx
<ResizeBox.Split direction="vertical" style={{height:248}} min={0.3} max={0.7} panes={[customerList,customerDetail]} />
```

### 嵌套分栏

```tsx
const splitStyle = {
  height: 256,
  border: '1px solid var(--ds-color-border-medium)',
  borderRadius: 'var(--ds-radius-8)',
};

const list = (
  <div key="list" style={{ padding: 'var(--ds-space-12)' }}>
    客户列表<p>星河科技</p>
    <p>辰光物流</p>
  </div>
);

const details = (
  <div key="detail" style={{ padding: 'var(--ds-space-12)' }}>
    客户详情<p>星河科技 · 林宁</p>
  </div>
);

<ResizeBox.Split
  style={splitStyle}
  min={0.25}
  max={0.65}
  panes={[
    list,
    <ResizeBox.Split
      key="detail"
      direction="vertical"
      style={{ height: '100%' }}
      panes={[
        details,
        <div key="note" style={{ padding: 'var(--ds-space-12)' }}>
          备注<p>请于周五回访。</p>
        </div>,
      ]}
    />,
  ]}
/>
```

## 属性

### ResizeBox

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `width` | `number` | - | 宽度，受控属性 |
| `height` | `number` | - | 高度，受控属性 |
| `component` | `string` | `div` | 伸缩框的 html 标签 |
| `directions` | `Array<'left' \| 'right' \| 'top' \| 'bottom'>` | `['right']` | 可以进行伸缩的边，有上、下、左、右可以使用，默认是右方向。 |
| `resizeIcons` | `{ top?: ReactNode; bottom?: ReactNode; left?: ReactNode; right?: ReactNode; }` | `{}` | 定制伸缩杆的图标，四个方向都支持定制。 |
| `resizeTriggers` | `{ top?: ReactNode; bottom?: ReactNode; left?: ReactNode; right?: ReactNode; }` | `{}` | 定制伸缩杆的内容，四个方向都支持定制。 |
| `onMovingStart` | `() => void` | - | 开始拖拽之前的回调 |
| `onMoving` | `(e: MouseEvent, size: { width: number; height: number; }) => void` | - | 拖拽中的回调 |
| `onMovingEnd` | `() => void` | - | 拖拽结束之后的回调 |

### ResizeBox.Split

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `component` | `string` | `div` | 分割框的 html 标签 |
| `direction` | `horizontal \| vertical \| horizontal-reverse \| vertical-reverse` | `horizontal` | 分割方向分为水平 `horizontal` 和垂直 `vertical`，默认是水平分割 |
| `icon` | `ReactNode` | - | 定制伸缩杆的图标 |
| `trigger` | `ReactNode` | - | 定制伸缩杆的内容 |
| `size` | `number \| string` | `0.5` | 分割的大小，可以是 0~1 代表百分比，或具体数值的像素，如 300px |
| `min` | `number \| string` | - | 最小阈值 |
| `max` | `number \| string` | - | 最大阈值 |
| `panes`（必填） | `ReactNode[]` | - | 面板，[firstPane, secondPane] |
| `disabled` | `boolean` | - | 禁用 |
| `onMovingStart` | `() => void` | - | 开始拖拽之前的回调 |
| `onMoving` | `(e: MouseEvent, size: number \| string) => void` | - | 拖拽中的回调 |
| `onMovingEnd` | `() => void` | - | 拖拽结束之后的回调 |
| `onPaneResize` | `(paneContainers: HTMLElement[]) => void` | - | 面板大小变化的回调 |

### ResizeBox.SplitGroup

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `component` | `string` | `div` | 分割框的 html 标签 |
| `direction` | `horizontal \| vertical` | `horizontal` | 分割方向分为水平 `horizontal` 和垂直 `vertical`，默认是水平分割 |
| `icon` | `ReactNode` | - | 定制伸缩杆的图标 |
| `panes`（必填） | `SplitGroupPane[]` | - | 面板 |
| `onMovingStart` | `(activeIndex: number) => void` | - | 开始拖拽之前的回调 |
| `onMoving` | `(e: MouseEvent, size: string[], activeIndex: number) => void` | - | 拖拽中的回调, `size` 参数是各个面板占的像素值 |
| `onMovingEnd` | `(activeIndex: number) => void` | - | 拖拽结束之后的回调 |
| `onPaneResize` | `(paneContainers: HTMLElement[]) => void` | - | 面板大小变化的回调 |
