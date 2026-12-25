# 表单 Form

录入、校验并提交字段

- 看效果：https://shanew923.github.io/design-system/#/component/form
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Form, Input, Button, Message } from '@ds/react-arco';
```

## 适用

- 收集一组需一起校验和提交的数据时用表单，错误能定位到字段。

## 不适用

- 只读详情用描述列表，避免让人误以为可以编辑。

## 规则

- 页面表单标签在上、两列；弹窗 / 抽屉表单标签在上、单列。规则见 基础规范 · 交互「表单校验」「提交」，模板见 业务组件 · 表单录入。

## 示例

### 基本用法

直接提交空表单可以查看字段提示。

```tsx
import { Button, Form, Input, Message } from '@ds/react-arco';

export default function Example() {
  return (
    <Form layout="vertical" onSubmit={() => Message.success('项目已保存')}>
      <Form.Item
        field="project"
        label="项目名称"
        rules={[{ required: true, message: '请输入项目名称' }]}
      >
        <Input placeholder="请输入项目名称" />
      </Form.Item>
      <Form.Item field="owner" label="负责人" initialValue="林宁">
        <Input />
      </Form.Item>
      <Button type="primary" htmlType="submit">
        保存
      </Button>
    </Form>
  );
}
```

### 标签位置

上方

```tsx
<Form layout="vertical" onSubmit={save}>
  <Form.Item label="项目名称" field="project" rules={[{required:true}]}><Input /></Form.Item>
  <Form.Item label="负责人" field="owner" initialValue="林宁"><Input /></Form.Item>
  <Button htmlType="submit" type="primary">保存</Button>
</Form>
```

左侧

```tsx
<Form layout="horizontal" onSubmit={save}>
  <Form.Item label="项目名称" field="project" rules={[{required:true}]}><Input /></Form.Item>
  <Form.Item label="负责人" field="owner" initialValue="林宁"><Input /></Form.Item>
  <Button htmlType="submit" type="primary">保存</Button>
</Form>
```

### 行内查询

```tsx
import { Button, Form, Input, Message, Space } from '@ds/react-arco';

<Form layout="inline" onSubmit={() => Message.success('已应用查询条件')}>
  <Form.Item field="name">
    <Input placeholder="项目名称" allowClear />
  </Form.Item>
  <Form.Item>
    <Space>
      <Button type="primary" htmlType="submit">
        查询
      </Button>
      <Button htmlType="reset">重置</Button>
    </Space>
  </Form.Item>
