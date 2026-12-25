# 弹窗表单 ModalForm

从列表新建或编辑少量字段时使用，保存后能继续处理列表

- 看效果：https://shanew923.github.io/design-system/#/business/modal-form

## 用在哪里

- [新建客户](../pattern/basic-form.md)：从新建入口打开，短表单居中显示，取消后回到原位置。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 标题 | 必有 | 指明新建的对象 |
| 字段区 | 必有 | 标签在输入框上方 |
| 操作区 | 必有 | 提交和取消集中在底部 |

## 状态和变体

- 编辑时带回原值：编辑时带回客户原值，修改后关闭会先确认。
- 抽屉 480：从右侧打开单列录入区，保留左侧列表位置。
- 宽抽屉 720：复杂项目用宽抽屉，给表格留足横向空间。

## 适用

- 从列表快速新建客户
- 在原有内容上编辑少量字段

## 不适用

- 只阅读，用详情抽屉
- 多组连续录入，用分组表单

## 规则

| 规则 | 原因 |
| --- | --- |
| 少量字段用单列 | 视线沿一个方向移动 |
| 需对照原页面时用 480 像素宽的抽屉 | 保留列表上下文 |
| 关闭前确认未保存的修改 | 避免丢失已填内容 |

## 示例

```tsx
import { ModalForm } from '@ds/business';
import { useState } from 'react';
import { Button } from '@ds/react-arco';

export default function Example() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        新建客户
      </Button>
      <ModalForm
        visible={open}
        onClose={close}
      />
    </>
  );
}
```

## 属性

### ModalForm

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `visible`（必填） | `boolean` | - | 是否打开 |
| `initial` | `Partial<Customer> & Partial<ContractValues>` | - | 传入即为编辑 |
| `onClose`（必填） | `() => void` | - | 请求关闭时执行 |
| `onSaved` | `(values?: Record<string, unknown>) => void` | - | 保存成功后接收表单结果 |
| `settings` | `role \| phone \| password \| invite \| member \| transfer` | - | 启用对应的设置表单 |
| `settingsRoles` | `string[]` | - | 可选的团队角色 |
| `settingsInitial` | `Record<string, unknown>` | - | 设置表单的回填值 |
| `task` | `boolean` | - | 使用任务表单 |
| `project` | `boolean` | - | 使用项目表单 |
| `contract` | `boolean` | - | 使用合同表单 |
| `article` | `boolean` | - | 使用公告表单 |
| `drawer` | `boolean` | - | 抽屉形式（字段较多、或需要一边看列表一边填） |
| `wide` | `boolean` | - | 使用带表格的宽抽屉布局 |
| `style` | `CSSProperties` | - | 根节点样式 |
| `confirmIcon` | `ReactNode` | - | 放弃修改确认框的图标 |
