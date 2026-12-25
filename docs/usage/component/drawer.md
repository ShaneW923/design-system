# 抽屉 Drawer

从侧边展开表单或详情

- 看效果：https://shanew923.github.io/design-system/#/component/drawer
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Button, Drawer, Input } from '@ds/react-arco';
```

## 适用

- 需要边看列表边编辑时用抽屉，保留原页面作参照。
- 字段较多或查看长详情时用抽屉，内容可在侧边独立滚动。

## 不适用

- 不超过八个字段且无需对照时用对话框，集中完成输入。
- 批量或不可恢复的操作用确认对话框，明确说明影响。

## 规则

- 表单抽屉宽 480，详情抽屉宽 560，主要按钮在最右侧。

## 示例

### 基本用法

从侧边编辑项目，关闭后保留列表位置。

```tsx
import { useState } from 'react';
import { Button, Drawer, Form, Input } from '@ds/react-arco';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>编辑项目</Button>
      <Drawer
        title="编辑项目"
        visible={open}
        width={480}
        okText="保存"
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        <Form layout="vertical">
          <Form.Item label="项目名称" field="name" initialValue="客户管理">
            <Input placeholder="请输入项目名称" />
          </Form.Item>
          <Form.Item label="负责人" field="owner">
            <Input placeholder="请输入负责人" />
          </Form.Item>
        </Form>
      </Drawer>
    </>
  );
}
```

### 方向

右侧

```tsx
<Drawer visible={open} placement="right" title="编辑项目" onCancel={close} onOk={save}>{form}</Drawer>
```

左侧

```tsx
<Drawer visible={open} placement="left" title="编辑项目" onCancel={close} onOk={save}>{form}</Drawer>
```

### 查看详情

```tsx
import { useState } from 'react';
import { Button, Descriptions, Drawer } from '@ds/react-arco';

const project = [
  { label: '项目名称', value: '客户管理' },
  { label: '负责人', value: '林宁' },
  { label: '交付日期', value: '2026-12-28' },
];

function ProjectDetail() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>查看详情</Button>
      <Drawer
        title="项目详情"
        visible={open}
        width={480}
        footer={null}
        onCancel={() => setOpen(false)}
      >
        <Descriptions column={1} data={project} />
      </Drawer>
    </>
  );
}
```

### 底部抽屉

```tsx
import { useState } from 'react';
import { Button, Descriptions, Drawer } from '@ds/react-arco';

const project = [
  { label: '项目名称', value: '客户管理' },
  { label: '负责人', value: '林宁' },
  { label: '交付日期', value: '2026-12-28' },
];

function BottomDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>查看详情</Button>
      <Drawer
        title="项目详情"
        placement="bottom"
        visible={open}
        height={280}
        footer={null}
        onCancel={() => setOpen(false)}
      >
        <Descriptions column={1} data={project} />
      </Drawer>
    </>
  );
}
```

## 属性

### Drawer

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `zIndex` | `number` | - | 设置抽屉的 zIndex |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `wrapClassName` | `string \| string[]` | - | 设置外层容器的类名 |
| `title` | `ReactNode` | - | 弹出框的标题（设置为 null 时，不显示标题栏） |
| `footer` | `ReactNode` | - | 自定义按钮确认和取消按钮，为 null 的话没有按钮组 |
| `headerStyle` | `CSSProperties` | - | 头部的样式 |
| `bodyStyle` | `CSSProperties` | - | 内容区域的样式 |
| `maskStyle` | `CSSProperties` | - | 设置遮罩层的样式 |
| `okText` | `ReactNode` | - | 确认按钮文案 |
| `cancelText` | `ReactNode` | - | 取消按钮文案 |
| `okButtonProps` | `ButtonProps` | - | 确认按钮的 props |
| `cancelButtonProps` | `ButtonProps` | - | 取消按钮的 props |
| `placement` | `top \| right \| bottom \| left` | `right` | 抽屉的方向 `top` `right` `bottom` `left` |
| `width` | `string \| number` | `250` | 抽屉的宽度，`placement`为 `left` `right` 时生效 |
| `height` | `string \| number` | `250` | 抽屉的高度，`placement`为 `top` `bottom` 时生效 |
| `escToExit` | `boolean` | `true` | 按 `ESC` 键关闭 |
| `mask` | `boolean` | `true` | 是否显示遮罩 |
| `visible` | `boolean` | - | 是否显示弹出框 |
| `closable` | `boolean` | `true` | 是否显示右上角关闭按钮 |
| `closeIcon` | `ReactNode` | - | 自定义右上角关闭按钮 |
| `maskClosable` | `boolean` | `true` | 点击蒙层是否可以关闭 |
| `confirmLoading` | `boolean` | - | 确认按钮是否为加载中状态 |
| `mountOnEnter` | `boolean` | `true` | 是否在初次打开对话框时才渲染 dom。 |
| `unmountOnExit` | `boolean` | - | 是否在隐藏的时候销毁 DOM 结构 |
| `onOk` | `(e: Event) => void` | - | 点击确认按钮的回调 |
| `onCancel` | `(e: MouseEvent \| Event) => void` | - | 关闭弹出框的回调 |
| `afterOpen` | `() => void` | - | 抽屉打开之后的回调 |
| `afterClose` | `() => void` | - | 抽屉关闭之后的回调 |
| `getPopupContainer` | `() => Element` | `() => document.body` | 指定弹出框挂载的父节点 |
| `getChildrenPopupContainer` | `(node: HTMLElement) => Element` | - | 抽屉里的弹出框 `Select` `Tooltip` 等挂载的容器，默认挂载在对话框内。 |
| `autoFocus` | `boolean` | `true` | 是否默认聚焦第一个可聚焦元素，只在 `focusLock` 开启时生效。 |
| `focusLock` | `boolean` | `true` | 是否将焦点锁定在弹出框内。 |