</Form>
```

## 属性

### Form

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `prefixCls` | `string` | - | 样式类名前缀。 |
| `form` | `FormInstance<FormData, FieldValue, FieldKey>` | - | form |
| `id` | `string` | - | 设置后，会作为表单控件 `id`的前缀。 |
| `layout` | `horizontal \| vertical \| inline` | `horizontal` | 表单的布局，有三种布局，水平、垂直、多列。 |
| `size` | `mini \| small \| default \| large` | - | 不同尺寸。 |
| `labelCol` | `ColProps` | `{ span: 5, offset: 0 }` | `<label>`标签布局，同<Grid.Col>组件接收的参数相同， 可以配置`span`和`offset`值，会覆盖全局的`labelCol`设置 |
| `wrapperCol` | `ColProps` | `{ span: 19, offset: 0 }` | 控件布局，同`labelCol`的设置方法一致，会覆盖全局的`wrapperCol`设置，ColProps |
| `requiredSymbol` | `boolean \| { position: 'start' \| 'end'; }` | `true` | 是否在 required 的时候显示加重的红色星号，设置 position 可选择将星号置于 label 前/后 |
| `labelAlign` | `left \| right` | `right` | 标签的文本对齐方式 |
| `initialValues` | `Partial<FormData>` | - | 设置表单初始值 |
| `validateTrigger` | `string \| string[]` | `onChange` | 触发验证的时机。 |
| `onValuesChange` | `(value: Partial<FormData>, values: Partial<FormData>) => void` | - | 任意表单项值改变时候触发。第一个参数是被改变表单项的值，第二个参数是所有的表单项值 |
| `onChange` | `(value: Partial<FormData>, values: Partial<FormData>) => void` | - | 表单项值改变时候触发。和 onValuesChange 不同的是只会在用户操作表单项时触发 |
| `wrapper` | `ComponentType` | `form` | 配置最外层标签，可以是 html 标签或是组件 |
| `wrapperProps` | `IndexedObject` | - | 配置 `wrapper` 之后，可以传一些参数到 wrapper 上。 |
| `disabled` | `boolean` | - | 统一配置表单控件是否可用 |
| `colon` | `boolean \| ReactNode` | - | 是否显示标签后的一个冒号，优先级小于 `Form.Item` 中 `colon` 的优先级。(`ReactNode` in `v2.41.0`) |
| `scrollToFirstError` | `boolean \| ScrollIntoViewOptions` | `{ block: 'center' }` | 验证失败后滚动到第一个错误字段。(`ScrollIntoViewOptions` 类型在 `2.19.0` 开始支持) |
| `validateMessages` | `Partial<{ [key in keyof ValidateMessagesTemplateType]: ValidateMessagesTemplateType[key] extends string ? ValidateMessagesTemplateType[key] \| ((data: any, { label }: { label: any; }) => any) : Partial<Record<keyof ValidateMessagesTemplateType[key], string \| ((data: any, { label }: { label: any; }) => any)>>; }>` | - | 校验提示信息模板 demo |
| `onSubmit` | `(values: FormData) => void` | - | 数据验证成功后回调事件 |
| `onSubmitFailed` | `(errors: { [key: string]: FieldError; }) => void` | - | 数据验证失败后回调事件 |

### Form.Item

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `prefixCls` | `string` | - | 样式类名前缀。 |
| `initialValue` | `FieldValue` | - | 设置控件初始值.(初始值，请不要使用受控组件的defaultValue了) |
| `field` | `FieldKey` | - | 受控组件的唯一标示 |
| `label` | `ReactNode` | - | 标签的文本 |
| `tooltip` | `ReactNode \| (TooltipProps & { icon?: ReactElement; })` | - | 提示文本 |
| `labelCol` | `ColProps` | - | `<label>`标签布局，同<Grid.Col>组件接收的参数相同，可以配置`span`和`offset`值，会覆盖全局的`labelCol`设置 |
| `wrapperCol` | `ColProps` | - | 控件布局，同`labelCol`的设置方法一致，会覆盖全局的`wrapperCol`设置，ColProps |
| `colon` | `boolean \| ReactNode` | - | 是否显示标签后的一个冒号，优先级小于 `Form.Item` 中 `colon` 的优先级。(`ReactNode` in `v2.41.0`) |
| `disabled` | `boolean` | - | 是否禁用，优先级高于 `Form` 的 `disabled` 属性 |
| `rules` | `RulesProps<FieldValue>[]` | - | 受控模式下的验证规则，RulesProps |
| `trigger` | `string` | `onChange` | 接管子节点，搜集子节点值的时机。 |
| `triggerPropName` | `string` | `value` | 子节点被接管的值的属性名，默认是 `value`,比如 `<Checkbox>` 为 `checked`。 |
| `getValueFromEvent` | `(...args: any[]) => FieldValue` | - | 指定在子节点触发`onChange`事件时如何处理值。（如果自定义了`trigger`属性，那么这里的参数就是对应的事件回调函数的参数类型） |
| `validateTrigger` | `string \| string[]` | `onChange` | 触发验证的时机。取值和跟包裹的控件有关系，控件支持的触发事件，都可以作为值。 例如`Input`支持的 `onFocus`、 `onBlur`、 `onChange` 都可以作为 `validateTrigger` 的值。传递为 `[]` 时， 仅会在调用表单 `validate` 方法时执行校验规则。 |
| `noStyle` | `boolean \| { showErrorTip: boolean; }` | - | 不渲染任何外部标签/样式，只进行字段绑定。**注意**: 设置该属性为true时，该字段若未通过校验， 错误信息将不会显示出来。可以传入对象，并设置 showErrorTip（ `2.5.0` 开始支持） 为true，错误信息将会展示在上层 formItem 节点下。 |
| `required` | `boolean` | - | 是否必选，会在 `label` 标签前显示加重红色符号，如果这里不设置，会从 rules 中寻找是否是 required |
| `hidden` | `boolean` | - | 隐藏表单项. 表单字段值仍然会被获取 |
| `extra` | `ReactNode` | - | 额外的提示内容。 |
| `validateStatus` | `success \| warning \| error \| validating` | - | 校验状态 |
| `hasFeedback` | `boolean` | - | 是否显示校验图标，配置 validateStatus 使用。 |
| `help` | `ReactNode` | - | 自定义校验文案 |
| `normalize` | `(value: FieldValue \| undefined, prevValue: FieldValue \| undefined, allValues: Partial<FormData>) => any` | - | 将控件的 `value` 进行一定的转换再保存到form中。 |
| `formatter` | `(value: FieldValue \| undefined) => any` | - | 将Form内保存的当前控件对应的值进行一定的转换，再传递给控件。 |
| `dependencies` | `string[]` | - | 设置依赖字段。当依赖的字段值改变时，触发自身的校验。如果是想动态渲染某个表单控件/表单区域，使用 shouldUpdate |
| `shouldUpdate` | `boolean \| ((prevValues: Partial<FormData>, currentValues: Partial<FormData>, info: { isFormList?: boolean; field?: FieldKey \| FieldKey[]; isInner?: boolean; }) => boolean)` | - | 是否在其他控件值改变时候重新渲染当前区域。设置为true时候，表单的任意改变都会重新渲染该区域。 |
| `labelAlign` | `left \| right` | `right` | 标签的文本对齐方式，优先级高于 `Form` |
| `layout` | `horizontal \| vertical \| inline` | - | 布局 |
| `requiredSymbol` | `boolean \| { position: 'start' \| 'end'; }` | `true` | 是否在 required 的时候显示加重的红色星号，设置 position 可选择将星号置于 label 前/后 |
| `children` | `React.ReactNode \| FormItemChildrenFn<FormData, FieldValue, FieldKey>` | - | `ReactNode` 类型与函数类型的 children |

### Form.List

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `field`（必填） | `FieldKey` | - | 字段名 |
| `initialValue` | `SubFieldValue[]` | - | 初始值 |
| `noStyle` | `FormItemProps['noStyle']` | - | FormItemProps['noStyle'].  `rules` 存在时默认为 `false`(需要渲染校验信息)，否则默认为 `true` |
| `rules` | `RulesProps<SubFieldValue[]>[]` | - | 受控模式下的验证规则，RulesProps |
| `children` | `(fields: { key: number; field: SubFieldKey; }[], operation: { add: (defaultValue?: SubFieldValue, index?: number) => void; remove: (index: number) => void; move: (fromIndex: number, toIndex: number) => void; }) => React.ReactNode` | - | 函数类型的 children |

### Form.Provider

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `onFormValuesChange` | `(id: string \| undefined, changedValues: any, { forms, }: { forms: { [key: string]: FormInstance; }; }) => void` | - | 包裹的任意 `Form` 组件的值改变时，该方法会被调用 |
| `onFormSubmit` | `(id: string \| undefined, values: any, { forms, }: { forms: { [key: string]: FormInstance; }; }) => void` | - | 包裹的任意 `Form` 组件触发提交时，该方法会被调用 |
