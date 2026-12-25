# 间距 Space

为一组按钮或表单控件设置间隔

- 看效果：https://shanew923.github.io/design-system/#/component/space
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Space, Button } from '@ds/react-arco';
```

## 适用

- 同组按钮或筛选条件需保持相同间隔时用间距组件，增减项目时仍能对齐。

## 不适用

- 多行内容需要共用列宽时用栅格，保持上下对齐。

## 规则

- 相关操作靠近排列，主要操作放在最右侧。

## 示例

### 基本用法

把相关操作排在一起。

```tsx
import { Space, Button } from '@ds/react-arco';

export default function Example() {
  return (
    <Space>
      <Button>取消</Button>
      <Button type="primary">保存</Button>
    </Space>
  );
}
```

### 方向

水平

```tsx
<Space direction="horizontal"><Button onClick={cancel}>取消</Button><Button type="primary" onClick={save}>保存</Button></Space>
```

垂直

```tsx
<Space direction="vertical"><Button onClick={cancel}>取消</Button><Button type="primary" onClick={save}>保存</Button></Space>
```

## 属性

### Space

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `align` | `start \| end \| center \| baseline` | - | 对齐方式 |
| `direction` | `vertical \| horizontal` | `horizontal` | 间距方向 |
| `size` | `SpaceSize \| SpaceSize[]` | `small` | 尺寸。( `2.15.0` 开始支持数组形式 ) |
| `wrap` | `boolean` | - | 环绕类型的间距，用于折行的场景。 |
| `split` | `ReactNode` | - | 设置分隔符 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
