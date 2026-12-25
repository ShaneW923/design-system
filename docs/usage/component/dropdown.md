# 下拉菜单 Dropdown

通过按钮或文字展开更多操作

- 看效果：https://shanew923.github.io/design-system/#/component/dropdown
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Dropdown, Menu, Button, Message } from '@ds/react-arco';
```

## 适用

- 同一对象下有多个低频操作时用下拉菜单，节省常驻空间。

## 不适用

- 选择表单字段值时用选择器，选完能直接核对当前值。

## 规则

- 高频主操作直接展示，菜单项写明动作及范围。

## 示例

### 基本用法

把次要导出动作收进菜单。

```tsx
import { Button, Dropdown, Menu } from '@ds/react-arco';

const list = (
  <Menu>
    <Menu.Item key="selected">导出所选</Menu.Item>
    <Menu.Item key="all">导出全部</Menu.Item>
  </Menu>
);

export default function Example() {
  return (
    <Dropdown trigger="click" position="bl" droplist={list}>
      <Button>导出</Button>
    </Dropdown>
  );
}
```

### 位置

左对齐

```tsx
<Dropdown trigger="click" position="bl" droplist={list}><Button>导出</Button></Dropdown>
```

右对齐

```tsx
<Dropdown trigger="click" position="br" droplist={list}><Button>导出</Button></Dropdown>
```

### 悬停打开

```tsx
import { Button, Dropdown, Menu, Message } from '@ds/react-arco';
import { IconDown } from '@ds/react-arco/icon';

const actions = (
  <Menu onClickMenuItem={(key) => Message.success('已选择' + key)}>
    <Menu.Item key="导出所选">导出所选</Menu.Item>
    <Menu.Item key="导出全部">导出全部</Menu.Item>
  </Menu>
);

<Dropdown droplist={actions}>
  <Button>
    导出 <IconDown />
  </Button>
</Dropdown>
```

### 点击打开

```tsx
import { Button, Dropdown, Menu, Message } from '@ds/react-arco';
import { IconDown } from '@ds/react-arco/icon';

const actions = (
  <Menu onClickMenuItem={(key) => Message.success('已选择' + key)}>
    <Menu.Item key="导出所选">导出所选</Menu.Item>
    <Menu.Item key="导出全部">导出全部</Menu.Item>
  </Menu>
);

<Dropdown trigger="click" droplist={actions}>
  <Button>
    导出 <IconDown />
  </Button>
</Dropdown>
```

### 组合按钮

```tsx
const actions = (
  <Menu onClickMenuItem={(key) => Message.success('已选择' + key)}>
    <Menu.Item key="导出所选">导出所选</Menu.Item>
    <Menu.Item key="导出全部">导出全部</Menu.Item>
  </Menu>
);

<Dropdown.Button
  onClick={() => Message.success('已选择导出当前页')}
  type="primary"
  droplist={actions}
>
  导出当前页
</Dropdown.Button>
```

### 右键菜单

```tsx
const actions = (
  <Menu onClickMenuItem={(key) => Message.success('已选择' + key)}>
    <Menu.Item key="导出所选">导出所选</Menu.Item>
    <Menu.Item key="导出全部">导出全部</Menu.Item>
  </Menu>
);

<Dropdown trigger="contextMenu" droplist={actions}>
  <Button>右键查看导出选项</Button>
</Dropdown>
```

## 属性

### Dropdown

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `droplist` | `ReactNode` | - | 下拉框的内容 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br` | `bl` | 下拉框的弹出位置 |
| `trigger` | `TriggerProps['trigger']` | `hover` | 触发下拉框弹出的方式 |
| `disabled` | `boolean` | - | 是否禁用弹出 |
| `unmountOnExit` | `boolean` | `true` | 隐藏后是否销毁 DOM 结构 |
| `defaultPopupVisible` | `boolean` | - | 控制下拉框是否默认打开 |
| `popupVisible` | `boolean` | - | 控制下拉框是否打开（受控模式） |
| `triggerProps` | `Partial<TriggerProps>` | - | 弹出框下可接受所有 `Trigger` 组件的 `Props` |
| `onVisibleChange` | `(visible: boolean) => void` | - | 弹出框打开/关闭时会触发 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | - | 弹出框挂在的父级节点 |

### Dropdown.Button

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br` | `br` | 下拉框的弹出位置 |
| `size` | `mini \| small \| default \| large` | - | 等同于 `Button` 的 size |
| `type` | `default \| primary \| secondary \| dashed \| outline \| text` | `default` | 等同于 `Button` 的 type |
| `buttonProps` | `ButtonProps` | - | 接收 button 按钮的所有 Props，应用于左侧按钮 |
| `icon` | `ReactNode` | `<IconMore />` | 右侧显示内容，可以是 icon 或者任意 dom 元素 |
| `buttonsRender` | `(buttons: ReactNode[]) => ReactNode[]` | - | 自定义两个按钮的渲染 |
| `onClick` | `(e: Event) => void` | - | 左侧按钮的点击事件 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `triggerProps` | `Partial<TriggerProps>` | - | 弹出框下可接受所有 `Trigger` 组件的 `Props` |
| `getPopupContainer` | `(node: HTMLElement) => Element` | - | 弹出框挂在的父级节点 |
| `disabled` | `boolean` | - | 是否禁用弹出 |
| `unmountOnExit` | `boolean` | `true` | 隐藏后是否销毁 DOM 结构 |
| `trigger` | `TriggerProps['trigger']` | `hover` | 触发下拉框弹出的方式 |
| `defaultPopupVisible` | `boolean` | - | 控制下拉框是否默认打开 |
| `popupVisible` | `boolean` | - | 控制下拉框是否打开（受控模式） |
| `onVisibleChange` | `(visible: boolean) => void` | - | 弹出框打开/关闭时会触发 |
| `droplist` | `ReactNode` | - | 下拉框的内容 |
