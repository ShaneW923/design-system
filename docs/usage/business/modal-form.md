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
import { Button, Form, Input, Select } from '@ds/react-arco';

interface Customer {
  name: string;
  owner?: string;
}

// 换成你的接口：失败时抛出错误，弹窗会保留已填内容
async function save(values: Customer) {
  await new Promise((resolve) => setTimeout(resolve, 600));
  console.log(values);
}

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        新建客户
      </Button>
      <ModalForm<Customer>
        title="新建客户"
        visible={open}
        onClose={() => setOpen(false)}
        onSubmit={save}
      >
        <Form.Item
          label="客户名称"
          field="name"
          rules={[{ required: true, message: '请输入客户名称' }]}
        >
          <Input placeholder="请输入客户名称" />
        </Form.Item>
        <Form.Item label="负责人" field="owner">
          <Select
            placeholder="请选择负责人"
            options={['林一', '陈二']}
            allowClear
          />
        </Form.Item>
      </ModalForm>
    </>
  );
}
```

## 属性

### ModalForm

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `visible`（必填） | `boolean` | - | 是否打开 |
| `title`（必填） | `string` | - | 标题，写具体动作，如「新建{对象}」 |
| `children`（必填） | `ReactNode \| ((form: FormInstance) => ReactNode)` | - | 表单字段，用 Form.Item 写；需要读写其他字段时传函数，参数是表单实例 |
| `initial` | `Partial<T>` | - | 打开时回填的值，带 id 时按编辑处理 |
| `editing` | `boolean` | `initial 带 id 时为 true` | 是否为编辑。编辑时没有改动不能保存 |
| `onClose`（必填） | `() => void` | - | 请求关闭时执行；有未保存的修改时会先确认 |
| `onSubmit` | `(values: T, form: FormInstance) => void \| Promise<unknown>` | - | 校验通过后提交。返回 Promise 时按钮显示加载，失败时保留弹窗和已填内容 |
| `onSaved` | `(values: T) => void` | - | 提交成功后执行，如刷新列表 |
| `submitText` | `string` | `保存` | 提交按钮的文字 |
| `successText` | `string` | `已创建，编辑时为已保存` | 提交成功的提示 |
| `errorText` | `string` | `创建失败，请稍后重试` | 提交失败的提示 |
| `drawer` | `boolean` | - | 抽屉形式（字段较多、或需要一边看列表一边填） |
| `wide` | `boolean` | - | 抽屉加宽到 720，用于含表格的表单 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
