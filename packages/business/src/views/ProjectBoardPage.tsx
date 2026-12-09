import { useState, type CSSProperties, type ReactNode } from 'react';
import { Button, Empty, Input, Message, Space, Table, type TableProps } from '@ds/react-arco';
import { IconSearch } from '@ds/react-arco/icon';
import { PageContainer } from '../blocks/PageContainer';
import { PersonGroup } from '../blocks/cells/PersonGroup';
import { StatusDot } from '../blocks/cells/StatusDot';
import { ModalForm } from '../form/ModalForm';
import { TableCard } from '../table/TableCard';
import { KanbanBoard } from './blocks/KanbanBoard';
import { TaskCard } from './blocks/TaskCard';
import { ViewSwitch, type ViewType } from './blocks/ViewSwitch';
import { TaskDetails } from './TaskDetails';
import { useBoardTasks } from './useBoardTasks';
import { taskColumns, viewPeople, type BoardTask } from './data';

export interface ProjectBoardPageProps {
  empty?: boolean;
  className?: string;
  style?: CSSProperties;
  extra?: ReactNode;
}
export function ProjectBoardPage({ empty, className = '', style, extra }: ProjectBoardPageProps) {
  const board = useBoardTasks(empty);
  const [keyword, setKeyword] = useState('');
  const [view, setView] = useState<ViewType>('board');
  const filtered = board.tasks.filter((task) =>
    `${task.title}${task.description}${task.id}`.includes(keyword),
  );
  const columns: TableProps<BoardTask>['columns'] = [
    {
      title: '名称',
      dataIndex: 'title',
      width: 220,
      render: (_, row) => (
        <Button type="text" size="small" onClick={() => board.setSelectedId(row.id)}>
          {row.title}
        </Button>
      ),
    },
    {
      title: '状态',
      dataIndex: 'columnId',
      width: 130,
      render: (value) => {
        const column = taskColumns.find((item) => item.id === value);
        return <StatusDot text={column?.title ?? ''} status={column?.status} />;
      },
    },
    { title: '说明', dataIndex: 'description', width: 360 },
    {
      title: '子任务',
      dataIndex: 'done',
      width: 110,
      render: (_, row) => `${row.done}/${row.total}`,
    },
    {
      title: '成员',
      dataIndex: 'people',
      width: 130,
      render: (value) => <PersonGroup names={value} />,
    },
  ];
  return (
    <PageContainer
      title="年度预算管理"
      className={`ds-views ${className}`}
      // 看板页大底色用白色（用户 2026-12-09 定），列底的灰更突出
      style={{ background: 'var(--ds-color-background-primary)', ...style }}
      actions={<PersonGroup names={viewPeople} />}
      primaryAction={<Button onClick={() => Message.info('邀请已记录（演示）')}>邀请成员</Button>}
    >
      <p className="ds-views-description">跟进预算编制与阶段任务，协作确认进度和交付内容。</p>
      <TableCard>
        <div className="ds-views-toolbar">
          <Input
            aria-label="搜索任务"
            placeholder="搜索名称或编号"
            prefix={<IconSearch />}
            value={keyword}
            allowClear
            size="small"
            onChange={setKeyword}
            style={{ width: 280, maxWidth: '100%' }}
          />
          <div className="ds-views-tools">
            <ViewSwitch views={['list', 'board']} value={view} onChange={setView} />
          </div>
        </div>
        {extra}
        {!filtered.length ? (
          <div className="ds-views-empty">
            <Empty
              description={
                board.tasks.length ? (
                  <Space direction="vertical">
                    没有找到匹配的任务<Button onClick={() => setKeyword('')}>清空搜索</Button>
                  </Space>
                ) : (
                  <Space direction="vertical">
                    还没有任务<Button onClick={() => board.setAdding('todo')}>新建任务</Button>
                  </Space>
                )
              }
            />
          </div>
        ) : view === 'list' ? (
          <Table<BoardTask>
            rowKey="id"
            columns={columns}
            data={filtered}
            scroll={{ x: 950 }}
            pagination={false}
          />
        ) : (
          <KanbanBoard
            compactAdd
            columns={taskColumns}
            items={filtered}
            onMove={(id, column, index) => board.move(id, column, index, filtered)}
            onAdd={board.setAdding}
            onMore={() => Message.info('暂无更多操作（演示）')}
            renderItem={(task, actions) => (
              <TaskCard
                title={task.title}
                priority={task.priority}
                description={task.description}
                progress={{ done: task.done, total: task.total }}
                overdue={task.columnId === 'overdue'}
                people={task.people}
                comments={task.comments}
                attachments={task.attachments}
                actions={actions}
                onClick={() => board.setSelectedId(task.id)}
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
