# 时间轴 Timeline

按时间排列事件

- 看效果：https://shanew923.github.io/design-system/#/component/timeline
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Timeline } from '@ds/react-arco';
```

## 适用

- 查阅审批历史或操作日志时用时间轴，便于追溯已经发生的事件。

## 不适用

- 需要引导完成预设流程时用步骤条，显示当前与后续步骤。

## 规则

- 同一时间轴使用统一排序方向，事件写明时间和动作。

## 示例

### 基本用法

沿时间轴依次展示申请、审核和付款记录。

```tsx
import { Timeline } from '@ds/react-arco';

export default function Example() {
  return (
    <Timeline style={{ width: '100%', maxWidth: 300 }}>
      <Timeline.Item label="09:10">林宁提交申请</Timeline.Item>
      <Timeline.Item label="10:35">部门负责人审核通过</Timeline.Item>
      <Timeline.Item label="14:00">财务确认付款</Timeline.Item>
    </Timeline>
  );
}
```

### 排列

左侧

```tsx
<Timeline mode="left"><Timeline.Item label="09:10">提交申请</Timeline.Item><Timeline.Item label="10:35">审核通过</Timeline.Item><Timeline.Item label="14:00">确认付款</Timeline.Item></Timeline>
```

右侧

```tsx
<Timeline mode="right"><Timeline.Item label="09:10">提交申请</Timeline.Item><Timeline.Item label="10:35">审核通过</Timeline.Item><Timeline.Item label="14:00">确认付款</Timeline.Item></Timeline>
```

交错

```tsx
<Timeline mode="alternate"><Timeline.Item label="09:10">提交申请</Timeline.Item><Timeline.Item label="10:35">审核通过</Timeline.Item><Timeline.Item label="14:00">确认付款</Timeline.Item></Timeline>
```

### 待处理节点

```tsx
<Timeline pending="等待签收">
  <Timeline.Item>已出库</Timeline.Item>
  <Timeline.Item>运输中</Timeline.Item>
</Timeline>
```

### 横向进度

```tsx
<Timeline direction="horizontal">
  <Timeline.Item>已下单</Timeline.Item>
  <Timeline.Item>已出库</Timeline.Item>
  <Timeline.Item>已揽收</Timeline.Item>
</Timeline>
```

## 属性

### Timeline

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `reverse` | `boolean` | - | 是否倒序 |
| `direction` | `horizontal \| vertical` | `vertical` | 时间轴方向 |
| `mode` | `left \| right \| top \| bottom \| alternate` | `left(vertical) \| top(horizontal)` | 时间轴的展示类型：时间轴在左侧/右侧(垂直方向)、上方/下方（水平方向），或交替出现。 |
| `pending` | `boolean \| ReactNode` | - | 是否展示幽灵节点，设置为 true 时候只展示幽灵节点。传入ReactNode时，会作为节点内容展示。 |
| `pendingDot` | `ReactNode` | `<Spin size={12} />` | 可以传入 ReactNode 定制幽灵节点 |
| `labelPosition` | `relative \| same` | `same` | 设置标签文本的位置 |

### Timeline.Item

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `dotColor` | `string` | - | 节点颜色 |
| `dotType` | `hollow \| solid` | `solid` | 节点类型：空心圆/实心圆 |
| `dot` | `string \| ReactNode` | - | 自定义节点 |
| `lineType` | `solid \| dashed \| dotted` | `solid` | 时间轴类型：实线/虚线/点状线 |
| `lineColor` | `string` | - | 时间轴颜色 |
| `label` | `string \| ReactNode` | - | 标签文本 |
| `labelPosition` | `relative \| same` | - | 时间轴节点的位置。 在时间轴组件 `mode=alternate` 时候生效 |
| `autoFixDotSize` | `boolean` | `true` | 是否自动适配自定义节点尺寸到 16px |
| `position` | `left \| right` | - | 内容显示的位置。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
