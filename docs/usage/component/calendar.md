# 日历 Calendar

按日期浏览日程

- 看效果：https://shanew923.github.io/design-system/#/component/calendar
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Calendar } from '@ds/react-arco';
```

## 适用

- 查看整月排班或日程分布时用日历，便于比较相邻日期。

## 不适用

- 表单里只填一个日期时用日期选择器，选完即可收起。

## 规则

- 在同一日期下按时间排列日程，重要事项保留文字说明。

## 示例

### 基本用法

日历面板常驻页面，可以切换月份。

```tsx
import { Calendar } from '@ds/react-arco';

export default function Example() {
  return <Calendar panel defaultValue="2026-12-16" />;
}
```

### 显示模式

月视图

```tsx
<Calendar panel defaultMode="month" />
```

年视图

```tsx
<Calendar panel defaultMode="year" />
```

### 完整日历

```tsx
<Calendar defaultValue="2026-11-27" />
```

## 属性

### Calendar

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `allowSelect` | `boolean` | - | 是否允许选中和切换日期，`panel` 模式下默认可选中切换 |
| `panel` | `boolean` | - | 是否放在容器中进行展示。 |
| `panelWidth` | `number \| string` | `265` | 卡片模式的宽度 |
| `panelTodayBtn` | `boolean` | - | 是否显示跳转到今天的按钮 |
| `panelOperations` | `Array<'left' \| 'double-left' \| 'right' \| 'double-right'>` | - | 卡片模式下配置操作按钮 |
| `isWeek` | `boolean` | - | 周选择 |
| `dayStartOfWeek` | `0 \| 1` | `0` | 每周的第一天开始于周几，0 - 周日，1 - 周一。 |
| `defaultValue` | `CalendarValue` | - | 默认值。 |
| `value` | `CalendarValue` | - | 受控值。 |
| `defaultPageShowDate` | `CalendarValue` | - | 默认展示的日期。 |
| `pageShowDate` | `CalendarValue` | - | 当前页面展示的日期。 |
| `defaultMode` | `day \| week \| month \| year` | `month` | 选择日期的月日历和选择月份的年日历。 |
| `mode` | `day \| week \| month \| year` | - | 选择日期的月日历和选择月份的年日历，受控模式。 |
| `modes` | `('day' \| 'week' \| 'month' \| 'year')[]` | - | 可切换的日历视图。 |
| `disabledDate` | `(current: Dayjs) => boolean` | - | 不可选取的时间 |
| `onChange` | `(date: Dayjs) => void` | - | 日期变化触发的回调。 |
| `onPanelChange` | `(date: Dayjs) => void` | - | 面板日期发生改变触发的回调。 |
| `dateRender` | `(currentDate: Dayjs) => ReactNode` | - | 定制日期显示，会完全覆盖日期单元格。 |
| `monthRender` | `(currentDate: Dayjs) => ReactNode` | - | 定制月份显示，会完全覆盖月份单元格。 |
| `dateInnerContent` | `(currentDate: Dayjs) => ReactNode` | - | 定制日期单元格，内容会被添加到单元格内，只在全屏日历模式下生效。 |
| `headerRender` | `(props: { value?: Dayjs; pageShowDate?: Dayjs; mode?: string; onChange: any; onChangePageDate: any; onChangeMode: any; }) => ReactNode` | - | 自定义头部渲染。 |
| `locale` | `Record<string, any>` | - | 国际化配置 |
| `headerType` | `button \| select` | `button` | 有两种头部可供选择，默认的按钮类型和下拉框类型，只在全屏日历模式下生效。 |
| `rangeValues` | `Dayjs[]` | - | 选中的日期区间。 |
| `hoverRangeValues` | `Dayjs[]` | - | 指针悬停时预览的日期区间。 |
| `onMouseEnterCell` | `(time: Dayjs, disabled: boolean) => void` | - | 指针移入日期单元格时触发。 |
| `onMouseLeaveCell` | `(time: Dayjs, disabled: boolean) => void` | - | 指针移出日期单元格时触发。 |
