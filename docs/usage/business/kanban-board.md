# 看板 KanbanBoard

按状态推进任务时按列展示，便于比较各阶段的积压量

- 看效果：https://shanew923.github.io/design-system/#/business/kanban-board

## 用在哪里

- [任务看板](../pattern/task-board.md)：在搜索区下按阶段分列，任务当前在哪一步和各列数量可以一起看。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 阶段标题 | 必有 | 展示阶段名和当前数量 |
| 任务卡片 | 可选 | 保留任务名称和移动入口 |
| 空列提示 | 自动 | 暂无任务时仍保留目标列 |

## 状态和变体

- 空列：空列仍能看见阶段名称和添加位置。
- 拖动换列：在已有任务之间拖动，可调整先后次序。
- 拖拽中：拖动时用占位线提示落点。
- 卡片信息：卡片中并列显示期限、进度和成员。
- 长标题：标题限制为两行，给状态留出空间。

## 适用

- 按阶段推进团队任务
- 需要比较各阶段积压量

## 不适用

- 逐行核对字段，用基础表格
- 浏览独立记录，用记录卡片

## 规则

| 规则 | 原因 |
| --- | --- |
| 每列宽 280 像素，列间距 16 像素 | 移动时各列位置稳定 |
| 空列保留标题和数量 | 便于接收新任务 |
| 拖动之外保留移动菜单 | 键盘也能调整阶段 |

## 示例

```tsx
import { KanbanBoard, TaskCard } from '@ds/business';
import { useState } from 'react';

export default function Example() {
  const [column, setColumn] = useState('todo');

  return (
    <KanbanBoard
      columns={[
        { id: 'todo', title: '待办' },
        { id: 'done', title: '完成' },
      ]}
      items={[{ id: '1', columnId: column }]}
      onMove={(_, id) => setColumn(id)}
      renderItem={(_, actions) => (
        <TaskCard title="核对项目进度" actions={actions} />
      )}
    />
  );
}
```

## 属性

### KanbanBoard

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `columns`（必填） | `KanbanColumnData[]` | - | 按展示顺序排列的看板列 |
| `items`（必填） | `T[]` | - | 按显示顺序传入的条目 |
| `onMove`（必填） | `(itemId: string, toColumnId: string, index: number) => void` | - | 移动时回传记录、目标列和插入位置 |
| `renderItem`（必填） | `(item: T, actions: ReactNode) => ReactNode` | - | 根据记录和操作入口绘制卡片 |
| `onAdd` | `(columnId: string) => void` | - | 点击添加时执行 |
| `onMore` | `(columnId: string) => void` | - | 打开更多操作 |
| `itemName` | `string` | `任务` | 卡片代表的对象，用在「添加{对象}」「暂无{对象}」里 |
| `compactAdd` | `boolean` | - | 使用紧凑的添加入口 |
| `columnHeight` | `number \| string` | - | 列固定高度（列内滚动）；不传时列高跟随内容，只有页面一层滚动 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `className` | `string` | `''` | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### KanbanColumn

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `column`（必填） | `KanbanColumnData` | - | 列标识、标题与状态点 |
| `count`（必填） | `number` | - | 当前数量 |
| `children` | `ReactNode` | - | 主体内容 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `onAdd` | `() => void` | - | 点击添加时执行 |
| `onMore` | `() => void` | - | 打开更多操作 |
| `itemName` | `string` | `任务` | 卡片代表的对象，用在「添加{对象}」「暂无{对象}」里 |
| `compactAdd` | `boolean` | - | 使用紧凑的添加入口 |
| `highlighted` | `boolean` | - | 突出当前可放置的目标列 |
| `className` | `string` | `''` | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### TaskCard

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title`（必填） | `string` | - | 标题内容 |
| `lines` | `1 \| 2` | `1` | 标题最多显示的行数 |
| `priority` | `高 \| 中 \| 低` | - | 任务优先级标记 |
| `description` | `string` | - | 补充说明或摘要 |
| `progress` | `{ done: number; total: number }` | - | 已完成的子任务数和子任务总数 |
| `overdue` | `boolean` | - | 标记任务已逾期 |
| `people` | `string[]` | `[]` | 参与人员姓名 |
| `comments` | `number` | - | 评论数量 |
| `attachments` | `number` | - | 附件数量 |
| `number` | `string` | - | 记录编号 |
| `status` | `ReactNode` | - | 任务状态标记 |
| `actions` | `ReactNode` | - | 可执行的操作 |
| `children` | `ReactNode` | - | 主体内容 |
| `onClick` | `() => void` | - | 点击条目时执行 |
| `className` | `string` | `''` | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
