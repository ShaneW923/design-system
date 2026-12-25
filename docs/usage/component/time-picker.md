# 时间选择器 TimePicker

选择时分秒

- 看效果：https://shanew923.github.io/design-system/#/component/time-picker
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { TimePicker } from '@ds/react-arco';
```

## 适用

- 设置每天重复的时刻或时段时用时间选择器，无需指定某一天。

## 不适用

- 同时需要日期和时刻时用带时间的日期选择器，避免跨天歧义。

## 规则

- 只展示任务需要的时间精度，跨时区时标明时区。

## 示例

### 基本用法

按小时和分钟设置每日发送时间。

```tsx
import { TimePicker } from '@ds/react-arco';

export default function Example() {
  return <TimePicker format="HH:mm" placeholder="选择发送时间" />;
}
```

### 尺寸

迷你

```tsx
<TimePicker size="mini" style={{width:132}} format="HH:mm" />
```

小号

```tsx
<TimePicker size="small" style={{width:132}} format="HH:mm" />
```

默认

```tsx
<TimePicker size="default" style={{width:132}} format="HH:mm" />
```

大号

```tsx
<TimePicker size="large" style={{width:132}} format="HH:mm" />
```

### 时分秒

```tsx
<TimePicker allowClear style={{ width: 200 }} />
```

### 时间范围

```tsx
<TimePicker.RangePicker format="HH:mm" />
```

### 固定间隔

```tsx
<TimePicker format="HH:mm" step={{ minute: 15 }} />
```

### 营业时段

```tsx
<TimePicker
  format="HH:mm"
  disabledHours={() => [0, 1, 2, 3, 4, 5, 6, 7, 8, 18, 19, 20, 21, 22, 23]}
/>
```

## 属性

### TimePicker

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `onSelect` | `(valueString: string, value: Dayjs) => void` | - | 组件值发生改变时的回调 |
| `onChange` | `(valueString: string, value: Dayjs) => void` | - | 选择时间时的回调 |
| `defaultValue` | `CalendarValue` | - | 默认时间 |
| `value` | `CalendarValue` | - | 组件的值，受控模式 |
| `showNowBtn` | `boolean` | `true` | 是否显示选择当前时间的按钮 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean` | - | 是否禁用 |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `prefix` | `ReactNode` | - | 前缀 |
| `allowClear` | `boolean` | `true` | 允许清除 |
| `disableConfirm` | `boolean` | - | 禁用确认步骤，开启后直接点选时间不需要点击确认按钮。 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br` | `bl` | 弹出的框的位置 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | - | 弹出框挂载的父节点 |
| `placeholder` | `string \| string[]` | - | 提示文案 |
| `format` | `string` | `HH:mm:ss` | 展示日期的格式，参考[dayjs](https://github.com/iamkun/dayjs) |
| `use12Hours` | `boolean` | - | 12 小时制 |
| `onClear` | `() => void` | - | 点击清除按钮的回调 |
| `popupVisible` | `boolean` | - | 控制弹出框打开或者关闭 |
| `triggerElement` | `ReactNode` | - | 触发元素。 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以传入 `Trigger` 组件的参数 |
| `step` | `{ hour?: number; minute?: number; second?: number; }` | - | 设置 时 / 分 / 秒 的选择间隔 |
| `disabledHours` | `() => number[]` | - | 禁用的部分小时选项 |
| `disabledMinutes` | `(selectedHour: any) => number[]` | - | 禁用的部分分钟选项 |
| `disabledSeconds` | `(selectedHour: any, selectedMinute: any) => number[]` | - | 禁用的部分秒数选项 |
| `hideDisabledOptions` | `boolean` | - | 隐藏禁止选择的选项 |
| `size` | `mini \| small \| default \| large` | - | 输入框尺寸 |
| `scrollSticky` | `boolean` | `true` | 时间列在滚动的时候自动吸附和选中 |
| `editable` | `boolean` | `true` | 是否可手动输入 |
| `icons` | `{ inputSuffix?: ReactNode; }` | - | 用于配置图标 |
| `extra` | `ReactNode` | - | 底部附加内容 |
| `unmountOnExit` | `boolean` | - | 是否在关闭后销毁 dom 结构 |
| `utcOffset` | `number` | - | 设置时区偏移，如果需要 utc 时间则设置为 0。 |
| `timezone` | `string` | - | 设置时区, 如果设置了 `utcOffset`，则以 `utcOffset` 为准。 |

### TimePicker.RangePicker

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `onChange` | `(valueString: string[], value: Dayjs[]) => void` | - | 日历组件值发生改变时的回调 |
| `onSelect` | `(valueString: string[], value: Dayjs[]) => void` | - | 选择日期时的回调 |
| `defaultValue` | `CalendarValue[]` | - | 默认时间 |
| `value` | `CalendarValue[]` | - | 日历组件的值 |
| `placeholder` | `string[]` | - | 提示文案 |
| `order` | `boolean` | `true` | 起止时间是否自动排序 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean` | - | 是否禁用 |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `prefix` | `ReactNode` | - | 前缀 |
| `allowClear` | `boolean` | `true` | 允许清除 |
| `disableConfirm` | `boolean` | - | 禁用确认步骤，开启后直接点选时间不需要点击确认按钮。 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br` | `bl` | 弹出的框的位置 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | - | 弹出框挂载的父节点 |
| `format` | `string` | `HH:mm:ss` | 展示日期的格式，参考[dayjs](https://github.com/iamkun/dayjs) |
| `use12Hours` | `boolean` | - | 12 小时制 |
| `onClear` | `() => void` | - | 点击清除按钮的回调 |
| `popupVisible` | `boolean` | - | 控制弹出框打开或者关闭 |
| `triggerElement` | `ReactNode` | - | 触发元素。 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以传入 `Trigger` 组件的参数 |
| `step` | `{ hour?: number; minute?: number; second?: number; }` | - | 设置 时 / 分 / 秒 的选择间隔 |
| `disabledHours` | `() => number[]` | - | 禁用的部分小时选项 |
| `disabledMinutes` | `(selectedHour: any) => number[]` | - | 禁用的部分分钟选项 |
| `disabledSeconds` | `(selectedHour: any, selectedMinute: any) => number[]` | - | 禁用的部分秒数选项 |
| `hideDisabledOptions` | `boolean` | - | 隐藏禁止选择的选项 |
| `size` | `mini \| small \| default \| large` | - | 输入框尺寸 |
| `scrollSticky` | `boolean` | `true` | 时间列在滚动的时候自动吸附和选中 |
| `editable` | `boolean` | `true` | 是否可手动输入 |
| `icons` | `{ inputSuffix?: ReactNode; }` | - | 用于配置图标 |
| `extra` | `ReactNode` | - | 底部附加内容 |
| `unmountOnExit` | `boolean` | - | 是否在关闭后销毁 dom 结构 |
| `utcOffset` | `number` | - | 设置时区偏移，如果需要 utc 时间则设置为 0。 |
| `timezone` | `string` | - | 设置时区, 如果设置了 `utcOffset`，则以 `utcOffset` 为准。 |
