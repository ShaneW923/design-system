# 复选框 / 单选框 Checkbox / Radio

多选或互斥单选

- 看效果：https://shanew923.github.io/design-system/#/component/checkbox
- 尺寸、颜色和改动：[checkbox.md](../../components/checkbox.md)

## 引用

```tsx
import { Checkbox, Radio, Space } from '@ds/react-arco';
```

## 适用

- 不超过五个互斥选项且需要一眼看全时用单选框，方便比较。
- 允许选多项或保存后生效时用复选框，便于提交前核对。

## 不适用

- 选项更多时用选择器，避免表单过长。
- 立即生效的开关设置用开关，让切换结果可见。

## 示例

### 基本用法

发送频率互斥，邮件通知独立勾选。

```tsx
import { Checkbox, Radio, Space } from '@ds/react-arco';

export default function Example() {
  return (
    <Space direction="vertical">
      <Radio.Group options={['按日', '按周']} defaultValue="按周" />
      <Checkbox defaultChecked>同时发送邮件</Checkbox>
    </Space>
  );
}
```

### 选中状态

默认未选

```tsx
<Checkbox>邮件</Checkbox>
```

默认选中

```tsx
<Checkbox defaultChecked>邮件</Checkbox>
```

默认部分选中

```tsx
<Checkbox checked={all} indeterminate={partial} onChange={toggleAll}>全选</Checkbox>
```

单选

```tsx
<Radio.Group direction="vertical" options={["按日", "按周"]} defaultValue="按日" />
```

### 禁用状态

```tsx
<Space direction="vertical" size={24}>
  <Space wrap size={24}>
    <Checkbox disabled>未选禁用</Checkbox>
    <Checkbox disabled defaultChecked>
      选中禁用
    </Checkbox>
    <Checkbox disabled indeterminate>
      半选禁用
    </Checkbox>
  </Space>
  <Space wrap size={24}>
    <Radio disabled>未选禁用</Radio>
    <Radio disabled checked>
      选中禁用
    </Radio>
  </Space>
</Space>
```

## 属性

### Checkbox

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean` | - | 是否禁用 |
| `error` | `boolean` | - | 错误样式 |
| `checked` | `boolean` | - | 是否选中 |
| `defaultChecked` | `boolean` | - | 默认是否选中 |
| `indeterminate` | `boolean` | - | 半选状态 |
| `onChange` | `(checked: boolean, e: Event) => void` | - | 点击复选框的回调 |
| `value` | `T` | - | 复选框的 value 属性 |
| `icon` | `ReactNode` | - | 自定义 IconCheck |
| `checkboxGroupValue` | `T[]` | - | 复选框组的选中值。 |
| `onGroupChange` | `(value: T, checked: boolean) => void` | - | 选项勾选状态改变时通知复选框组。 |
| `isCheckboxGroup` | `boolean` | - | 是否处于复选框组内。 |
| `children` | `ReactNode \| ((value: { checked: boolean; indeterminate: boolean; }) => ReactNode)` | - | 组件内显示的内容。 |

### Radio

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean` | - | 是否禁用 |
| `value` | `T` | - | 控件的 `value` |
| `checked` | `boolean` | - | 是否选中（受控模式） |
| `defaultChecked` | `boolean` | - | 初始是否选中 |
| `onChange` | `(checked: boolean, event: ChangeEvent) => void` | - | 值变化的回调 |
| `children` | `ReactNode \| ((value: { checked: boolean; disabled: boolean; }) => ReactNode)` | - | 组件内显示的内容。 |

### Checkbox.Group

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean` | - | 整组失效 |
| `direction` | `horizontal \| vertical` | `horizontal` | 方向 |
| `error` | `boolean` | - | 是否显示错误状态。 |
| `defaultValue` | `T[]` | - | 默认选中的选项 |
| `options` | `(T \| { label: ReactNode; value: T; disabled?: boolean; icon?: ReactNode; })[]` | - | 可选项 |
| `value` | `T[]` | - | 选中的选项（受控模式） |
| `onChange` | `(value: T[], e: Event) => void` | - | 变化时的回调函数 |

### Radio.Group

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean` | - | 禁用 |
| `name` | `string` | - | `Radio` 的 name |
| `type` | `radio \| button` | `radio` | 单选的类型，是单选还是按钮 |
| `direction` | `vertical \| horizontal` | `horizontal` | 方向 |
| `size` | `small \| default \| large \| mini` | - | 按钮类型的单选框尺寸（只在按钮类型下生效） |
| `mode` | `outline \| fill` | - | 选择模式。 |
| `onChange` | `(value: any, event: ChangeEvent) => void` | - | 点击单选的回调 |
| `defaultValue` | `any` | - | 默认选中的值 |
| `value` | `any` | - | 选中的值（受控模式） |
| `options` | `(string \| number \| { label: ReactNode; value: any; disabled?: boolean; })[]` | - | 以数组配置的形式来设置单选组 |
