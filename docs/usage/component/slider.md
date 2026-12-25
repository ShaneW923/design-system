# 滑动输入条 Slider

拖动选择数值范围

- 看效果：https://shanew923.github.io/design-system/#/component/slider
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Slider } from '@ds/react-arco';
```

## 适用

- 在已知范围内连续调节或选择区间时用滑动输入条，方便感知相对位置。

## 不适用

- 金额等需要精确值时用数字输入框，减少拖动误差。

## 规则

- 标明上下限、单位和当前值，步长符合实际精度。

## 示例

### 基本用法

拖动调整预览比例。

```tsx
import { Slider } from '@ds/react-arco';

export default function Example() {
  return <Slider style={{ width: '100%', maxWidth: 340 }} defaultValue={40} />;
}
```

### 取值

单值

```tsx
<Slider style={{width:"100%",boxSizing:"border-box"}} defaultValue={30} marks={{0:'0%', 50:'50%', 100:'100%'}} formatTooltip={n => n + '%'} />
```

区间

```tsx
<Slider style={{width:"100%",boxSizing:"border-box"}} range defaultValue={[30, 60]} marks={{0:'0%', 50:'50%', 100:'100%'}} formatTooltip={n => n + '%'} />
```

### 固定刻度

```tsx
<Slider
  onlyMarkValue
  max={30}
  marks={{ 0: '当天', 7: '7 天', 14: '14 天', 30: '30 天' }}
  defaultValue={7}
/>
```

### 数值输入

```tsx
<Slider showInput defaultValue={30} />
```

## 属性

### Slider

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `tooltipVisible` | `boolean` | - | 控制 tooltip 的展示。设置为 `true` 时，将一直展示 tooltip。设置为 `false` 时，将一直隐藏 tooltip。 |
| `tooltipPosition` | `top \| tl \| tr \| bottom \| bl \| br \| left \| lt \| lb \| right \| rt \| rb` | - | tooltip 的位置 |
| `disabled` | `boolean` | - | 是否禁用 |
| `min` | `number` | `0` | 滑动范围最小值 |
| `max` | `number` | `100` | 滑动范围最大值 |
| `range` | `boolean \| { draggableBar: boolean; }` | - | 是否是范围选择 |
| `step` | `number` | `1` | 步长 |
| `showTicks` | `boolean` | - | 是否显示步长刻度线 |
| `marks` | `Record<number, ReactNode>` | - | 标签。是一个对象。key 为在[min, max]内的整数。 |
| `getIntervalConfig` | `(range: number[], index: number) => { step?: number; width?: number \| string; }` | - | 针对区间配置，返回区间步长和相对于整个滑动轴的宽度比例(如 0.5 或 "50%")。**只在`marks`场景下生效** |
| `onlyMarkValue` | `boolean` | - | 只能选择标签值，此时step将会被忽略 |
| `defaultValue` | `number \| number[]` | - | 默认值 |
| `value` | `number \| number[]` | - | 值 |
| `vertical` | `boolean` | - | 是否竖直方向 |
| `showInput` | `boolean \| InputNumberProps \| InputNumberProps[]` | - | 是否展示输入框，`onlyMarkValue` 为 `true` 或范围内多点选择时输入框始终隐藏。可接受 `InputNumber` 的 `props`。 |
| `getTooltipContainer` | `() => Element` | - | 设置 `tooltip` 所插入的父元素 |
| `formatTooltip` | `(value: number) => string \| ReactNode` | - | 格式化 `tooltip` 内容 |
| `reverse` | `boolean` | - | 反向坐标轴, `rtl` 场景默认为 `true` |
| `onAfterChange` | `(val: number \| number[]) => void` | - | 触发时机在 `mouseup`，参数是当前值 |
| `onChange` | `(val: number \| number[]) => void` | - | 选择值变化时触发 |
