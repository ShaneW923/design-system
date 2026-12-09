import { useState, type CSSProperties } from 'react';
import { Button, Message, Radio, Tag } from '@ds/react-arco';
import { IconRefresh, IconExclamationCircleFill } from '@ds/react-arco/icon';
import { PageContainer } from '../blocks/PageContainer';
import { IconAction } from '../blocks/cells/IconAction';
import { Person } from '../blocks/cells/Person';
import { DetailDrawer, type DetailDrawerRecord } from '../detail/DetailDrawer';
import { ModalForm } from '../form/ModalForm';
import { TrendChart } from '../charts/TrendChart';
import { WorkbenchCard } from './blocks/WorkbenchCard';
import { WorkbenchGrid } from './blocks/WorkbenchGrid';
import { WelcomeBar } from './blocks/WelcomeBar';
import { MetricGroup } from './blocks/MetricGroup';
import { TodoList, type TodoItem } from './blocks/TodoList';
import { ScheduleCard } from './blocks/ScheduleCard';
import { ShortcutGrid } from './blocks/ShortcutGrid';
import { NoticeCard } from './blocks/NoticeCard';
import {
  demoToday,
  makeTodos,
  makeSchedules,
  makeNotices,
  shortcutNames,
  trendData,
} from './data';
const taskStatusLabels: Record<string, string> = {
  todo: '未开始',
  doing: '进行中',
  done: '已完成',
  overdue: '已延期',
};
export interface WorkbenchPageProps {
  empty?: boolean;
  loading?: boolean;
  failFirstLoad?: boolean;
  className?: string;
  style?: CSSProperties;
}
export function PersonalWorkbenchPage({
  empty,
  loading,
  failFirstLoad,
  className,
  style,
}: WorkbenchPageProps) {
  const [todos, setTodos] = useState(() => (empty ? [] : makeTodos()));
  const [schedules, setSchedules] = useState(() =>
    empty ? [] : makeSchedules(),
  );
  const [notices, setNotices] = useState(() => (empty ? [] : makeNotices()));
  const [selected, setSelected] = useState(['0', '1', '2', '3', '4', '5']);
  const [error, setError] = useState(failFirstLoad);
  const [range, setRange] = useState(7);
  const [opened, setOpened] = useState<DetailDrawerRecord>();
  const [creating, setCreating] = useState(false);
  const [editingShortcuts, setEditingShortcuts] = useState(false);
  const [completed, setCompleted] = useState(empty ? 0 : 28);
  const todoCount = todos.filter((item) => item.scope === 'todo').length;
  const todayMeetings = schedules.filter(
    (row) => row.date === '2026-12-09',
  ).length;
  const approvalCount = todos.filter(
    (item) => item.scope === 'approval',
  ).length;
  const openTodo = (item: TodoItem) =>
    setOpened({
      id: item.id,
      title: item.title,
      status: <Tag>{item.status ?? '待处理'}</Tag>,
      fields: [
        { label: '发起人', value: <Person name={item.person} /> },
        { label: '截止时间', value: item.due },
        {
          label: '说明',
          value: '请确认当前事项的相关资料，并在项目中同步处理进度。',
        },
      ],
    });
  return (
    <PageContainer
      title="个人工作台"
      className={`ds-wb-page ${className ?? ''}`}
      style={{ flex: '1 0 auto', ...style }}
    >
      <WelcomeBar
        name="林一"
        now={demoToday}
        hint={`今天有 ${todoCount} 项待办、${todayMeetings} 个会议`}
        actions={
          <>
            <Button onClick={() => Message.info('工作台内容已是最新')}>
              刷新
            </Button>
            <Button type="primary" onClick={() => setCreating(true)}>
              新建任务
            </Button>
          </>
        }
      />
      {loading ? (
        <WorkbenchGrid
          items={[12, 8, 4, 8, 4].map((span, index) => ({
            key: String(index),
            span: span as 4 | 8 | 12,
            content: <WorkbenchCard state="loading" title="加载中" />,
          }))}
        />
      ) : (
        <WorkbenchGrid
          items={[
            {
              key: 'metrics',
              span: 12,
              content: (
                <MetricGroup
                  items={[
                    { label: '待办', value: todoCount, unit: '项' },
                    { label: '待我审批', value: approvalCount, unit: '项' },
                    {
                      label: '今日会议',
                      value: schedules.filter(
                        (row) => row.date === '2026-12-09',
                      ).length,
                      unit: '个',
                    },
                    {
                      label: '本周完成',
                      value: completed,
                      unit: '项',
                      trend: empty ? undefined : 12,
                    },
                  ]}
                />
              ),
            },
            {
              key: 'left',
              span: 8,
              content: (
                <div className="ds-wb-stack">
                  <WorkbenchCard
                    title="我的待办"
                    state={error ? 'error' : 'ready'}
                    onRetry={() => setError(false)}
                    extra={
                      <IconAction
                        label="刷新待办"
                        icon={<IconRefresh />}
                        onClick={() => Message.info('待办已刷新')}
                      />
                    }
                  >
                    <TodoList
                      items={todos}
                      onChange={(next) => {
                        setCompleted(
                          (count) => count + todos.length - next.length,
                        );
                        setTodos(next);
                      }}
                      onOpen={openTodo}
                      onMore={() =>
                        setOpened({
                          id: 'TODOS',
                          title: '全部待办',
                          fields: todos.map((item) => ({
                            label: item.id,
                            value: (
                              <button
                                className="ds-wb-link"
                                onClick={() => openTodo(item)}
                              >
                                {item.title}
                              </button>
                            ),
                          })),
                        })
                      }
                    />
                  </WorkbenchCard>
                  <TrendChart
                    title="我的任务完成趋势"
                    data={empty ? [] : trendData(range)}
                    area
                    controls={
                      <Radio.Group
                        type="button"
                        size="small"
                        value={range}
                        onChange={setRange}
                        options={[
                          { label: '近 7 天', value: 7 },
                          { label: '近 30 天', value: 30 },
                        ]}
                      />
                    }
                  />
                </div>
              ),
            },
            {
              key: 'right',
              span: 4,
              content: (
                <div className="ds-wb-stack">
                  <ScheduleCard
                    today={demoToday}
                    items={schedules}
                    onAdd={(row) => setSchedules((all) => [...all, row])}
                  />
                  <WorkbenchCard
                    title="常用入口"
                    extra={
                      <Button
                        type="text"
                        size="small"
                        onClick={() => setEditingShortcuts(true)}
                      >
                        编辑入口
                      </Button>
                    }
                  >
                    <ShortcutGrid
                      selected={selected}
                      onChange={setSelected}
                      editing={editingShortcuts}
                      onEditingChange={setEditingShortcuts}
                      items={shortcutNames.map((name, index) => ({
                        id: String(index),
                        name,
                        onClick: () =>
                          setOpened({
                            id: `ENTRY${index}`,
                            title: name,
                            fields: [
                              {
                                label: '说明',
                                value: '演示入口，可在产品接入时配置目标页面。',
                              },
                            ],
                          }),
                      }))}
                    />
                  </WorkbenchCard>
                  <NoticeCard
                    items={notices}
                    onRead={(id) =>
                      setNotices((all) =>
                        all.map((row) =>
                          row.id === id ? { ...row, read: true } : row,
                        ),
                      )
                    }
                  />
                </div>
              ),
            },
          ]}
        />
      )}
      <DetailDrawer
        visible={Boolean(opened)}
        record={opened}
        onClose={() => setOpened(undefined)}
      />
      <ModalForm
        task
        confirmIcon={<IconExclamationCircleFill style={{ color: 'var(--ds-color-text-warning)' }} />}
        style={{ maxWidth: 'calc(100vw - 32px)' }}
        visible={creating}
        onClose={() => setCreating(false)}
        onSaved={(values) => {
          if (!values) return;
          setTodos((all) => [
            {
              id: `T${Date.now()}`,
              title: String(values.name),
              scope: values.taskStatus === 'done' ? 'created' : 'todo',
              status: taskStatusLabels[String(values.taskStatus)],
              overdue: values.taskStatus === 'overdue',
              person: String(values.owner ?? '林一'),
              due: String(values.deadline ?? '2026-12-10 18:00'),
            },
            ...all,
          ]);
        }}
      />
    </PageContainer>
  );
}
