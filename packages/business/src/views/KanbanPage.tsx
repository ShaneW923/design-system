import { useState, type CSSProperties, type ReactNode } from 'react';
import { Button, Empty, Message, Select, Space, Tag } from '@ds/react-arco';
import { IconMore, IconPlus } from '@ds/react-arco/icon';
import { PageContainer } from '../blocks/PageContainer';
import { QuickFilterBar } from '../blocks/QuickFilterBar';
import { ModalForm } from '../form/ModalForm';
import { TableCard } from '../table/TableCard';
import { KanbanBoard } from './blocks/KanbanBoard';
import { TaskCard } from './blocks/TaskCard';
import { TaskDetails } from './TaskDetails';
import { useBoardTasks } from './useBoardTasks';
import { taskColumns, viewPeople } from './data';

export interface KanbanPageProps {
  empty?: boolean;
  emptyLastColumn?: boolean;
  className?: string;
  style?: CSSProperties;
  extra?: ReactNode;
}
export function KanbanPage({
  empty,
  emptyLastColumn,
  className = '',
  style,
  extra,
}: KanbanPageProps) {
  const board = useBoardTasks(empty, emptyLastColumn);
  const [keyword, setKeyword] = useState('');
  const [status, setStatus] = useState<string>();
  const [owner, setOwner] = useState<string>();
  const [type, setType] = useState<string>();
  const filtered = board.tasks.filter(
    (task) =>
      (!keyword || `${task.title}${task.id}`.includes(keyword)) &&
      (!status || task.columnId === status) &&
      (!owner || task.owner === owner) &&
      (!type || task.type === type),
  );
  function clear() {
    setKeyword('');
    setStatus(undefined);
    setOwner(undefined);
    setType(undefined);
  }
  const ownerFilter = (
    <Select
      size="small"
      aria-label="负责人条件"
      placeholder="负责人：全部"
      value={owner}
      onChange={setOwner}
      allowClear
      options={viewPeople}
      style={{ width: 148 }}
    />
  );
  return (
    <PageContainer
      title="任务看板"
      className={`ds-views ${className}`}
      // 看板页大底色用白色（用户 2026-12-09 定），列底的灰更突出
      style={{ background: 'var(--ds-color-background-primary)', ...style }}
      actions={
        <Button onClick={() => Message.info('暂无更多操作（演示）')} icon={<IconMore />}>
          更多
        </Button>
      }
      primaryAction={
        <Button type="primary" icon={<IconPlus />} onClick={() => board.setAdding('todo')}>
          新建任务
        </Button>
      }
    >
      <TableCard>
        <QuickFilterBar
          count={[status, owner, type].filter(Boolean).length}
          panel={ownerFilter}
          keyword={keyword}
          onSearch={setKeyword}
        >
          <Select
            size="small"
            aria-label="状态条件"
            placeholder="状态：全部"
            allowClear
            value={status}
            onChange={setStatus}
            options={taskColumns.map((column) => ({ value: column.id, label: column.title }))}
            style={{ width: 148 }}
          />
          {ownerFilter}
          <Select
            size="small"
            aria-label="类型条件"
            placeholder="类型：全部"
            allowClear
            value={type}
            onChange={setType}
            options={['设计', '开发', '协作']}
            style={{ width: 148 }}
          />
        </QuickFilterBar>
        {extra}
        {!filtered.length ? (
          <div className="ds-views-empty">
            <Empty
              description={
                board.tasks.length ? (
                  <Space direction="vertical">
                    没有找到匹配的任务<Button onClick={clear}>清空搜索</Button>
                  </Space>
                ) : (
                  <Space direction="vertical">
                    还没有任务<Button onClick={() => board.setAdding('todo')}>新建任务</Button>
                  </Space>
                )
              }
            />
          </div>
        ) : (
          <KanbanBoard
            columns={taskColumns}
            items={filtered}
            onMove={(id, column, index) => board.move(id, column, index, filtered)}
            onAdd={board.setAdding}
            onMore={() => Message.info('暂无更多操作（演示）')}
            renderItem={(task, actions) => (
              <TaskCard
                title={task.title}
                lines={2}
                number={`#${task.id.slice(1)}`}
                people={[task.owner]}
                actions={actions}
                onClick={() => board.setSelectedId(task.id)}
                status={
                  <Tag
                    size="small"
                    color={
                      task.columnId === 'done'
                        ? 'green'
                        : task.columnId === 'overdue'
                          ? 'red'
                          : task.columnId === 'doing'
                            ? 'arcoblue'
                            : 'gray'
                    }
                  >
                    {taskColumns.find((column) => column.id === task.columnId)?.title}
                  </Tag>
                }
              />
            )}
          />
        )}
      </TableCard>
      <TaskDetails task={board.selected} onClose={() => board.setSelectedId(undefined)} />
      <ModalForm
        task
        visible={Boolean(board.adding)}
        initial={board.initial}
        onSaved={board.saved}
        onClose={() => board.setAdding(undefined)}
      />
    </PageContainer>
  );
}
