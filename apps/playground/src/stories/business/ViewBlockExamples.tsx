import { useState } from 'react';
import {
  CardGrid,
  RecordCard,
  ViewSwitch,
  KanbanBoard,
  KanbanColumn,
  TaskCard,
  type ViewType,
} from '@ds/business';
import { Message, Tag } from '@ds/react-arco';
const fields = [
  { label: '请假类型', value: '年假' },
  { label: '开始日期', value: '2026-12-12' },
  { label: '请假事由', value: '处理个人事务，已完成本阶段工作与交接' },
];
export function RecordExample() {
  return (
    <RecordCard
      title="请假申请 01"
      status={<Tag color="green">已通过</Tag>}
      fields={fields}
      person="林一"
      footer="处理时间 12-08 16:38"
      onClick={() => Message.info('已打开记录（演示）')}
    />
  );
}
export function GridExample() {
  return (
    <CardGrid>
      <RecordExample />
      <RecordExample />
      <RecordExample />
    </CardGrid>
  );
}
export function SwitchExample() {
  const [view, setView] = useState<ViewType>('card');
  return <ViewSwitch views={['list', 'card', 'board']} value={view} onChange={setView} />;
}
export function ColumnExample() {
  return (
    <div className="ds-views" style={{ width: 280, maxWidth: '100%' }}>
      <KanbanColumn
        column={{ id: 'empty', title: '未开始' }}
        count={0}
        onAdd={() => Message.info('添加任务（演示）')}
      />
    </div>
  );
}
export function TaskExample() {
  return (
    <div className="ds-views" style={{ width: 280, maxWidth: '100%' }}>
      <TaskCard
        title="阶段评审"
        priority="高"
        description="与项目成员共同确认阶段范围和交付安排。"
        progress={{ done: 6, total: 12 }}
        people={['林一', '陈二']}
        comments={2}
        attachments={1}
        onClick={() => Message.info('任务详情（演示）')}
      />
    </div>
  );
}
export function DragExample() {
  const columns = [
    { id: 'a', title: '未开始', status: 'default' as const },
    { id: 'b', title: '进行中', status: 'processing' as const },
  ];
  const [items, setItems] = useState([
    { id: 'D1', columnId: 'a' },
    { id: 'D2', columnId: 'a' },
  ]);
  return (
    <div className="ds-views">
      <KanbanBoard
        columns={columns}
        items={items}
        onMove={(id, columnId, index) => {
          setItems((current) => {
            const rest = current.filter((item) => item.id !== id);
            const next = { id, columnId };
            const target = rest.filter((item) => item.columnId === columnId)[index];
            if (target) rest.splice(rest.indexOf(target), 0, next);
            else rest.push(next);
            return rest;
          });
          Message.success(`已移到「${columns.find((column) => column.id === columnId)?.title}」`);
        }}
        renderItem={(item, actions) => (
          <TaskCard
            title={`任务 ${item.id}`}
            actions={actions}
            description="拖动卡片查看目标列高亮与插入线，或使用更多菜单。"
          />
        )}
      />
    </div>
  );
}
export function DragStateExample() {
  return (
    <div className="ds-views" style={{ width: 280, maxWidth: '100%' }}>
      <KanbanColumn
        column={{ id: 'b', title: '进行中', status: 'processing' }}
        count={1}
        highlighted
      >
        <div className="ds-kanban-insert" />
        <TaskCard title="阶段评审" className="ds-task-dragging" />
      </KanbanColumn>
    </div>
  );
}
