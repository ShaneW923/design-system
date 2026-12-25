# 记录卡片 RecordCard

关键信息不超过四项且以逐条浏览为主时使用，标题和摘要能集中阅读

- 看效果：https://shanew923.github.io/design-system/#/business/record-card

## 用在哪里

- [卡片列表](../pattern/cards.md)：把审批记录排成网格，先看申请类型，再核对日期和申请人。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 记录名 | 必有 | 提示卡片对应的对象 |
| 摘要字段 | 必有 | 对齐名称和值 |
| 底栏 | 可选 | 承载人员和补充说明 |

## 状态和变体

- 带状态标签：状态和补充信息与标题分层。
- 多张排列：多张记录按容器宽度换行。
- 长标题：过长的名称在卡片边缘省略。
- 视图切换：切换列表、卡片和看板，选中标记同步变化。

## 适用

- 按对象浏览项目摘要
- 同一结果需要列表和卡片两种密度

## 不适用

- 多列精确对比，用表格
- 按阶段移动，用看板

## 规则

| 规则 | 原因 |
| --- | --- |
| 标题和状态放上方 | 先识别对象 |
| 按可用宽度换行 | 窄屏仍能读完一张卡 |
| 切视图保留查询条件 | 继续浏览同一批记录 |

## 示例

```tsx
import { useState } from 'react';
import { RecordCard } from '@ds/business';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <RecordCard
      title="协作平台"
      footer={
        open
          ? '周五交付 · 请先上传评审记录'
          : '周五交付'
      }
      onClick={() => setOpen(!open)}
      fields={[
        { label: '版本', value: '第二期' },
        { label: '阶段', value: '交互评审' },
        { label: '团队', value: '产品设计组' },
      ]}
      person="王四"
    />
  );
}
```

## 属性

### RecordCard

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title`（必填） | `string` | - | 标题内容 |
| `status` | `ReactNode` | - | 标题旁的状态标记 |
| `fields`（必填） | `{ label: string; value: string }[]` | - | 以标签和值展示的字段 |
| `person` | `string` | - | 关联人员姓名 |
| `footer` | `ReactNode` | - | 列表或条目的底部内容 |
| `children` | `ReactNode` | - | 主体内容 |
| `onClick` | `() => void` | - | 点击条目时执行 |
| `className` | `string` | `''` | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### CardGrid

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | 主体内容 |
| `groups` | `CardGridGroup[]` | - | 按标题分组的卡片集合 |
| `className` | `string` | `''` | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### ViewSwitch

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `views`（必填） | `ViewType[]` | - | 可以切换的视图 |
| `value`（必填） | `list \| card \| board` | - | 当前值 |
| `onChange`（必填） | `(value: ViewType) => void` | - | 内容变化时回传新值 |
| `renderLabel` | `(view: ViewType) => ReactNode` | - | 自定义每个视图的标签 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
