# 气泡确认框 Popconfirm

在操作按钮附近请求确认

- 看效果：https://shanew923.github.io/design-system/#/component/popconfirm
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Popconfirm, Button } from '@ds/react-arco';
```

## 适用

- 单项、低影响且可恢复的操作用气泡确认框，用户在原位置即可决定。

## 不适用

- 批量或不可恢复的操作用对话框，清楚说明范围和后果。
- 仅补充一句说明用文字气泡，需要标题或辅助操作用气泡卡片，避免误解为必须确认。

## 规则

- 确认按钮写清实际动作，保留取消入口。

## 示例

### 基本用法

在移除入口旁确认，取消后仍可重新触发。

```tsx
import { Button, Popconfirm } from '@ds/react-arco';

export default function Example() {
  return (
    <Popconfirm title="将项目移到回收站？" okText="移到回收站">
      <Button>移到回收站</Button>
    </Popconfirm>
  );
}
```

### 异步确认

```tsx
import { Button, Message, Popconfirm } from '@ds/react-arco';

<Popconfirm
  title="将此任务归档？"
  okText="归档"
  onOk={() =>
    new Promise<void>((resolve) =>
      setTimeout(() => {
        Message.success('已归档');
        resolve();
      }, 800),
    )
  }
>
  <Button>归档任务</Button>
</Popconfirm>
```

### 弹出方向

```tsx
<Popconfirm position="top" title="标为已读？" onOk={() => {}}>
  <Button>上方</Button>
</Popconfirm>
<Popconfirm position="bottom" title="标为已读？" onOk={() => {}}>
  <Button>下方</Button>
</Popconfirm>
<Popconfirm position="left" title="标为已读？" onOk={() => {}}>
  <Button>左侧</Button>
</Popconfirm>
<Popconfirm position="right" title="标为已读？" onOk={() => {}}>
  <Button>右侧</Button>
</Popconfirm>
```

## 属性

### Popconfirm

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | - | 弹出挂载的节点 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br \| left \| lt \| lb \| right \| rt \| rb` | `top` | 弹出框的方位，有 12 个方位可供选择 |
| `title` | `ReactNode \| (() => ReactNode)` | - | 标题。 函数类型在 `2.48.0` 支持 |
| `content` | `ReactNode \| (() => ReactNode)` | - | 内容.函数类型在 `2.48.0` 支持 |
| `disabled` | `boolean` | - | 是否禁用 |
| `cancelText` | `ReactNode` | - | 取消按钮文字 |
| `okText` | `ReactNode` | - | 确认按钮文字 |
| `okType` | `default \| text \| primary \| secondary \| dashed \| outline` | `primary` | 确认按钮的类型 |
| `okButtonProps` | `ButtonProps` | - | 确定按钮的参数，可接受 `Button` 组件的所有参数 |
| `cancelButtonProps` | `ButtonProps` | - | 取消按钮的参数，可接受 `Button` 组件的所有参数 |
| `onOk` | `(e: React.MouseEvent) => Promise<any> \| void` | - | 点击确认按钮的回调函数。回调函数 `event` 参数在 `2.29.0` 支持 |
| `onConfirm` | `(e: React.MouseEvent) => Promise<any> \| void` | - | 点击确认时触发。 |
| `onCancel` | `(e: React.MouseEvent) => void` | - | 点击取消按钮的回调函数。 回调函数 `event` 参数在 `2.29.0` 支持 |
| `defaultPopupVisible` | `boolean` | - | 默认弹出框是打开还是关闭 |
| `popupVisible` | `boolean` | - | 弹出框是打开还是关闭。(受控) |
| `onVisibleChange` | `(visible: boolean) => void` | - | 弹出打开和关闭触发的回调 |
| `icon` | `ReactNode` | `<IconExclamationCircleFill />` | 标题前的图标 |
| `blurToHide` | `boolean` | - | 失焦时是否隐藏浮层。 |
| `unmountOnExit` | `boolean` | `true` | 是否在隐藏的时候销毁 DOM 节点 |
| `trigger` | `TriggerProps['trigger']` | `click` | 触发方式 |
| `escToClose` | `TriggerProps['escToClose']` | - | 是否允许按 Esc 关闭。 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以接受所有 Trigger 的参数 |
| `autoFocus` | `boolean` | - | 是否自动聚焦弹出框内的可聚焦元素 |
| `focusLock` | `boolean` | - | 是否将焦点锁定在弹出框内 |
