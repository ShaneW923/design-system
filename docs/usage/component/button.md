# 按钮 Button

点击按钮触发保存、新建等操作

- 看效果：https://shanew923.github.io/design-system/#/component/button
- 尺寸、颜色和改动：[button.md](../../components/button.md)

## 引用

```tsx
import { Button } from '@ds/react-arco';
```

## 适用

- 主要 · 页面或弹窗里最重要的一个操作：提交、保存、新建
- 次要 · 默认按钮：取消、返回、一般操作
- 线框 · 需要强调、但不是主要操作；或主要按钮旁的并列重要操作
- 虚线 · 添加类操作：添加一行、上传区域
- 文字 · 弱操作、表格行内操作、卡片右上角操作
- 危险（主要） · 不可撤销的操作：删除、停用；通常在二次确认弹窗里

## 不适用

- 成功 / 警告状态的按钮（status="success" / "warning"）不建议使用：按钮表示操作，不表示状态。
- 危险操作在二次确认前不使用实底危险按钮。

## 规则

- 一个区域只放一个主要按钮；按钮组里主要按钮统一放在最右（弹窗、抽屉、页面吸底操作栏都一样）。
- 同一行的按钮用同一档尺寸。表格行内操作用文字按钮 + 迷你或小号。
- 危险操作默认用次要或线框样式的危险按钮，在二次确认里才用实底危险按钮。
- 成功 / 警告状态的按钮（status="success" / "warning"）不建议使用：按钮表示操作，不表示状态。
- 按钮文字 2～4 个字为宜，动词开头；不加句号。

## 示例

### 基本用法

按操作的重要程度选择类型，同一组操作只突出一个主要按钮。

```tsx
<Button type="primary">保存</Button>
<Button>取消</Button>
<Button type="outline">导入</Button>
<Button type="dashed">添加一行</Button>
<Button type="text">编辑</Button>
<Button type="primary" status="danger">删除</Button>
```

### 状态

六种类型在默认、悬停、按下、禁用时的样式。

```tsx
<Button type="primary" disabled>保存</Button>
<Button type="primary" loading>保存</Button>
```

### 尺寸

默认使用 32。同一行的按钮使用相同尺寸。

```tsx
<Button type="primary" size="small">保存</Button>
```

### 图标按钮

图标位于文字左侧。仅显示图标时，需提供操作名称提示。

```tsx
<Button type="primary" icon={<IconPlus />}>新建</Button>
<Button icon={<IconDownload />}>下载</Button>
<Tooltip content="搜索">
  <Button icon={<IconSearch />} aria-label="搜索" />
</Tooltip>
```

### 加载

提交期间显示加载状态，并禁止重复点击。

```tsx
<Button type="primary" loading={loading} onClick={submit}>提交</Button>
```

### 危险操作

页面中使用次要或线框危险按钮，二次确认弹窗中使用实底危险按钮。

```tsx
<Button status="danger" onClick={confirmDelete}>删除</Button>
<Button type="outline" status="danger">停用</Button>

function confirmDelete() {
  Modal.confirm({
    title: '删除这条记录？',
    content: '删除后不可恢复。',
    okText: '删除',
    okButtonProps: { status: 'danger' },
  });
}
```

### 操作组合

主要按钮位于一组操作的最右侧。

```tsx
<Space>
  <Button>取消</Button>
  <Button type="primary">保存</Button>
</Space>
```

## 属性

### Button

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `htmlType` | `button \| submit \| reset` | `button` | 原生按钮类型，用于提交或重置表单。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `type` | `default \| primary \| secondary \| dashed \| text \| outline` | `default` | 按钮类型。default 和 secondary 均显示次要按钮，outline 为线框按钮，dashed 为虚线按钮。 |
| `status` | `warning \| danger \| success \| default` | `default` | 按钮状态 |
| `size` | `mini \| small \| default \| large` | `default` | 按钮的尺寸 |
| `shape` | `circle \| round \| square` | `square` | 按钮形状。circle 为圆形，round 为全圆角，square 为常规矩形。 |
| `href` | `string` | - | 设置跳转地址后，按钮使用链接元素渲染。 |
| `target` | `string` | - | a 链接的 target 属性，href 存在时生效 |
| `anchorProps` | `HTMLProps<HTMLAnchorElement>` | - | a 链接的原生属性，href 存在时生效 |
| `disabled` | `boolean` | - | 是否禁用 |
| `loading` | `boolean` | - | 按钮是否是加载状态 |
| `loadingFixedWidth` | `boolean` | - | 当 loading 的时候，不改变按钮的宽度。 |
| `icon` | `ReactNode` | - | 设置按钮的图标 |
| `iconOnly` | `boolean` | - | 仅显示图标，宽高相等。传入 icon 且没有 children 时，默认开启。 |
| `long` | `boolean` | - | 按钮宽度随容器自适应。 |
| `onClick` | `(e: Event) => void` | - | 点击按钮的回调 |
