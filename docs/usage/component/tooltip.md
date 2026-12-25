# 文字气泡 Tooltip

悬停查看简短说明

- 看效果：https://shanew923.github.io/design-system/#/component/tooltip
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Tooltip, Button } from '@ds/react-arco';
```

## 适用

- 截断文本或图标需一句解释时用文字气泡，避免占用常驻空间。

## 不适用

- 需要标题或操作时用气泡卡片，容纳更多信息。
- 单项可恢复操作需要确认时用气泡确认框，给出明确选择。

## 规则

- 只放一句补充说明，不放操作；需要标题或操作用气泡卡片（Popover）。

## 示例

### 基本用法

悬停查看统计范围。

```tsx
import { Button, Tooltip } from '@ds/react-arco';

export default function Example() {
  return (
    <Tooltip content="包含已归档的项目">
      <Button>项目总数</Button>
    </Tooltip>
  );
}
```

### 四个方向

```tsx
<Tooltip position="top" content="一句补充说明">
  <Button>上方</Button>
</Tooltip>
<Tooltip position="bottom" content="一句补充说明">
  <Button>下方</Button>
</Tooltip>
<Tooltip position="left" content="一句补充说明">
  <Button>左侧</Button>
</Tooltip>
<Tooltip position="right" content="一句补充说明">
  <Button>右侧</Button>
</Tooltip>
```

### 点击触发

```tsx
<Tooltip trigger="click" content="包含已归档项目">
  <Button>项目总数</Button>
</Tooltip>
```

## 属性

### Tooltip

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `trigger` | `TriggerProps['trigger']` | `hover` | 触发方式 |
| `escToClose` | `TriggerProps['escToClose']` | - | 是否允许按 Esc 关闭。 |
| `content` | `ReactNode` | - | 弹出的内容 |
| `color` | `string` | - | 弹出层背景色 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | - | 弹出框挂载的节点 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br \| left \| lt \| lb \| right \| rt \| rb` | `top` | 弹出框的方位，有 12 个方位可供选择 |
| `mini` | `boolean` | - | 迷你尺寸 |
| `prefixCls` | `string` | - | 样式类名前缀。 |
| `unmountOnExit` | `boolean` | `true` | 是否在隐藏的时候销毁 DOM 结构 |
| `defaultPopupVisible` | `boolean` | - | 默认的弹出框状态 |
| `popupVisible` | `boolean` | - | 弹出框是打开还是关闭状态 |
| `onVisibleChange` | `(visible: boolean) => void` | - | 显示或隐藏时触发的回调 |
| `popupHoverStay` | `boolean` | `true` | 鼠标移入弹出框的话，弹出框会保留而不销毁 |
| `blurToHide` | `boolean` | `true` | 是否在失去焦点的时候关闭弹出框 |
| `disabled` | `boolean` | - | 是否禁用弹出 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以接受所有 `Trigger` 组件的参数 |
| `childrenPrefix` | `string` | - | 会在打开状态给元素加上一个类，格式为 `${childrenPrefix}-open`。 |
