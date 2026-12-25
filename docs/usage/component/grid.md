# 栅格 Grid

按列划分页面区域

- 看效果：https://shanew923.github.io/design-system/#/component/grid
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Grid } from '@ds/react-arco';
```

## 适用

- 多列表单或看板要跨行对齐时用栅格，列宽按比例分配。

## 不适用

- 行内按钮只需固定间隔时用间距组件，无需划分列宽。

## 规则

- 页面栅格共 24 栏，列间隔为 24px。

## 示例

### 基本用法

将一行分为八栏和十六栏。

```tsx
import { Grid } from '@ds/react-arco';

export default function Example() {
  return (
    <Grid.Row gutter={24}>
      <Grid.Col span={8}>8 栏</Grid.Col>
      <Grid.Col span={16}>16 栏</Grid.Col>
    </Grid.Row>
  );
}
```

### 列宽比例

等宽

```tsx
<Grid.Row gutter={24}><Grid.Col span={12}>{12} 栏</Grid.Col><Grid.Col span={12}>{12} 栏</Grid.Col></Grid.Row>
```

1 ∶ 2

```tsx
<Grid.Row gutter={24}><Grid.Col span={8}>{8} 栏</Grid.Col><Grid.Col span={16}>{16} 栏</Grid.Col></Grid.Row>
```

1 ∶ 3

```tsx
<Grid.Row gutter={24}><Grid.Col span={6}>{6} 栏</Grid.Col><Grid.Col span={18}>{18} 栏</Grid.Col></Grid.Row>
```

## 属性

### Grid

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `cols` | `number \| ResponsiveValue` | `24` | 每一行展示的列数 |
| `rowGap` | `number \| ResponsiveValue` | `0` | 行与行之间的间距 |
| `colGap` | `number \| ResponsiveValue` | `0` | 列与列之间的间距 |
| `collapsed` | `boolean` | `false` | 是否折叠 |
| `collapsedRows` | `number` | `1` | 折叠时显示的行数 |

### Grid.Row

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `gutter` | `GridRowGutter \| Array<GridRowGutter>` | `0` | 栅格间隔，单位是`px` 栅格间隔。可传入响应式对象写法 { xs: 4, sm: 6, md: 12}，传入数组 [ 水平间距， 垂直间距 ] 来设置两个方向。 |
| `div` | `boolean` | - | 开启这个选项 `<Row>` 和 `<Col>` 都会被当作 div 而不会附带任何 Grid 相关的类和样式 |
| `align` | `start \| center \| end \| stretch` | `start` | 竖直对齐方式 ( `align-items` ) |
| `justify` | `start \| center \| end \| space-around \| space-between` | `start` | 水平对齐方式 (`justify-content`) |

### Grid.Col

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `span` | `number` | `24` | 栅格占位格数 |
| `offset` | `number` | - | 栅格左侧的间隔格数，间隔内不可以有栅格 |
| `order` | `number` | - | 对元素进行排序 |
| `push` | `number` | - | 对元素进行排序 |
| `pull` | `number` | - | 对元素进行排序 |
| `xs` | `number \| { [key: string]: any; }` | - | < 576px 响应式栅格 |
| `sm` | `number \| { [key: string]: any; }` | - | >= 576px 响应式栅格 |
| `md` | `number \| { [key: string]: any; }` | - | >= 768px 响应式栅格 |
| `lg` | `number \| { [key: string]: any; }` | - | >= 992px 响应式栅格 |
| `xl` | `number \| { [key: string]: any; }` | - | >= 1200px 响应式栅格 |
| `xxl` | `number \| { [key: string]: any; }` | - | >= 1600px 响应式栅格 |
| `xxxl` | `number \| { [key: string]: any; }` | - | >= 2000px 响应式栅格 |
| `flex` | `FlexType` | - | 设置 flex 布局属性 |

### Grid.GridItem

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `span` | `number \| ResponsiveValue` | `1` | 跨越的格数 |
| `offset` | `number \| ResponsiveValue` | `0` | 左侧的间隔格数 |
| `suffix` | `boolean` | `false` | 是否是后缀元素 |
| `children` | `ReactNode \| ((info: { overflow: boolean; }) => ReactNode)` | - | 组件内显示的内容。 |
