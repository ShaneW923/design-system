# 信息网格 InfoGrid

查看多组只读字段时使用，固定的标签位置便于比对

- 看效果：https://shanew923.github.io/design-system/#/business/info-grid

## 用在哪里

- [详情页](../pattern/details.md)：放在基本信息分组内，字段对齐后更容易找到缺失的日期或负责人。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 字段名 | 必有 | 说明数值含义 |
| 字段值 | 必有 | 缺失时显示短横线 |

## 状态和变体

- 分组和标签位置：对照不同分组和标签方向。
- 加载、空和错误：点上方按钮切换三种状态。
- 带边框：边框分开相邻字段，标签放在值左侧。

## 适用

- 只读属性按组陈列
- 详情中对照多个短字段

## 不适用

- 可编辑内容，用表单分组
- 追踪多次变更，用动态记录

## 规则

| 规则 | 原因 |
| --- | --- |
| 长值单独占行 | 避免挤压相邻字段 |
| 缺失值显示短横线 | 避免误认加载中 |
| 窄容器减少列数 | 保留可读的字段宽度 |

## 示例

```tsx
import { InfoGrid } from '@ds/business';

export default function Example({
  border = false,
}) {
  return (
    <InfoGrid
      columns={2}
      bordered={border}
      labelPosition={border ? 'left' : 'top'}
      items={[
        { label: '负责人', value: '林一' },
        { label: '截止日期' },
        { label: '项目', value: '客户管理' },
        { label: '阶段', value: '设计评审' },
        { label: '交付方式', value: '线上评审' },
      ]}
    />
  );
}
```

## 属性

### InfoGrid

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `InfoField[]` | - | 按显示顺序传入的条目 |
| `columns` | `1 \| 2 \| 3 \| 4` | `3` | 内容分列方式 |
| `labelPosition` | `left \| top` | `top` | 字段标签的位置 |
| `bordered` | `boolean` | - | 显示字段边框 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### InfoSection

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title`（必填） | `ReactNode` | - | 标题内容 |
| `collapsible` | `boolean` | - | 允许折叠分组 |
| `defaultExpanded` | `boolean` | `true` | 首次渲染时展开分组 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `level` | `1 \| 2` | `1` | 分组标题层级 |
| `children`（必填） | `ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### InfoSections

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `sections`（必填） | `DetailSection[]` | - | 按显示顺序传入的信息分组 |
| `columns` | `1 \| 2 \| 3` | `3` | 内容分列方式 |
| `labelPosition` | `left \| top` | `top` | 字段标签的位置 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
