# 对话框 Modal

在弹窗中填写信息，通过底部按钮确认或取消

- 看效果：https://shanew923.github.io/design-system/#/component/modal
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Button, Modal, Input } from '@ds/react-arco';
```

## 适用

- 新建或编辑不超过八个字段且无需参照列表时，用对话框集中完成输入。
- 批量删除或不可恢复的操作需要用户明确确认，用对话框说明影响并中断当前操作。

## 不适用

- 需要边看列表边编辑或内容较多时用抽屉，保留上下文。
- 可恢复的单项移除用气泡确认框，就地确认即可。
- 无需决策的保存成功用全局提示，避免打断操作。

## 规则

- 字段少（≤ 8 个）的新建 / 编辑用弹窗；需要对照列表或内容较多用抽屉。确认弹窗规则见 基础规范 · 交互「危险操作」。
- 抽屉宽度：表单 480、详情 560。按钮组主要按钮统一在最右。

## 示例

### 基本用法

把短表单放进对话框，保存或取消后回到原页面。

```tsx
import { useState } from 'react';
import { Button, Modal, Form, Input } from '@ds/react-arco';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>新建项目</Button>
      <Modal
        title="新建项目"
        visible={open}
        okText="保存"
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        <Form layout="vertical">
          <Form.Item label="项目名称" field="name">
            <Input placeholder="请输入项目名称" />
          </Form.Item>
          <Form.Item label="负责人" field="owner">
            <Input placeholder="请输入负责人" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
```

### 提交状态

可提交

```tsx
<Modal visible={open} title="新建项目" okText="保存" onOk={save} onCancel={close}>{form}</Modal>
```

提交中

```tsx
<Modal visible={open} title="新建项目" okText="保存" confirmLoading onOk={save} onCancel={close}>{form}</Modal>
```

### 确认弹窗

```tsx
import { Button, Message, Modal } from '@ds/react-arco';

<Button
  status="danger"
  onClick={() =>
    Modal.confirm({
      title: '删除项目「客户管理」？',
      content: '删除后不可恢复。',
      okText: '删除',
      okButtonProps: { status: 'danger' },
      onOk: () =>
        new Promise<void>((resolve) =>
          setTimeout(() => {
            Message.success('已删除');
            resolve();
          }, 600),
        ),
    })
  }
>
  删除示例项目
</Button>
```

### 信息说明

```tsx
<Button
  onClick={() =>
    Modal.info({
      title: '导入说明',
      content: '使用第一行作为列名，空白行将被跳过。',
      okText: '知道了',
    })
  }
>
  查看导入说明
