# 输入类 Field

输入文字、选择器、数字和日期

- 看效果：https://shanew923.github.io/design-system/#/component/field
- 尺寸、颜色和改动：[field.md](../../components/field.md)

## 引用

```tsx
import { Input } from '@ds/react-arco';
```

## 适用

- 名称、数量和日期分别用输入框、数字输入框和日期选择器，减少格式错误。
- 从较多固定选项中选一项时用选择器，可收起长列表。

## 不适用

- 允许输入候选之外的名称时用自动补全，保留自由输入。
- 按层级逐级选路径用级联选择，需要在树中跨分支查找用树选择。
- 不超过五项且需要并排比较时用单选框，一眼能看到全部选项。

## 示例

### 基本用法

项目名称允许自由输入和一键清除。

```tsx
import { Input } from '@ds/react-arco';

export default function Example() {
  return <Input allowClear placeholder="请输入项目名称" style={{ width: '100%', maxWidth: 350 }} />;
}
```

### 尺寸

迷你

```tsx
<Input size="mini" placeholder="项目名称" style={{width:124}} />
```

小号

```tsx
<Input size="small" placeholder="项目名称" style={{width:124}} />
```

默认

```tsx
<Input size="default" placeholder="项目名称" style={{width:124}} />
```

大号

```tsx
<Input size="large" placeholder="项目名称" style={{width:124}} />
```

### 状态

可编辑

```tsx
<Input defaultValue="运营中心" style={{width:128}} />
```

禁用

```tsx
<Input disabled defaultValue="运营中心" style={{width:128}} />
```

### 控件类型

```tsx
import { DatePicker, Input, InputNumber, Select } from '@ds/react-arco';

const options = ['选项一', '选项二', '选项三'];

<Input aria-label="名称" placeholder="请输入名称" style={{ width: 180 }} />
<Select aria-label="类型" placeholder="请选择类型" options={options} style={{ width: 160 }} />
<InputNumber aria-label="数量" placeholder="请输入数量" style={{ width: 140 }} />
<DatePicker aria-label="日期" style={{ width: 180 }} />
```

### 错误与警告

```tsx
<Input status="error" defaultValue="校验错误" aria-label="错误示例" style={{ width: 220 }} />
<Input status="warning" defaultValue="校验警告" aria-label="警告示例" style={{ width: 220 }} />
```

### 多行与清除

```tsx
import { Input, Space } from '@ds/react-arco';

<Space direction="vertical" style={{ width: '100%' }}>
  <Input allowClear defaultValue="可清除的内容" style={{ width: '100%', maxWidth: 280 }} />
  <Input.TextArea placeholder="请输入备注" style={{ maxWidth: 480 }} />
</Space>
```

## 属性

