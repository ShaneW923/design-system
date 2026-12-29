# 触发器 Trigger

按指定方式打开浮层

- 看效果：https://shanew923.github.io/design-system/#/component/trigger
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Trigger, Button } from '@ds/react-arco';
```

## 适用

- 自定义浮层需要特殊定位和触发行为时用触发器，能独立控制显示条件。

## 不适用

- 只有一句解释时用文字气泡，减少自定义配置。
- 标准操作菜单用下拉菜单，沿用已有的菜单交互。

## 规则

- 明确打开与关闭方式，收起后仍能回到触发入口。

## 示例

### 基本用法

点击按钮切换自定义内容的显示。

```tsx
import { Button, Trigger } from '@ds/react-arco';

export default function Example() {
  return (
    <Trigger
      trigger="click"
      popupAlign={{ bottom: 8 }}
      popup={() => (
        <div
          style={{
            padding: 'var(--ds-space-8) var(--ds-space-12)',
            borderRadius: 'var(--ds-radius-8)',
            background: 'var(--ds-color-background-elevated)',
            boxShadow: 'var(--ds-shadow-2)',
          }}
        >
          本月新增 12 项
        </div>
      )}
    >
      <Button>查看摘要</Button>
    </Trigger>
  );
}
```

### 位置

上方

```tsx
<Trigger trigger="click" position="top" popup={()=>panel}><Button>摘要</Button></Trigger>
```

下方

```tsx
<Trigger trigger="click" position="bottom" popup={()=>panel}><Button>摘要</Button></Trigger>
```

### 悬停触发

```tsx
function summary() {
  return (
    <div
      style={{
        padding: 'var(--ds-space-16)',
        background: 'var(--ds-color-background-elevated)',
        boxShadow: 'var(--ds-shadow-2)',
        borderRadius: 'var(--ds-radius-8)',
      }}
    >
      本月新增 12 个项目
    </div>
  );
}

<Trigger trigger="hover" popup={summary}>
  <Button>悬停查看摘要</Button>
</Trigger>
```

### 聚焦触发

```tsx
function summary() {
  return (
    <div
      style={{
        padding: 'var(--ds-space-16)',
        background: 'var(--ds-color-background-elevated)',
        boxShadow: 'var(--ds-shadow-2)',
        borderRadius: 'var(--ds-radius-8)',
      }}
    >
      本月新增 12 个项目
    </div>
  );
}

<Trigger trigger="focus" popup={summary}>
  <Button>聚焦查看摘要</Button>
</Trigger>
```

## 属性

### Trigger

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `style` | `CSSProperties` | - | 弹出框（外部）的样式 |
| `popupStyle` | `CSSProperties` | - | 弹出框（内部）的样式 |
| `alignPoint` | `boolean` | - | 弹出层跟随鼠标位置 |
| `autoAlignPopupWidth` | `boolean` | - | 自动对齐子元素的宽度设置弹出框的宽度 |
| `autoAlignPopupMinWidth` | `boolean` | - | 自动对齐子元素的宽度设置弹出框的最小宽度 |
| `classNames` | `string` | `fadeIn` | 动画类名 |
| `duration` | `number \| { exit?: number; enter?: number; appear?: number; }` | `200` | 动画过渡时间 |
| `childrenPrefix` | `string` | - | 设置这个参数后，打开弹出后，children 上会添加一个名为 `${childrenPrefix}-open` 的类。 |
| `disabled` | `boolean` | - | 是否禁用 |
| `mouseEnterDelay` | `number` | `100` | mouseenter 触发延时的毫秒数 |
| `mouseLeaveDelay` | `number` | `100` | mouseleave 触发延时的毫秒数 |
| `focusDelay` | `number` | - | focus 触发延时的毫秒数 |
| `getDocument` | `() => Element` | `() => window.document` | 在该元素上执行 clickOutside，触发弹出框关闭 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | - | 设置弹出内容所插入的父元素 |
| `unmountOnExit` | `boolean` | `true` | 隐藏后是否销毁 DOM 结构 |
| `trigger` | `'hover' \| 'click' \| 'focus' \| 'contextMenu' \| Array<'hover' \| 'click' \| 'focus' \| 'contextMenu'>` | `hover` | 触发方式 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br \| left \| lt \| lb \| right \| rt \| rb` | `bottom` | 弹出位置，一共有 12 个方位可供选择 |
| `popup` | `() => ReactNode` | - | 弹出框的内容 |
| `autoFitPosition` | `boolean` | `true` | 是否根据空间自动调整弹出框的位置。 |
| `boundaryDistance` | `{ left?: number; bottom?: number; } \| { left?: number; top?: number; } \| { right?: number; bottom?: number; } \| { right?: number; top?: number; }` | - | 默认弹出层位置会根据视口边界进行定位及微调，此参数可以设置到视口边界一定距离时即进行定位调整。仅在 autoFitPosition=true 且 alignPoint=false 生效。 |
| `popupHoverStay` | `boolean` | `true` | 是否在鼠标移出触发节点，移入弹出框时保留弹出框。 |
| `blurToHide` | `boolean` | `true` | 是否在触发节点失去焦点的时候关闭弹出框，仅在 `trigger` 中含有 `focus` 时生效 |
| `mouseLeaveToClose` | `boolean` | `true` | 是否在鼠标移出触发节点和弹出层的时候关闭弹出层 |
| `clickToClose` | `boolean` | - | 是否能通过点击触发节点来关闭弹出框。trigger 包含 click, contextMenu 时，默认为 true。否则为 false |
| `clickOutsideToClose` | `boolean \| { capture: boolean; }` | `true` | 是否在点击空白处（触发节点和弹出框以外的区域）时关闭弹出层。 关闭时会触发 `onVisibleChange`。默认是在冒泡阶段触发该逻辑，可设置 `{ capture: true }` 指定捕获阶段触发 |
| `escToClose` | `boolean` | - | 是否允许按 `ESC` 键关闭弹出框。 |
| `containerScrollToClose` | `boolean` | - | 是否在容器滚动时关闭弹出框 |
| `onClick` | `(e: any) => void` | - | 按钮点击事件（`trigger` 包含 `click` 时生效） |
| `onClickOutside` | `Function` | - | 点击触发节点和弹出框以外的区域的回调。 |
| `popupAlign` | `{ left?: number \| [number, number]; right?: number \| [number, number]; top?: number \| [number, number]; bottom?: number \| [number, number]; }` | `{}` | 调整弹出框的位置，有四个属性值，`left`, `right`, `top`, `bottom`，分别表示向该方向移动几个像素。 具体可查看 示例 |
| `defaultPopupVisible` | `boolean` | - | 默认弹出框开启或关闭 |
| `popupVisible` | `boolean` | - | 设置弹出框开启或关闭 |
| `onVisibleChange` | `(visible: boolean) => void` | - | 显示或隐藏时触发的回调 |
| `autoFixPosition` | `boolean` | `true` | 当内容发生变化导致内容区域尺寸发生变化，自动进行重新定位。 |
| `showArrow` | `boolean` | - | 是否展示箭头元素 |
| `arrowProps` | `HTMLAttributes<HTMLDivElement>` | - | 箭头元素的所有 html 参数 |
| `updateOnScroll` | `boolean` | - | 是否在容器滚动时更新弹出框的位置 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `getTargetDOMNode` | `() => HTMLElement` | - | 获取触发元素。 |
