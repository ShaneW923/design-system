# 评分 Rate

选择星级

- 看效果：https://shanew923.github.io/design-system/#/component/rate
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Rate } from '@ds/react-arco';
```

## 适用

- 对服务体验做分档评价时用评分，点选即可表达满意程度。

## 不适用

- 需要精确填写实际分数时用数字输入框，避免星级换算。

## 规则

- 说明最高分和评价方向，展示已有结果时使用只读状态。

## 示例

### 基本用法

允许以半星表达评价。

```tsx
import { Rate } from '@ds/react-arco';

export default function Example() {
  return <Rate defaultValue={3.5} allowHalf />;
}
```

### 状态

可选

```tsx
<Rate readonly={false} defaultValue={3.5} allowHalf />
```

只读

```tsx
<Rate readonly={true} defaultValue={3.5} allowHalf />
```

### 整星与清除

```tsx
<Rate allowClear defaultValue={3} />
```

### 分级说明

```tsx
<Rate grading defaultValue={4} tooltips={['很差', '较差', '一般', '满意', '非常满意']} />
```

## 属性

### Rate

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `defaultValue` | `number` | - | 默认值 |
| `character` | `ReactNode \| ((index: number) => ReactNode)` | `<IconStarFill />` | 自定义字符 |
| `count` | `number` | `5` | 星的总数 |
| `value` | `number` | - | 星的个数，受控值 |
| `tooltips` | `string[]` | - | 自定义每一项的提示信息 |
| `allowHalf` | `boolean` | - | 是否允许半选 |
| `allowClear` | `boolean` | - | 是否允许清除 |
| `readonly` | `boolean` | - | 是否只读，不能选择 |
| `disabled` | `boolean` | - | 是否禁用 |
| `grading` | `boolean` | - | 笑脸分级 |
| `onChange` | `(value: number) => void` | - | 选择时的回调 |
| `onHoverChange` | `(value: number) => void` | - | 鼠标经过时数值变化的回调 |
