# 数值显示 Statistic

突出金额、数量等指标

- 看效果：https://shanew923.github.io/design-system/#/component/statistic
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Statistic } from '@ds/react-arco';
```

## 适用

- 看板需要突出一个关键指标时用数值显示，便于辨认数值与单位。

## 不适用

- 多行数据逐项比较时用表格，将同类数字按列对齐。

## 规则

- 同组同类指标统一单位和精度，比较时标出时间范围。

## 示例

### 基本用法

使用千位分隔并保留单位。

```tsx
import { Statistic } from '@ds/react-arco';

export default function Example() {
  return <Statistic title="本月新增客户" value={1260} groupSeparator suffix="家" />;
}
```

### 精度

整数

```tsx
<Statistic title="本月销售额" value={1260.38} precision={0} groupSeparator suffix="万元" />
```

一位小数

```tsx
<Statistic title="本月销售额" value={1260.38} precision={1} groupSeparator suffix="万元" />
```

两位小数

```tsx
<Statistic title="本月销售额" value={1260.38} precision={2} groupSeparator suffix="万元" />
```

### 数值动画

```tsx
<Statistic countUp title="已发货" value={1260} groupSeparator suffix="笔" />
```

### 加载占位

```tsx
import { Space, Statistic } from '@ds/react-arco';

<Space wrap size={40}>
  <Statistic loading title="加载中" value={1260} />
  <Statistic title="加载完成" value={1260} suffix="笔" groupSeparator />
</Space>
```

## 属性

### Statistic

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `styleValue` | `CSSProperties` | - | 数值的样式 |
| `styleDecimal` | `CSSProperties` | - | 数值小数部分的样式 |
| `title` | `string \| ReactNode` | - | 数值的标题 |
| `value` | `string \| number \| Dayjs` | - | 数值 |
| `precision` | `number` | - | 数字精度 |
| `groupSeparator` | `boolean` | - | 显示千位分割符 |
| `prefix` | `string \| ReactNode` | - | 前缀 |
| `suffix` | `string \| ReactNode` | - | 后缀 |
| `extra` | `ReactNode` | - | 在数值下展示额外内容 |
| `countUp` | `boolean` | - | 数字动态变大 |
| `countFrom` | `number` | `0` | 从什么数字开始动态变大 |
| `countDuration` | `number` | `2000` | 动态变大的过渡时间 (ms) |
| `format` | `string` | - | [dayjs](https://github.com/iamkun/dayjs)'s format |
| `renderFormat` | `(value: StatisticProps['value'], formattedValue: string) => ReactNode` | - | 自定义 render 函数。`formattedValue` 表示格式化后的值。 |
| `loading` | `boolean` | - | 数字是否加载中 |

### Statistic.Countdown

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `styleValue` | `CSSProperties` | - | 数值的样式 |
| `title` | `string \| ReactNode` | - | 数值的标题 |
| `value` | `number \| string \| Date \| Dayjs` | - | 倒计时的时间 |
| `format` | `string` | `HH:mm:ss` | [dayjs](https://github.com/iamkun/dayjs)'s format |
| `renderFormat` | `(valueDiff: number, formattedDiff: string) => ReactNode` | - | 自定义 render 函数。`valueDiff` 表示两个时间的时间差，`formattedDiff` 表示格式化后的时间差， |
| `onFinish` | `() => void` | - | 倒计时完成后触发的回调 |
| `start` | `boolean` | `true` | 是否开始倒计时，默认为 `true`，可以通过设置该值控制倒计时的时机 |
| `now` | `number \| string \| Date \| Dayjs` | - | 用于修正初始化时间显示不正确 |