</Button>
```

## 属性

### Modal

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `onCancel` | `() => void` | - | 关闭弹出框的回调 |
| `onOk` | `(e?: MouseEvent) => Promise<any> \| void` | - | 点击确认按钮的回调 |
| `onConfirm` | `(e?: MouseEvent) => Promise<any> \| void` | - | 点击确认时触发。 |
| `getPopupContainer` | `() => Element` | `() => document.body` | 指定弹出框挂载的父节点 |
| `getChildrenPopupContainer` | `(node: HTMLElement) => Element` | - | 对话框里的弹出框 `Select` `Tooltip` 等挂载的容器，默认挂载在对话框内。 |
| `title` | `string \| ReactNode` | - | 弹出框的标题 |
| `visible` | `boolean` | - | 弹出框是否可见 |
| `mask` | `boolean` | `true` | 是否显示遮罩 |
| `simple` | `boolean` | - | 简洁模式的样式，没有分割线，底部按钮居中显示。默认通过方法调用的提示类型的弹窗会展示`simple`样式。设置为true时，默认不显示右上角关闭图标 |
| `okText` | `ReactNode` | - | 确认按钮文案 |
| `cancelText` | `ReactNode` | - | 取消按钮文案 |
| `okButtonProps` | `ButtonProps` | - | 确认按钮的 props |
| `cancelButtonProps` | `ButtonProps` | - | 取消按钮的 props |
| `footer` | `ReactNode \| ((cancelButtonNode: ReactNode, okButtonNode: ReactNode) => ReactNode)` | - | 自定义页脚，传入 null 则不显示 |
| `closable` | `boolean` | - | 是否显示右上角的关闭按钮 |
| `closeIcon` | `ReactNode` | - | 自定义右上角的关闭按钮节点 |
| `maskClosable` | `boolean` | `true` | 点击蒙层是否可以关闭 |
| `maskStyle` | `CSSProperties` | - | 蒙层的样式 |
| `afterOpen` | `() => void` | - | 弹框打开之后的回调 |
| `afterClose` | `() => void` | - | 弹框关闭之后的回调 |
| `confirmLoading` | `boolean` | - | 确认按钮加载中 |
| `mountOnEnter` | `boolean` | `true` | 是否在初次打开对话框时才渲染 dom |
| `unmountOnExit` | `boolean` | - | 是否在隐藏之后销毁DOM结构 |
| `escToExit` | `boolean` | `true` | 按 `ESC` 键关闭 |
| `alignCenter` | `boolean` | `true` | 弹出框垂直水平居中 |
| `wrapClassName` | `string \| string[]` | - | 弹出框外层 dom 类名 |
| `wrapStyle` | `CSSProperties` | - | 弹出框外层样式 |
| `hideCancel` | `boolean` | - | 是否隐藏取消按钮。 |
| `autoFocus` | `boolean` | `true` | 是否默认聚焦第一个可聚焦元素，只在 `focusLock` 开启时生效。 |
| `focusLock` | `boolean` | `true` | 是否将焦点锁定在弹出框内 |
| `modalRender` | `(modalNode: ReactNode) => ReactNode` | - | 自定义渲染对话框 |
| `prefixCls` | `string` | - | 样式类名前缀。 |

### Modal.confirm

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `ReactNode` | - | 提示正文。 |
| `icon` | `ReactNode \| null` | - | 自定义图标。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `onCancel` | `() => void` | - | 关闭弹出框的回调 |
| `onOk` | `(e?: MouseEvent) => Promise<any> \| void` | - | 点击确认按钮的回调 |
| `onConfirm` | `(e?: MouseEvent) => Promise<any> \| void` | - | 点击确认时触发。 |
| `getPopupContainer` | `() => Element` | `() => document.body` | 指定弹出框挂载的父节点 |
| `getChildrenPopupContainer` | `(node: HTMLElement) => Element` | - | 对话框里的弹出框 `Select` `Tooltip` 等挂载的容器，默认挂载在对话框内。 |
| `title` | `string \| ReactNode` | - | 弹出框的标题 |
| `visible` | `boolean` | - | 弹出框是否可见 |
| `mask` | `boolean` | `true` | 是否显示遮罩 |
| `simple` | `boolean` | - | 简洁模式的样式，没有分割线，底部按钮居中显示。默认通过方法调用的提示类型的弹窗会展示`simple`样式。设置为true时，默认不显示右上角关闭图标 |
| `okText` | `ReactNode` | - | 确认按钮文案 |
| `cancelText` | `ReactNode` | - | 取消按钮文案 |
| `okButtonProps` | `ButtonProps` | - | 确认按钮的 props |
| `cancelButtonProps` | `ButtonProps` | - | 取消按钮的 props |
| `footer` | `ReactNode \| ((cancelButtonNode: ReactNode, okButtonNode: ReactNode) => ReactNode)` | - | 自定义页脚，传入 null 则不显示 |
| `closable` | `boolean` | - | 是否显示右上角的关闭按钮 |
| `closeIcon` | `ReactNode` | - | 自定义右上角的关闭按钮节点 |
| `maskClosable` | `boolean` | `true` | 点击蒙层是否可以关闭 |
| `maskStyle` | `CSSProperties` | - | 蒙层的样式 |
| `afterOpen` | `() => void` | - | 弹框打开之后的回调 |
| `afterClose` | `() => void` | - | 弹框关闭之后的回调 |
| `confirmLoading` | `boolean` | - | 确认按钮加载中 |
| `mountOnEnter` | `boolean` | `true` | 是否在初次打开对话框时才渲染 dom |
| `unmountOnExit` | `boolean` | - | 是否在隐藏之后销毁DOM结构 |
| `escToExit` | `boolean` | `true` | 按 `ESC` 键关闭 |
| `alignCenter` | `boolean` | `true` | 弹出框垂直水平居中 |
| `wrapClassName` | `string \| string[]` | - | 弹出框外层 dom 类名 |
| `wrapStyle` | `CSSProperties` | - | 弹出框外层样式 |
| `hideCancel` | `boolean` | - | 是否隐藏取消按钮。 |
| `autoFocus` | `boolean` | `true` | 是否默认聚焦第一个可聚焦元素，只在 `focusLock` 开启时生效。 |
| `focusLock` | `boolean` | `true` | 是否将焦点锁定在弹出框内 |
| `modalRender` | `(modalNode: ReactNode) => ReactNode` | - | 自定义渲染对话框 |
| `prefixCls` | `string` | - | 样式类名前缀。 |
