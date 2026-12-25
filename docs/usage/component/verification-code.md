# 验证码输入框 VerificationCode

分位输入验证码

- 看效果：https://shanew923.github.io/design-system/#/component/verification-code
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { VerificationCode } from '@ds/react-arco';
```

## 适用

- 输入固定长度的一次性验证码时用验证码输入框，便于核对已输入位数。

## 不适用

- 输入不定长编号时用普通输入框，避免误以为必须填满。

## 规则

- 在输入区域附近说明验证码发送渠道和有效期。

## 示例

### 基本用法

为六位验证码提供连续输入位置。

```tsx
import { VerificationCode } from '@ds/react-arco';

export default function Example() {
  return <VerificationCode length={6} style={{ width: '100%', maxWidth: 300 }} />;
}
```

### 位数

四位

```tsx
<VerificationCode length={4} style={{width:"100%",maxWidth:300}} />
```

六位

```tsx
<VerificationCode length={6} style={{width:"100%",maxWidth:300}} />
```

### 数字校验

```tsx
import { Message, VerificationCode } from '@ds/react-arco';

<VerificationCode
  length={6}
  validate={({ inputValue }) => /^\d*$/.test(inputValue)}
  onFinish={() => Message.success('已填满六位')}
/>
```

### 分组输入

```tsx
<VerificationCode
  length={6}
  separator={({ index }) => (index === 2 ? '–' : null)}
/>
```

### 掩码显示

```tsx
<VerificationCode masked length={4} style={{ width: '100%', maxWidth: 220 }} />
```

## 属性

### VerificationCode

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `defaultValue` | `string` | - | 默认值 |
| `value` | `string` | - | 验证码输入框的值，受控模式 |
| `length` | `number` | `6` | 验证码的长度，根据长度渲染对应个数的输入框 |
| `size` | `default \| mini \| small \| large` | - | 尺寸 |
| `masked` | `boolean` | - | 是否是密码模式 |
| `disabled` | `boolean` | - | 禁用 |
| `readOnly` | `boolean` | - | 只读 |
| `status` | `'error'` | - | 状态 |
| `validate` | `(data: { inputValue: string; value: string; index: number; }) => boolean \| string` | - | 校验函数，用户输入值改变时触发 |
| `separator` | `(data: { index: number; character: string; }) => ReactNode` | - | 分隔符。可在不同索引的输入框后自定义渲染分隔符 |
| `onChange` | `(value: string) => void` | - | 输入值改变时触发的回调 |
| `onFinish` | `(value: string) => void` | - | 输入框都被填充后触发的回调 |
