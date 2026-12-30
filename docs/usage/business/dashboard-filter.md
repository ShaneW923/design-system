# 筛选栏 DashboardFilter

多个图表共用时间、部门和对比口径时使用，让各张卡片可以相互核对

- 看效果：https://shanew923.github.io/design-system/#/business/dashboard-filter

## 用在哪里

- [数据概览](../pattern/dashboard.md)：在整页图表前统一时间和部门，避免各张图使用不同范围。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 时间范围 | 必有 | 在常用区间之间切换 |
| 条件区 | 必有 | 包含比较口径和更新时间 |
| 选择器 | 必有 | 限定统计范围 |

## 状态和变体

- 限定部门和项目：选择部门后核对已用条件。
- 点图表添加条件：选中图表分类后出现可移除的条件。
- 和去年同期比较：默认与去年同期比较，仍能切换比较口径。

## 适用

- 多个图表共用日期
- 图表选中项需要统一清除

## 不适用

- 单表检索，用快捷筛选
- 复杂查询，用查询列表

## 规则

| 规则 | 原因 |
| --- | --- |
| 筛选结果同步到地址 | 便于分享相同范围 |
| 清空维度保留时间与对比 | 避免重复配置 |
| 标明更新时间 | 帮助判断数据时效 |

## 示例

```tsx
import {
  DashboardFilter,
  defaultDashboard,
  type DashboardValue,
} from '@ds/business';
import { useState } from 'react';

const dimensions = [
  { key: 'department', label: '部门', options: ['研发', '设计', '产品', '运营'] },
  { key: 'project', label: '项目', options: ['协作流程', '资料中心'] },
];

export default function Example({ yearly = false }) {
  const [value, setValue] = useState<DashboardValue>({
    ...defaultDashboard,
    compare: yearly ? 'year' : 'previous',
  });
  const [updated, setUpdated] = useState('10:30');
  return (
    <DashboardFilter
      dimensions={dimensions}
      value={value}
      onChange={setValue}
      updatedAt={updated}
      onRefresh={() => setUpdated(new Date().toLocaleTimeString())}
    />
  );
}
```

## 属性

### DashboardFilter

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value`（必填） | `DashboardValue` | - | 时间范围、对比方式和维度筛选条件 |
| `onChange`（必填） | `(value: DashboardValue) => void` | - | 内容变化时回传新值 |
| `dimensions` | `DashboardDimension[]` | - | 可筛选的维度，每个维度一个下拉框 |
| `onRefresh` | `() => void` | - | 重新获取当前条件下的数据 |
| `onExport` | `() => void` | - | 导出筛选后的数据 |
| `updatedAt` | `string` | - | 最近一次更新的时间文字，不传时不显示 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### StatisticsHelp

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children`（必填） | `ReactNode` | - | 主体内容 |
| `note`（必填） | `string` | - | 统计口径的解释 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
