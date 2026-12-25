# 气泡卡片 Popover

在浮层中展示补充内容

- 看效果：https://shanew923.github.io/design-system/#/component/popover
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Popover, Button } from '@ds/react-arco';
```

## 适用

- 需要标题、多行说明或辅助操作时用气泡卡片，信息贴近触发位置。

## 不适用

- 只有一句解释时用文字气泡，减少阅读负担。
- 确认单项可恢复操作时用气泡确认框，提供明确的取消入口。

## 规则

- 含操作时使用点击触发，保证指针能移入卡片。

## 示例

### 基本用法

悬停查看权限说明。

```tsx
import { Button, Popover } from '@ds/react-arco';

export default function Example() {
  return (
    <Popover title="访问范围" content="项目成员均可查看任务和附件。">
      <Button>权限说明</Button>
    </Popover>
  );
}
```

### 点击与关闭

```tsx
import { useState } from 'react';
import { Button, Popover, Space } from '@ds/react-arco';

function Permissions() {
  const [open, setOpen] = useState(false);
  return (
    <Popover
      trigger="click"
      popupVisible={open}
      onVisibleChange={setOpen}
      title="访问范围"
      content={
        <Space direction="vertical">
          仅项目成员可查看附件。
          <Button size="small" onClick={() => setOpen(false)}>
            知道了
          </Button>
        </Space>
      }
    >
      <Button>查看权限</Button>
    </Popover>
  );
}
```

### 弹出方向

```tsx
<Popover position="left" title="访问范围" content="仅项目成员可见">
  <Button>左侧</Button>
</Popover>
<Popover position="top" title="访问范围" content="仅项目成员可见">
  <Button>上方</Button>
</Popover>
<Popover position="bottom" title="访问范围" content="仅项目成员可见">
  <Button>下方</Button>
</Popover>
<Popover position="right" title="访问范围" content="仅项目成员可见">
  <Button>右侧</Button>
</Popover>
```

## 属性

### Popover

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `title` | `ReactNode \| (() => ReactNode)` | - | 标题.  函数类型在 `2.48.0` 支持 |
| `disabled` | `boolean` | - | 是否禁用 |
| `content` | `ReactNode` | - | 弹出的内容 |
| `color` | `string` | - | 弹出层背景色 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以接受所有 `Trigger` 组件的参数 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | - | 弹出框挂载的节点 |
| `childrenPrefix` | `string` | - | 会在打开状态给元素加上一个类，格式为 `${childrenPrefix}-open`。 |
| `unmountOnExit` | `boolean` | `true` | 是否在隐藏的时候销毁 DOM 结构 |
| `trigger` | `TriggerProps['trigger']` | `hover` | 触发方式 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br \| left \| lt \| lb \| right \| rt \| rb` | `top` | 弹出框的方位，有 12 个方位可供选择 |
| `popupHoverStay` | `boolean` | `true` | 鼠标移入弹出框的话，弹出框会保留而不销毁 |
| `blurToHide` | `boolean` | `true` | 是否在失去焦点的时候关闭弹出框 |
| `escToClose` | `TriggerProps['escToClose']` | - | 是否允许按 Esc 关闭。 |
| `defaultPopupVisible` | `boolean` | - | 默认的弹出框状态 |
| `popupVisible` | `boolean` | - | 弹出框是打开还是关闭状态 |
| `onVisibleChange` | `(visible: boolean) => void` | - | 显示或隐藏时触发的回调 |
| `prefixCls` | `string` | - | 样式类名前缀。 |