### Input

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `allowClear` | `boolean` | - | 允许清空输入框 |
| `disabled` | `boolean` | - | 是否禁用 |
| `readOnly` | `boolean` | - | 是否只读 |
| `defaultValue` | `string` | - | 默认值 |
| `placeholder` | `string` | - | 输入框提示文字 |
| `error` | `boolean` | - | 是否是错误状态.(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `autoWidth` | `boolean \| { minWidth?: CSSProperties['minWidth']; maxWidth?: CSSProperties['maxWidth']; }` | - | 设置宽度自适应。minWidth 默认为 0，maxWidth 默认为 100% |
| `onChange` | `(value: string, e: any) => void` | - | 输入时的回调 |
| `onClear` | `() => void` | - | 点击清除按钮的回调 |
| `onPressEnter` | `(e: any) => void` | - | 按下回车键的回调 |
| `normalizeTrigger` | `('onBlur' \| 'onPressEnter')[]` | `['onBlur']` | 指定 normalize 执行的时机 |
| `normalize` | `(value: string) => string` | - | 在指定时机对用户输入的值进行格式化处理。前后值不一致时，会触发 onChange |
| `addBefore` | `ReactNode` | - | 输入框前添加元素 |
| `addAfter` | `ReactNode` | - | 输入框后添加元素 |
| `prefix` | `ReactNode` | - | 添加前缀文字或者图标 |
| `suffix` | `ReactNode` | - | 添加后缀文字或者图标 |
| `value` | `string` | - | 输入框的值，受控模式 |
| `beforeStyle` | `object` | - | 输入框前添加元素的样式 |
| `afterStyle` | `object` | - | 输入框后添加元素的样式 |
| `size` | `mini \| small \| default \| large` | `default` | 输入框的尺寸 |
| `height` | `number \| string` | - | 自定义输入框高度 |
| `maxLength` | `number \| { length: number; errorOnly?: boolean; }` | - | 输入框最大输入的长度；设置 `errorOnly`为 `true` 后，超过 `maxLength` 会展示 `error` 状态，并不限制用户输入。 |
| `showWordLimit` | `boolean` | - | 配合 `maxLength`，显示字数统计 |
| `clearIcon` | `ReactNode` | - | `allowClear` 时配置清除按钮的图标。 |

### InputNumber

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `step` | `number` | `1` | 数字变化步长 |
| `precision` | `number` | - | 数字精度。设置精度小于`step`的小数位时，取`step`的小数个数。 |
| `min` | `number` | `-Infinity` | 最小值 |
| `max` | `number` | `Infinity` | 最大值 |
| `disabled` | `boolean` | - | 是否禁用 |
| `error` | `boolean` | - | 错误状态 |
| `readOnly` | `boolean` | - | 是否只读 |
| `strictMode` | `boolean` | - | 严格模式下，`onChange` 回调将返回字符串类型 |
| `defaultValue` | `number \| string` | - | 初始值 |
| `value` | `undefined \| number \| string` | - | 当前值 |
| `placeholder` | `string` | - | 默认显示文案 |
| `mode` | `embed \| button` | `embed` | `embed` - 按钮内嵌模式，`button` - 左右按钮模式 |
| `size` | `mini \| small \| default \| large` | - | 不同尺寸的数字输入框。分别对应 `24px`, `28px`, `32px`, `36px` |
| `prefix` | `ReactNode` | - | 显示前缀 |
| `suffix` | `ReactNode` | - | 显示后缀 |
| `formatter` | `(value: number \| string, info: { userTyping: boolean; input: string; }) => string` | - | 定义输入框展示值 |
| `parser` | `(value: string) => number \| string` | `(input) => input.replace(/[^\w\.-]+/g, '')` | 从 formatter 转换为数字，和 formatter 搭配使用。 |
| `onChange` | `(value: number, reason?: InputNumberValueChangeReason) => void` | - | 变化回调 |
| `onFocus` | `(e: any) => void` | - | 输入框聚焦事件的回调 |
| `onBlur` | `(e: any) => void` | - | 输入框失去聚焦事件的回调 |
| `onKeyDown` | `(e: Event) => void` | - | 键盘事件回调 |
| `hideControl` | `boolean` | - | 隐藏右侧按钮 |
| `icons` | `{ up?: ReactNode; down?: ReactNode; plus?: ReactNode; minus?: ReactNode; }` | - | 配置图标 |

### Select

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `defaultValue` | `string \| string[] \| number \| number[] \| LabeledValue \| LabeledValue[]` | - | 选择框的默认值 |
| `value` | `string \| string[] \| number \| number[] \| LabeledValue \| LabeledValue[]` | - | 选择器的值（受控模式） |
| `inputValue` | `string` | - | 输入框的值（受控模式） |
| `mode` | `multiple \| tags` | - | 是否开启多选模式或标签模式 (**`tags` 推荐使用 `mode: multiple; allowCreate: true` 替代，下一大版本将移除此模式**) |
| `options` | `(string \| number \| { label: ReactNode \| string; value: string \| number; disabled?: boolean; extra?: any; })[]` | - | 指定可选项 |
| `labelInValue` | `boolean` | - | 设置 `onChange` 回调中 `value` 的格式。默认是string，设置为true时候，value格式为： { label: string, value: string } |
| `filterOption` | `boolean \| ((inputValue: string, option: ReactElement) => boolean)` | `true` | 是否根据输入的值筛选数据。如果传入函数的话，接收 `inputValue` 和 `option` 两个参数，当option符合筛选条件时，返回 `true`，反之返回 `false`。 |
| `renderFormat` | `(option: OptionInfo \| null, value: string \| number \| LabeledValue) => ReactNode` | - | 定制回显内容。返回值将会显示在下拉框内。若 `value` 对应的 `Option` 不存在，则第一个参数是 null |
| `defaultActiveFirstOption` | `boolean` | `true` | 是否默认高亮第一个选项 |
| `allowCreate` | `boolean \| { formatter: (inputValue: string, creating: boolean) => SelectProps['options'][number]; }` | - | 是否允许通过输入创建新的选项。 |
| `unmountOnExit` | `boolean` | `true` | 是否在隐藏的时候销毁 DOM 结构 |
| `defaultPopupVisible` | `boolean` | - | 下拉框是否默认打开。 |
| `popupVisible` | `boolean` | - | 控制下拉框是否打开。 |
| `notFoundContent` | `ReactNode` | - | 没有数据时显示的内容 |
| `tokenSeparators` | `string[]` | - | 在多选模式下自动分词的分隔符。 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | - | 弹出框挂载的父节点。 |
| `trigger` | `TriggerProps['trigger']` | `click` | 触发方式。 |
| `triggerElement` | `ReactNode \| ((params: { value: any; option: OptionInfo \| OptionInfo[]; }) => ReactNode)` | - | 自定义触发元素。 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以接受所有 `Trigger` 的 `Props` |
| `dropdownRender` | `(menu: ReactNode) => ReactNode` | - | 自定义弹出内容。 |
| `dropdownMenuStyle` | `CSSProperties` | - | 下拉列表的样式。 |
| `dropdownMenuClassName` | `string \| string[]` | - | 下拉列表的类。 |
| `virtualListProps` | `AvailableVirtualListProps` | - | 传递虚拟滚动属性。 |
| `onChange` | `(value: any, option: OptionInfo \| OptionInfo[]) => void` | - | 点击选择框的回调 |
| `onSelect` | `(value: string \| number \| LabeledValue, option: OptionInfo) => void` | - | 选中选项时触发的回调，(只在 `multiple` 模式下触发)。 |
| `onDeselect` | `(value: string \| number \| LabeledValue, option: OptionInfo) => void` | - | 取消选中的时候触发的回调，(只在 `multiple` 模式下触发)。 |
| `onClear` | `(visible: boolean) => void` | - | 点击清除时触发，参数是当前下拉框的展开状态。 |
| `onSearch` | `(value: string, reason: InputValueChangeReason) => void` | - | 搜索时的回调 |
| `onFocus` | `(e: any) => void` | - | 获得焦点时的回调 |
| `onBlur` | `(e: any) => void` | - | 失去焦点时的回调 |
| `onPopupScroll` | `(elem: any) => void` | - | 下拉框的滚动监听函数，参数为滚动元素。 |
| `onVisibleChange` | `(visible: boolean) => void` | - | 下拉框收起展开时触发 |
| `onInputValueChange` | `(value: string, reason: InputValueChangeReason) => void` | - | 输入框文本改变的回调。 |
| `onPaste` | `(e: any) => void` | - | 输入框文本粘贴的回调。 |
| `id` | `string` | - | 元素标识。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `placeholder` | `string` | - | 选择框默认文字。 |
| `bordered` | `boolean` | `true` | 是否需要边框 |
| `showSearch` | `boolean \| { retainInputValue?: boolean; retainInputValueWhileSelect?: boolean; }` | - | 使单选模式可搜索，传入 `{ retainInputValue: true }` 在搜索框聚焦时保留现有内容 传入 `{ retainInputValueWhileSelect: true }` 在多选选择时保留输入框内容。 |
| `size` | `mini \| small \| default \| large` | - | 分别不同尺寸的选择器。对应 `24px`, `28px`, `32px`, `36px` |
| `disabled` | `boolean` | - | 是否为禁用状态。 |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `loading` | `boolean` | - | 是否为加载状态。 |
| `allowClear` | `boolean` | - | 允许清除值。 |
| `maxTagCount` | `number \| 'responsive' \| { count: number \| 'responsive'; render?: (invisibleTagCount: number) => ReactNode; showPopover?: boolean \| Partial<PopoverProps>; }` | - | 最多显示多少个 `tag`，仅在多选或标签模式有效。设置 `responsive` 响应式显示标签数不建议在选项较多时使用，可能存在性能问题， |
| `prefix` | `ReactNode` | - | 前缀。 |
| `suffixIcon` | `ReactNode` | - | 自定义选择框后缀图标。 |
| `arrowIcon` | `ReactNode \| null` | - | 自定义箭头图标，设置为 `null` 不显示箭头图标。 |
| `removeIcon` | `ReactNode \| null` | - | 多选时配置选中项的删除图标。当传入`null`，不显示删除图标。 |
| `clearIcon` | `ReactNode` | - | `allowClear` 时配置清除按钮的图标。 |
| `autoWidth` | `boolean \| { minWidth?: CSSProperties['minWidth']; maxWidth?: CSSProperties['maxWidth']; }` | - | 设置宽度自适应。minWidth 默认为 0，maxWidth 默认为 100% |
| `addBefore` | `ReactNode` | - | 选择框前添加元素 |
| `onClick` | `(e: any) => void` | - | 鼠标点击下拉框时的回调 |
| `onKeyDown` | `(e: any) => void` | - | 键盘输入时的回调 |
| `animation` | `boolean` | `true` | 是否为内部标签变化添加动画。 |
| `renderTag` | `(props: { value: any; label: ReactNode; closable: boolean; onClose: (event: any) => void; }, index: number, values: ObjectValueType[]) => ReactNode` | - | 自定义标签渲染，`props` 为当前标签属性，`index` 为当前标签的顺序，`values` 为所有标签的值. |
| `dragToSort` | `boolean` | - | 是否可以通过拖拽为 Tag 排序 |

### DatePicker

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `format` | `string \| ((value: Dayjs) => string)` | `YYYY-MM-DD` | 展示日期的格式，参考[dayjs](https://github.com/iamkun/dayjs)。使用 `string` 时，可以手动键入和编辑日期。使用 `(value: Dayjs) => string` 时，只能在 Picker 中选取日期。 |
| `defaultValue` | `CalendarValue` | - | 默认日期 |
| `value` | `CalendarValue` | - | 日历组件的值 |
| `showTime` | `boolean \| TimePickerProps` | - | 是否增加时间选择 |
| `timepickerProps` | `TimePickerProps` | - | 时间显示的参数，参考 TimePickerProps，作用同 `showTime`。 |
| `showNowBtn` | `boolean` | `true` | 是否显示 `showTime` 时，选择当前时间的按钮。 |
| `disabledTime` | `(current?: Dayjs) => DisabledTimeProps` | - | 不可选取的时间 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean \| boolean[]` | - | 是否禁用 |
| `allowClear` | `boolean` | `true` | 允许清除 |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | 每周的第一天开始于周几，0 - 周日，1 - 周一，以此类推。 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br` | - | 弹出的框的位置 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | `bl` | 弹出框挂载的父节点 |
| `placeholder` | `string \| string[]` | - | 提示文案 |
| `shortcuts` | `ShortcutType[]` | - | 预设时间范围快捷选择 |
| `shortcutsPlacementLeft` | `boolean` | - | 预设范围选择放在面板左侧，用于大量预设时间的场景。 |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `prefix` | `ReactNode` | - | 前缀 |
| `unmountOnExit` | `boolean` | - | 是否在隐藏的时候销毁 DOM 结构 |
| `size` | `mini \| small \| default \| large` | `default` | 日期选择器的尺寸 |
| `popupVisible` | `boolean` | - | 指定弹框打开或者关闭状态。 |
| `onVisibleChange` | `(visible?: boolean) => void` | - | 打开或关闭时的回调 |
| `onChange` | `(dateString: string, date: Dayjs) => void` | - | 日历组件值发生改变时的回调 |
| `onSelect` | `(dateString: string, date: Dayjs) => void` | - | 选中日期发生改变但组件值未改变时的回调 |
| `onClear` | `() => void` | - | 点击清除按钮后的回调 |
| `dateRender` | `(currentDate: Dayjs) => ReactNode` | - | 自定义日期单元格的内容。 |
| `panelRender` | `(panelNode: ReactNode) => ReactNode` | - | 自定义渲染面板 |
| `editable` | `boolean` | `true` | 是否可输入。 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以传入 `Trigger` 组件的参数。 |
| `onSelectShortcut` | `(shortcut: ShortcutType) => void` | - | 点击快捷选择时的回调。 |
| `icons` | `{ prev?: ReactNode; prevDouble?: ReactNode; next?: ReactNode; nextDouble?: ReactNode; inputSuffix?: ReactNode; }` | - | 日历翻页的图标配置。 |
| `locale` | `Record<string, any>` | - | 国际化配置 |
| `separator` | `ReactNode` | - | 范围选择器输入框内的分割符号 |
| `disabledDate` | `(current: Dayjs) => boolean` | - | 不可选取的日期 |
| `extra` | `ReactNode` | - | 额外的页脚 |
| `onOk` | `(dateString: string, date: Dayjs) => void` | - | 点击确认按钮的回调 |
| `triggerElement` | `ReactNode` | - | 触发元素。 |
| `defaultPickerValue` | `CalendarValue` | - | 默认面板显示的日期 |
| `pickerValue` | `CalendarValue` | - | 面板显示的日期。 |
| `onPickerValueChange` | `(dateString: string, value: Dayjs) => void` | - | 面板日期改变的回调。 |
| `hideNotInViewDates` | `boolean` | - | 面板隐藏不在当前时间范围的灰色日期 |
| `utcOffset` | `number` | - | 设置时区偏移，如果需要 utc 时间则设置为 0。 |
| `timezone` | `string` | - | 设置时区, 如果设置了 `utcOffset`，则以 `utcOffset` 为准。 |
| `inputProps` | `React.InputHTMLAttributes<HTMLInputElement>` | - | 原生输入框属性 |

### DatePicker.RangePicker

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `disabled` | `boolean \| boolean[]` | - | 是否禁用 |
| `format` | `string \| string[]` | `YYYY-MM-DD` | 展示日期的格式，参考[dayjs](https://github.com/iamkun/dayjs) |
| `onChange` | `(dateString: string[], date: Dayjs[]) => void` | - | 日历组件值发生改变时的回调 |
| `onSelect` | `(dateString: string[], value: Dayjs[], extra: { type: 'start' \| 'end'; }) => void` | - | 选中日期发生改变但组件值未改变时的回调 |
| `defaultValue` | `CalendarValue[]` | - | 默认日期 |
| `value` | `CalendarValue[]` | - | 日历组件的值 |
| `mode` | `date \| month \| week \| year \| quarter` | `date` | 范围选择器的类型，可以是日期、月份。 |
| `showTime` | `boolean \| TimePickerRangeProps` | - | 是否增加时间选择，如果传入的是个对象，会把参数传给内置的 TimePicker。 |
| `placeholder` | `string[]` | - | 提示文案 |
| `timepickerProps` | `TimePickerProps` | - | 时间显示的参数，参考 TimePickerProps，作用同 `showTime`。 |
| `onOk` | `(dateString: string[], date: Dayjs[]) => void` | - | 点击确认按钮的回调 |
| `disabledTime` | `(current: Dayjs, type: 'start' \| 'end') => DisabledTimeProps` | - | 不可选取的时间 |
| `triggerElement` | `ReactNode` | - | 触发元素。 |
| `defaultPickerValue` | `CalendarValue[]` | - | 默认面板显示的日期 |
| `pickerValue` | `CalendarValue[]` | - | 面板显示的日期。 |
| `onPickerValueChange` | `(dateString: string[], value: Dayjs[]) => void` | - | 面板日期改变的回调。 |
| `clearRangeOnReselect` | `boolean` | - | 当重新选择范围的时候，会清空之前的范围重新进行选择 |
| `inputProps` | `React.InputHTMLAttributes<HTMLInputElement>[]` | - | 原生输入框属性 |
| `fixedTime` | `boolean` | - | 是否固定时间 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `prefix` | `ReactNode` | - | 前缀 |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以传入 `Trigger` 组件的参数。 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | `bl` | 弹出框挂载的父节点 |
| `size` | `mini \| small \| default \| large` | `default` | 日期选择器的尺寸 |
| `allowClear` | `boolean` | `true` | 允许清除 |
| `status` | `error \| warning` | - | 状态 |
| `onClear` | `() => void` | - | 点击清除按钮后的回调 |
| `unmountOnExit` | `boolean` | - | 是否在隐藏的时候销毁 DOM 结构 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br` | - | 弹出的框的位置 |
| `popupVisible` | `boolean` | - | 指定弹框打开或者关闭状态。 |
| `onVisibleChange` | `(visible?: boolean) => void` | - | 打开或关闭时的回调 |
| `separator` | `ReactNode` | - | 范围选择器输入框内的分割符号 |
| `extra` | `ReactNode` | - | 额外的页脚 |
| `icons` | `{ prev?: ReactNode; prevDouble?: ReactNode; next?: ReactNode; nextDouble?: ReactNode; inputSuffix?: ReactNode; }` | - | 日历翻页的图标配置。 |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | 每周的第一天开始于周几，0 - 周日，1 - 周一，以此类推。 |
| `shortcuts` | `ShortcutType[]` | - | 预设时间范围快捷选择 |
| `shortcutsPlacementLeft` | `boolean` | - | 预设范围选择放在面板左侧，用于大量预设时间的场景。 |
| `dateRender` | `(currentDate: Dayjs) => ReactNode` | - | 自定义日期单元格的内容。 |
| `panelRender` | `(panelNode: ReactNode) => ReactNode` | - | 自定义渲染面板 |
| `editable` | `boolean` | `true` | 是否可输入。 |
| `onSelectShortcut` | `(shortcut: ShortcutType) => void` | - | 点击快捷选择时的回调。 |
| `locale` | `Record<string, any>` | - | 国际化配置 |
| `disabledDate` | `(current: Dayjs) => boolean` | - | 不可选取的日期 |
| `hideNotInViewDates` | `boolean` | - | 面板隐藏不在当前时间范围的灰色日期 |
| `utcOffset` | `number` | - | 设置时区偏移，如果需要 utc 时间则设置为 0。 |
| `timezone` | `string` | - | 设置时区, 如果设置了 `utcOffset`，则以 `utcOffset` 为准。 |

### DatePicker.MonthPicker

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `format` | `string` | `YYYY-MM` | 展示日期的格式，参考[dayjs](https://github.com/iamkun/dayjs) |
| `defaultValue` | `CalendarValue` | - | 默认日期 |
| `value` | `CalendarValue` | - | 日历组件的值 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean \| boolean[]` | - | 是否禁用 |
| `allowClear` | `boolean` | `true` | 允许清除 |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | 每周的第一天开始于周几，0 - 周日，1 - 周一，以此类推。 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br` | - | 弹出的框的位置 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | `bl` | 弹出框挂载的父节点 |
| `placeholder` | `string \| string[]` | - | 提示文案 |
| `shortcuts` | `ShortcutType[]` | - | 预设时间范围快捷选择 |
| `shortcutsPlacementLeft` | `boolean` | - | 预设范围选择放在面板左侧，用于大量预设时间的场景。 |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `prefix` | `ReactNode` | - | 前缀 |
| `unmountOnExit` | `boolean` | - | 是否在隐藏的时候销毁 DOM 结构 |
| `size` | `mini \| small \| default \| large` | `default` | 日期选择器的尺寸 |
| `popupVisible` | `boolean` | - | 指定弹框打开或者关闭状态。 |
| `onVisibleChange` | `(visible?: boolean) => void` | - | 打开或关闭时的回调 |
| `onChange` | `(dateString: string, date: Dayjs) => void` | - | 日历组件值发生改变时的回调 |
| `onSelect` | `(dateString: string, date: Dayjs) => void` | - | 选中日期发生改变但组件值未改变时的回调 |
| `onClear` | `() => void` | - | 点击清除按钮后的回调 |
| `dateRender` | `(currentDate: Dayjs) => ReactNode` | - | 自定义日期单元格的内容。 |
| `panelRender` | `(panelNode: ReactNode) => ReactNode` | - | 自定义渲染面板 |
| `editable` | `boolean` | `true` | 是否可输入。 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以传入 `Trigger` 组件的参数。 |
| `onSelectShortcut` | `(shortcut: ShortcutType) => void` | - | 点击快捷选择时的回调。 |
| `icons` | `{ prev?: ReactNode; prevDouble?: ReactNode; next?: ReactNode; nextDouble?: ReactNode; inputSuffix?: ReactNode; }` | - | 日历翻页的图标配置。 |
| `locale` | `Record<string, any>` | - | 国际化配置 |
| `separator` | `ReactNode` | - | 范围选择器输入框内的分割符号 |
| `disabledDate` | `(current: Dayjs) => boolean` | - | 不可选取的日期 |
| `extra` | `ReactNode` | - | 额外的页脚 |
| `onOk` | `(dateString: string, date: Dayjs) => void` | - | 点击确认按钮的回调 |
| `triggerElement` | `ReactNode` | - | 触发元素。 |
| `defaultPickerValue` | `CalendarValue` | - | 默认面板显示的日期 |
| `pickerValue` | `CalendarValue` | - | 面板显示的日期。 |
| `onPickerValueChange` | `(dateString: string, value: Dayjs) => void` | - | 面板日期改变的回调。 |
| `hideNotInViewDates` | `boolean` | - | 面板隐藏不在当前时间范围的灰色日期 |
| `utcOffset` | `number` | - | 设置时区偏移，如果需要 utc 时间则设置为 0。 |
| `timezone` | `string` | - | 设置时区, 如果设置了 `utcOffset`，则以 `utcOffset` 为准。 |
| `inputProps` | `React.InputHTMLAttributes<HTMLInputElement>` | - | 原生输入框属性 |

### DatePicker.YearPicker

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `format` | `string` | `YYYY` | 展示日期的格式，参考[dayjs](https://github.com/iamkun/dayjs) |
| `defaultValue` | `CalendarValue` | - | 默认日期 |
| `value` | `CalendarValue` | - | 日历组件的值 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean \| boolean[]` | - | 是否禁用 |
| `allowClear` | `boolean` | `true` | 允许清除 |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | 每周的第一天开始于周几，0 - 周日，1 - 周一，以此类推。 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br` | - | 弹出的框的位置 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | `bl` | 弹出框挂载的父节点 |
| `placeholder` | `string \| string[]` | - | 提示文案 |
| `shortcuts` | `ShortcutType[]` | - | 预设时间范围快捷选择 |
| `shortcutsPlacementLeft` | `boolean` | - | 预设范围选择放在面板左侧，用于大量预设时间的场景。 |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `prefix` | `ReactNode` | - | 前缀 |
| `unmountOnExit` | `boolean` | - | 是否在隐藏的时候销毁 DOM 结构 |
| `size` | `mini \| small \| default \| large` | `default` | 日期选择器的尺寸 |
| `popupVisible` | `boolean` | - | 指定弹框打开或者关闭状态。 |
| `onVisibleChange` | `(visible?: boolean) => void` | - | 打开或关闭时的回调 |
| `onChange` | `(dateString: string, date: Dayjs) => void` | - | 日历组件值发生改变时的回调 |
| `onSelect` | `(dateString: string, date: Dayjs) => void` | - | 选中日期发生改变但组件值未改变时的回调 |
| `onClear` | `() => void` | - | 点击清除按钮后的回调 |
| `dateRender` | `(currentDate: Dayjs) => ReactNode` | - | 自定义日期单元格的内容。 |
| `panelRender` | `(panelNode: ReactNode) => ReactNode` | - | 自定义渲染面板 |
| `editable` | `boolean` | `true` | 是否可输入。 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以传入 `Trigger` 组件的参数。 |
| `onSelectShortcut` | `(shortcut: ShortcutType) => void` | - | 点击快捷选择时的回调。 |
| `icons` | `{ prev?: ReactNode; prevDouble?: ReactNode; next?: ReactNode; nextDouble?: ReactNode; inputSuffix?: ReactNode; }` | - | 日历翻页的图标配置。 |
| `locale` | `Record<string, any>` | - | 国际化配置 |
| `separator` | `ReactNode` | - | 范围选择器输入框内的分割符号 |
| `disabledDate` | `(current: Dayjs) => boolean` | - | 不可选取的日期 |
| `extra` | `ReactNode` | - | 额外的页脚 |
| `onOk` | `(dateString: string, date: Dayjs) => void` | - | 点击确认按钮的回调 |
| `triggerElement` | `ReactNode` | - | 触发元素。 |
| `defaultPickerValue` | `CalendarValue` | - | 默认面板显示的日期 |
| `pickerValue` | `CalendarValue` | - | 面板显示的日期。 |
| `onPickerValueChange` | `(dateString: string, value: Dayjs) => void` | - | 面板日期改变的回调。 |
| `hideNotInViewDates` | `boolean` | - | 面板隐藏不在当前时间范围的灰色日期 |
| `utcOffset` | `number` | - | 设置时区偏移，如果需要 utc 时间则设置为 0。 |
| `timezone` | `string` | - | 设置时区, 如果设置了 `utcOffset`，则以 `utcOffset` 为准。 |
| `inputProps` | `React.InputHTMLAttributes<HTMLInputElement>` | - | 原生输入框属性 |

### DatePicker.WeekPicker

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `format` | `string` | `gggg-wo` | 展示日期的格式，参考[dayjs](https://github.com/iamkun/dayjs) |
| `defaultValue` | `CalendarValue` | - | 默认日期 |
| `value` | `CalendarValue` | - | 日历组件的值 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean \| boolean[]` | - | 是否禁用 |
| `allowClear` | `boolean` | `true` | 允许清除 |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | 每周的第一天开始于周几，0 - 周日，1 - 周一，以此类推。 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br` | - | 弹出的框的位置 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | `bl` | 弹出框挂载的父节点 |
| `placeholder` | `string \| string[]` | - | 提示文案 |
| `shortcuts` | `ShortcutType[]` | - | 预设时间范围快捷选择 |
| `shortcutsPlacementLeft` | `boolean` | - | 预设范围选择放在面板左侧，用于大量预设时间的场景。 |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `prefix` | `ReactNode` | - | 前缀 |
| `unmountOnExit` | `boolean` | - | 是否在隐藏的时候销毁 DOM 结构 |
| `size` | `mini \| small \| default \| large` | `default` | 日期选择器的尺寸 |
| `popupVisible` | `boolean` | - | 指定弹框打开或者关闭状态。 |
| `onVisibleChange` | `(visible?: boolean) => void` | - | 打开或关闭时的回调 |
| `onChange` | `(dateString: string, date: Dayjs) => void` | - | 日历组件值发生改变时的回调 |
| `onSelect` | `(dateString: string, date: Dayjs) => void` | - | 选中日期发生改变但组件值未改变时的回调 |
| `onClear` | `() => void` | - | 点击清除按钮后的回调 |
| `dateRender` | `(currentDate: Dayjs) => ReactNode` | - | 自定义日期单元格的内容。 |
| `panelRender` | `(panelNode: ReactNode) => ReactNode` | - | 自定义渲染面板 |
| `editable` | `boolean` | `true` | 是否可输入。 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以传入 `Trigger` 组件的参数。 |
| `onSelectShortcut` | `(shortcut: ShortcutType) => void` | - | 点击快捷选择时的回调。 |
| `icons` | `{ prev?: ReactNode; prevDouble?: ReactNode; next?: ReactNode; nextDouble?: ReactNode; inputSuffix?: ReactNode; }` | - | 日历翻页的图标配置。 |
| `locale` | `Record<string, any>` | - | 国际化配置 |
| `separator` | `ReactNode` | - | 范围选择器输入框内的分割符号 |
| `disabledDate` | `(current: Dayjs) => boolean` | - | 不可选取的日期 |
| `extra` | `ReactNode` | - | 额外的页脚 |
| `onOk` | `(dateString: string, date: Dayjs) => void` | - | 点击确认按钮的回调 |
| `triggerElement` | `ReactNode` | - | 触发元素。 |
| `defaultPickerValue` | `CalendarValue` | - | 默认面板显示的日期 |
| `pickerValue` | `CalendarValue` | - | 面板显示的日期。 |
| `onPickerValueChange` | `(dateString: string, value: Dayjs) => void` | - | 面板日期改变的回调。 |
| `hideNotInViewDates` | `boolean` | - | 面板隐藏不在当前时间范围的灰色日期 |
| `utcOffset` | `number` | - | 设置时区偏移，如果需要 utc 时间则设置为 0。 |
| `timezone` | `string` | - | 设置时区, 如果设置了 `utcOffset`，则以 `utcOffset` 为准。 |
| `inputProps` | `React.InputHTMLAttributes<HTMLInputElement>` | - | 原生输入框属性 |

### DatePicker.QuarterPicker

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `format` | `string` | `YYYY-[Q]Q` | 展示日期的格式，参考[dayjs](https://github.com/iamkun/dayjs) |
| `defaultValue` | `CalendarValue` | - | 默认日期 |
| `value` | `CalendarValue` | - | 日历组件的值 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean \| boolean[]` | - | 是否禁用 |
| `allowClear` | `boolean` | `true` | 允许清除 |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | 每周的第一天开始于周几，0 - 周日，1 - 周一，以此类推。 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br` | - | 弹出的框的位置 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | `bl` | 弹出框挂载的父节点 |
| `placeholder` | `string \| string[]` | - | 提示文案 |
| `shortcuts` | `ShortcutType[]` | - | 预设时间范围快捷选择 |
| `shortcutsPlacementLeft` | `boolean` | - | 预设范围选择放在面板左侧，用于大量预设时间的场景。 |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `prefix` | `ReactNode` | - | 前缀 |
| `unmountOnExit` | `boolean` | - | 是否在隐藏的时候销毁 DOM 结构 |
| `size` | `mini \| small \| default \| large` | `default` | 日期选择器的尺寸 |
| `popupVisible` | `boolean` | - | 指定弹框打开或者关闭状态。 |
| `onVisibleChange` | `(visible?: boolean) => void` | - | 打开或关闭时的回调 |
| `onChange` | `(dateString: string, date: Dayjs) => void` | - | 日历组件值发生改变时的回调 |
| `onSelect` | `(dateString: string, date: Dayjs) => void` | - | 选中日期发生改变但组件值未改变时的回调 |
| `onClear` | `() => void` | - | 点击清除按钮后的回调 |
| `dateRender` | `(currentDate: Dayjs) => ReactNode` | - | 自定义日期单元格的内容。 |
| `panelRender` | `(panelNode: ReactNode) => ReactNode` | - | 自定义渲染面板 |
| `editable` | `boolean` | `true` | 是否可输入。 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以传入 `Trigger` 组件的参数。 |
| `onSelectShortcut` | `(shortcut: ShortcutType) => void` | - | 点击快捷选择时的回调。 |
| `icons` | `{ prev?: ReactNode; prevDouble?: ReactNode; next?: ReactNode; nextDouble?: ReactNode; inputSuffix?: ReactNode; }` | - | 日历翻页的图标配置。 |
| `locale` | `Record<string, any>` | - | 国际化配置 |
| `separator` | `ReactNode` | - | 范围选择器输入框内的分割符号 |
| `disabledDate` | `(current: Dayjs) => boolean` | - | 不可选取的日期 |
| `extra` | `ReactNode` | - | 额外的页脚 |
| `onOk` | `(dateString: string, date: Dayjs) => void` | - | 点击确认按钮的回调 |
| `triggerElement` | `ReactNode` | - | 触发元素。 |
| `defaultPickerValue` | `CalendarValue` | - | 默认面板显示的日期 |
| `pickerValue` | `CalendarValue` | - | 面板显示的日期。 |
| `onPickerValueChange` | `(dateString: string, value: Dayjs) => void` | - | 面板日期改变的回调。 |
| `hideNotInViewDates` | `boolean` | - | 面板隐藏不在当前时间范围的灰色日期 |
| `utcOffset` | `number` | - | 设置时区偏移，如果需要 utc 时间则设置为 0。 |
| `timezone` | `string` | - | 设置时区, 如果设置了 `utcOffset`，则以 `utcOffset` 为准。 |
| `inputProps` | `React.InputHTMLAttributes<HTMLInputElement>` | - | 原生输入框属性 |

### Input.Password

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `visibilityToggle` | `boolean` | - | 是否显示切换密码可见状态的按钮 |
| `defaultVisibility` | `boolean` | - | 初始是否显示 |
| `visibility` | `boolean` | - | 是否显示 |
| `onVisibilityChange` | `(visibility: boolean) => void` | - | visibility 改变时触发 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `allowClear` | `boolean` | - | 允许清空输入框 |
| `disabled` | `boolean` | - | 是否禁用 |
| `readOnly` | `boolean` | - | 是否只读 |
| `defaultValue` | `string` | - | 默认值 |
| `placeholder` | `string` | - | 输入框提示文字 |
| `error` | `boolean` | - | 是否是错误状态.(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `autoWidth` | `boolean \| { minWidth?: CSSProperties['minWidth']; maxWidth?: CSSProperties['maxWidth']; }` | - | 设置宽度自适应。minWidth 默认为 0，maxWidth 默认为 100% |
| `onChange` | `(value: string, e: any) => void` | - | 输入时的回调 |
| `onClear` | `() => void` | - | 点击清除按钮的回调 |
| `onPressEnter` | `(e: any) => void` | - | 按下回车键的回调 |
| `normalizeTrigger` | `('onBlur' \| 'onPressEnter')[]` | `['onBlur']` | 指定 normalize 执行的时机 |
| `normalize` | `(value: string) => string` | - | 在指定时机对用户输入的值进行格式化处理。前后值不一致时，会触发 onChange |
| `addBefore` | `ReactNode` | - | 输入框前添加元素 |
| `addAfter` | `ReactNode` | - | 输入框后添加元素 |
| `prefix` | `ReactNode` | - | 添加前缀文字或者图标 |
| `suffix` | `ReactNode` | - | 添加后缀文字或者图标 |
| `value` | `string` | - | 输入框的值，受控模式 |
| `beforeStyle` | `object` | - | 输入框前添加元素的样式 |
| `afterStyle` | `object` | - | 输入框后添加元素的样式 |
| `size` | `mini \| small \| default \| large` | `default` | 输入框的尺寸 |
| `height` | `number \| string` | - | 自定义输入框高度 |
| `maxLength` | `number \| { length: number; errorOnly?: boolean; }` | - | 输入框最大输入的长度；设置 `errorOnly`为 `true` 后，超过 `maxLength` 会展示 `error` 状态，并不限制用户输入。 |
| `showWordLimit` | `boolean` | - | 配合 `maxLength`，显示字数统计 |
| `clearIcon` | `ReactNode` | - | `allowClear` 时配置清除按钮的图标。 |

### Input.TextArea

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `wrapperStyle` | `CSSProperties` | - | 开启字数统计之后，会在 `textarea` 标签外包一层 `div`，`wrapperStyle` 用来配置这个 `div` 的样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean` | - | 是否禁用 |
| `defaultValue` | `string` | - | 默认值 |
| `value` | `string` | - | 值 |
| `autoSize` | `boolean \| { minRows?: number; maxRows?: number; }` | - | 是否自动调整输入框的高度 |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `placeholder` | `string` | - | 输入框提示文字 |
| `onChange` | `(value: string, e: any) => void` | - | 输入时的回调 |
| `onPressEnter` | `(e: any) => void` | - | 按下回车键的回调 |
| `maxLength` | `number \| { length: number; errorOnly?: boolean; }` | - | 输入框最大输入的长度；设置 `errorOnly`为 `true` 后，超过 `maxLength` 会展示 `error` 状态，并不限制用户输入。 |
| `showWordLimit` | `boolean` | - | 是否显示字数限制。 |
| `wordLimitPosition` | `inside \| outside` | - | 字数统计的位置 |
| `allowClear` | `boolean` | - | 允许清空输入框 |
| `onClear` | `() => void` | - | 点击清除按钮的回调 |
| `clearIcon` | `ReactNode` | - | `allowClear` 时配置清除按钮的图标。 |

### Input.Search

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `loading` | `boolean` | - | 搜索时展示加载状态 |
| `onSearch` | `(value: string) => void` | - | 点击搜索按钮的回调 |
| `searchButton` | `boolean \| ReactNode` | - | 搜索按钮 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `allowClear` | `boolean` | - | 允许清空输入框 |
| `disabled` | `boolean` | - | 是否禁用 |
| `readOnly` | `boolean` | - | 是否只读 |
| `defaultValue` | `string` | - | 默认值 |
| `placeholder` | `string` | - | 输入框提示文字 |
| `error` | `boolean` | - | 是否是错误状态.(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `autoWidth` | `boolean \| { minWidth?: CSSProperties['minWidth']; maxWidth?: CSSProperties['maxWidth']; }` | - | 设置宽度自适应。minWidth 默认为 0，maxWidth 默认为 100% |
| `onChange` | `(value: string, e: any) => void` | - | 输入时的回调 |
| `onClear` | `() => void` | - | 点击清除按钮的回调 |
| `onPressEnter` | `(e: any) => void` | - | 按下回车键的回调 |
| `normalizeTrigger` | `('onBlur' \| 'onPressEnter')[]` | `['onBlur']` | 指定 normalize 执行的时机 |
| `normalize` | `(value: string) => string` | - | 在指定时机对用户输入的值进行格式化处理。前后值不一致时，会触发 onChange |
| `addBefore` | `ReactNode` | - | 输入框前添加元素 |
| `addAfter` | `ReactNode` | - | 输入框后添加元素 |
| `prefix` | `ReactNode` | - | 添加前缀文字或者图标 |
| `suffix` | `ReactNode` | - | 添加后缀文字或者图标 |
| `value` | `string` | - | 输入框的值，受控模式 |
| `beforeStyle` | `object` | - | 输入框前添加元素的样式 |
| `afterStyle` | `object` | - | 输入框后添加元素的样式 |
| `size` | `mini \| small \| default \| large` | `default` | 输入框的尺寸 |
| `height` | `number \| string` | - | 自定义输入框高度 |
| `maxLength` | `number \| { length: number; errorOnly?: boolean; }` | - | 输入框最大输入的长度；设置 `errorOnly`为 `true` 后，超过 `maxLength` 会展示 `error` 状态，并不限制用户输入。 |
| `showWordLimit` | `boolean` | - | 配合 `maxLength`，显示字数统计 |
| `clearIcon` | `ReactNode` | - | `allowClear` 时配置清除按钮的图标。 |

### Input.Group

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `compact` | `boolean` | - | 是否使用紧凑模式 |

### Select.Option

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `prefixCls` | `string` | - | 样式类名前缀。 |
| `rtl` | `boolean` | - | 从右到左排列。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `wrapperClassName` | `string \| string[]` | - | 外层容器的类名。 |
| `disabled` | `boolean` | - | 是否禁用 |
| `value`（必填） | `string \| number` | - | 默认根据此属性值进行筛选 |
| `extra` | `any` | - | 携带任意自定义数据。 |

### Select.OptGroup

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `prefixCls` | `string` | - | 样式类名前缀。 |
| `label` | `ReactNode` | - | 组名 |
