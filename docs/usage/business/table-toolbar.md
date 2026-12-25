# 表格工具栏 TableToolbar

表格上方的操作、批量处理、密度和列设置

- 看效果：https://shanew923.github.io/design-system/#/business/table-toolbar

## 用在哪里

- [基础表格](../pattern/basic-table.md)：在快捷视图和表头之间，勾选记录后可以就近处理整批数据。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 左侧内容 | 可选 | 标题和选中数量共用位置 |
| 行高 | 可选 | 切换紧凑、适中和宽松 |
| 列设置 | 可选 | 控制表格中显示的字段 |

## 状态和变体

- 默认：用标题识别表格，右侧可以调整行高和列。
- 已勾选：取消选择后恢复标题，能重新勾选三项。
- 带高级筛选：条件收进筛选入口，展开后可按负责人筛选。
- 配合表格：勾选项目再取消，切换行高或隐藏一列看表格变化。

## 适用

- 整表导出和批量操作共存
- 需要调整行高或隐藏部分字段

## 不适用

- 单条详情的动作，放在操作栏
- 多条件检索，用快捷筛选

## 规则

| 规则 | 原因 |
| --- | --- |
| 勾选后用数量替换标题 | 核对本次处理范围 |
| 常驻操作放右侧 | 清空选择后仍能导出全部 |
| 列设置与表格共享字段顺序 | 避免误隐藏相邻列 |

## 示例

```tsx
import { useState } from 'react';
import { Button, Table, Message } from '@ds/react-arco';
import { TableToolbar } from '@ds/business';
import type { TableDensity } from '@ds/spec';

const columns = [
  { title: '项目', dataIndex: 'name' },
  { title: '负责人', dataIndex: 'owner' },
  { title: '更新时间', dataIndex: 'time' },
];
const data = [
  { id: '1', name: '年度预算', owner: '林一', time: '2026-11-27 14:30' },
  { id: '2', name: '官网改版', owner: '陈二', time: '2026-11-26 09:12' },
];

export function ProjectTable() {
  const [density, setDensity] = useState<TableDensity>('default');
  const [hidden, setHidden] = useState<string[]>([]);
  const [selected, setSelected] = useState<(string | number)[]>([]);
  return (
    <>
      <TableToolbar
        left="项目列表"
        selectedCount={selected.length}
        onClearSelection={() => setSelected([])}
        batchActions={
          <Button size="small" onClick={() => Message.info(`已选择${selected.length}项`)}>
            批量导出
          </Button>
        }
        actions={
          <Button size="small" onClick={() => Message.info('已选择全部项目')}>
            导出全部
          </Button>
        }
        density={density}
        onDensityChange={setDensity}
        columns={columns.map((c) => ({ key: c.dataIndex, title: c.title }))}
        hiddenColumns={hidden}
        onHiddenColumnsChange={setHidden}
      />
      <Table
        rowKey="id"
        density={density}
        columns={columns.filter((c) => !hidden.includes(c.dataIndex))}
        data={data}
        pagination={false}
        rowSelection={{ selectedRowKeys: selected, onChange: setSelected }}
      />
    </>
  );
}
```

## 属性

### TableToolbar

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `left` | `ReactNode` | - | 左侧内容，一般放标题或快捷视图；有勾选时换成批量操作 |
| `actions` | `ReactNode` | - | 右侧常驻操作，如“导出全部” |
| `children` | `ReactNode` | - | 放在最右侧的其他内容 |
| `selectedCount` | `number` | `0` | 已勾选的条数，大于 0 时显示批量操作 |
| `batchActions` | `ReactNode` | - | 批量操作按钮，危险操作放最后 |
| `onClearSelection` | `() => void` | - | 点“取消选择”时触发 |
| `onRefresh` | `() => void` | - | 点刷新时触发；不传就不显示刷新按钮 |
| `advancedFilter` | `ReactNode` | - | 高级筛选入口，放在刷新按钮左边 |
| `density` | `default \| compact \| loose` | - | 当前行高：紧凑、适中、宽松 |
| `onDensityChange` | `(value: TableDensity) => void` | - | 切换行高时触发；不传就不显示密度按钮 |
| `columns` | `{ key: string; title: string }[]` | - | 可以显示或隐藏的列；不传就不显示列设置 |
| `hiddenColumns` | `string[]` | `[]` | 已隐藏的列 |
| `onHiddenColumnsChange` | `(keys: string[]) => void` | - | 改变显示的列时触发 |
| `className` | `string` | - | 自定义类名 |
| `style` | `CSSProperties` | - | 自定义样式 |
