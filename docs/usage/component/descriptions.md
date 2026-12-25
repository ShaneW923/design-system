# 描述列表 Descriptions

按字段展示对象详情

- 看效果：https://shanew923.github.io/design-system/#/component/descriptions
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Descriptions } from '@ds/react-arco';
```

## 适用

- 查看单个对象的多项只读信息时用描述列表，字段与取值一一对应。

## 不适用

- 多个对象比较相同字段时用表格，减少反复查找字段名。

## 规则

- 详情页信息排列默认无边框；需要逐项对比或打印时用带边框。
- 同一列标签等宽、内容对齐。

## 示例

### 基本用法

在窄栏里按行展示合同字段，方便对照标签和值。

```tsx
import { Descriptions } from '@ds/react-arco';

const items = [
  { label: '客户', value: '星河科技' },
  { label: '负责人', value: '林宁' },
  { label: '合同编号', value: 'HT-2026-018' },
  { label: '签约日期', value: '2026-12-18' },
];

export default function Example() {
  return <Descriptions border column={1} title="合同信息" data={items} />;
}
```

### 边框

无边框

```tsx
<Descriptions title="合同信息" column={1} border={false} data={items} />
```

有边框

```tsx
<Descriptions title="合同信息" column={1} border={true} data={items} />
```

### 单列、标签在上

```tsx
const desc = [
  { label: '名称', value: '客户管理' },
  { label: '负责人', value: '张三' },
  { label: '创建时间', value: '2026-11-27 14:30' },
  { label: '状态', value: '进行中' },
  { label: '金额', value: '¥12,345.00' },
  { label: '备注', value: '-' },
];

<Descriptions column={1} layout="vertical" data={desc.slice(0, 3)} />
```

### 跨列字段

```tsx
const desc = [
  { label: '名称', value: '客户管理' },
  { label: '负责人', value: '张三' },
  { label: '创建时间', value: '2026-11-27 14:30' },
  { label: '状态', value: '进行中' },
  { label: '金额', value: '¥12,345.00' },
  { label: '备注', value: '-' },
];

<Descriptions
  border
  column={2}
  data={[
    ...desc.slice(0, 2),
    { label: '备注', value: '合同已签署，请在本周内完成首次交接。', span: 2 },
  ]}
/>
```

## 属性

### Descriptions

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `labelStyle` | `CSSProperties` | - | 显示标签的单元格的样式 |
| `valueStyle` | `CSSProperties` | - | 显示值的单元格的样式 |
| `data` | `DataType` | - | 描述列表的数据 |
| `column` | `number \| { xs?: number; sm?: number; md?: number; lg?: number; xl?: number; xxl?: number; xxxl?: number; }` | `3` | 一行放置几列数据，一个数据为一列。支持配置 `column` 为数字或者对象，配置对象格式时， 支持配置为 `{ xs: 1, md: 2, lg: 3 }` 这种形式来支持响应式排列 |
| `title` | `ReactNode` | - | 标题 |
| `colon` | `ReactNode` | - | 标签文字后显示的内容，一般配置为 ` :` |
| `border` | `boolean` | - | 是否显示边框 |
| `layout` | `horizontal \| vertical \| inline-horizontal \| inline-vertical` | `horizontal` | 排列方式 |
| `size` | `mini \| small \| medium \| default \| large` | - | 描述列表的尺寸，如不指定默认为 `default` |
| `tableLayout` | `auto \| fixed` | `auto` | 描述中表格样式的 `layout-fixed`，当设置成 `fixed` 时，宽度会均分。 |
