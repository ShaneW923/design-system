# 团队工作台案例代码

完整代码共 7 个文件，入口是 `workbench/TeamWorkbenchPage.tsx`。用法、交互和边界数据见[团队工作台](../usage/pattern/team-workbench.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { TeamWorkbenchPage } from './examples/workbench/TeamWorkbenchPage';
```

## workbench/TeamWorkbenchPage.tsx

```tsx
import { useState } from 'react';
import { Progress, Radio, Table } from '@ds/react-arco';
import {
  IconFolder,
  IconCheckCircle,
  IconClockCircle,
  IconUserGroup,
} from '@ds/react-arco/icon';
import {
  BarChart,
  DetailDrawer,
  DonutChart,
  MetricCard,
  PageContainer,
  Person,
  RankList,
  StatusDot,
  WorkbenchCard,
  WorkbenchGrid,
  type WorkbenchGridItem,
} from '@ds/business';
import type { WorkbenchPageProps } from './PersonalWorkbenchPage';
import { projectBars, statusData, rankData, projects } from './data';
import './workbench.css';
export function TeamWorkbenchPage({
  empty,
  loading,
  failFirstLoad,
  className,
  style,
}: WorkbenchPageProps) {
  const [range, setRange] = useState(7);
  const [error, setError] = useState(failFirstLoad);
  const [opened, setOpened] = useState<(typeof projects)[number]>();
  // 迷你趋势的末值与卡片数值一致，走向与涨跌一致。
  const metricItems = [
    {
      label: '进行中项目',
      value: 12,
      trend: 8,
      icon: <IconFolder />,
      values: [9, 10, 10, 11, 11, 11, 12],
    },
    {
      label: '本月完成任务',
      value: range === 7 ? 186 : 428,
      trend: 16,
      icon: <IconCheckCircle />,
      values:
        range === 7
          ? [120, 135, 142, 150, 163, 171, 186]
          : [280, 305, 331, 352, 376, 401, 428],
    },
    {
      label: '逾期任务',
      value: 7,
      trend: -12,
      positive: 'down' as const,
      icon: <IconClockCircle />,
      values: [11, 10, 10, 9, 8, 8, 7],
    },
    {
      label: '成员数',
      value: 24,
      trend: 4,
      icon: <IconUserGroup />,
      values: [22, 22, 23, 23, 23, 24, 24],
    },
  ];
  const state = loading ? 'loading' : 'ready';
  const grid: WorkbenchGridItem[] = metricItems.map((item) => ({
    key: item.label,
    span: 3,
    content: (
      <MetricCard
        {...item}
        value={empty ? 0 : item.value}
        state={state}
        comparison={empty ? undefined : '较上期'}
        trend={empty ? undefined : item.trend}
        tooltip={`${item.label}，按当前团队范围统计`}
        values={empty ? undefined : item.values}
      />
    ),
  }));
  grid.push(
    {
      key: 'bar',
      span: 8,
      content: (
        <BarChart
          title="各项目任务完成情况"
          data={empty ? [] : projectBars(range)}
          state={loading ? 'loading' : error ? 'error' : 'ready'}
          onRetry={() => setError(false)}
        />
      ),
    },
    {
      key: 'donut',
      span: 4,
      content: (
        <DonutChart
          title="任务状态占比"
          data={empty ? [] : statusData(range)}
          state={state}
        />
      ),
    },
    {
      key: 'rank',
      span: 4,
      content: (
        <WorkbenchCard title="成员本月完成任务 TOP5" state={state}>
          <RankList items={empty ? [] : rankData} />
        </WorkbenchCard>
      ),
    },
    {
      key: 'projects',
      span: 8,
      content: (
        <WorkbenchCard title="项目进度" state={state}>
          <div className="ds-wb-project-table">
            <Table
              style={{ minWidth: 520 }}
              density="compact"
              pagination={false}
              rowKey="id"
              data={empty ? [] : projects}
              columns={[
                {
                  title: '项目',
                  dataIndex: 'name',
                  render: (_: string, row: (typeof projects)[number]) => (
                    <button
                      className="ds-wb-link"
                      onClick={() => setOpened(row)}
                    >
                      {row.name}
                    </button>
                  ),
                },
                {
                  title: '负责人',
                  dataIndex: 'owner',
                  render: (name: string) => <Person name={name} />,
                },
                {
                  title: '状态',
                  dataIndex: 'status',
                  render: (text: string) => (
                    <StatusDot
                      text={text}
                      status={text === '已完成' ? 'success' : 'processing'}
                    />
                  ),
                },
                {
                  title: '进度',
                  dataIndex: 'progress',
                  render: (percent: number) => (
                    <Progress
                      percent={percent}
                      color="var(--ds-color-chart-categorical-1)"
                    />
                  ),
                },
              ]}
            />
          </div>
        </WorkbenchCard>
      ),
    },
  );
  return (
    <PageContainer
      title="团队概览"
      className={`ds-wb-page ${className ?? ''}`}
      style={{ flex: '1 0 auto', ...style }}
      actions={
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
    >
      <WorkbenchGrid items={grid} />
      <DetailDrawer
        currentUser="林一"
        visible={Boolean(opened)}
        onClose={() => setOpened(undefined)}
        record={
          opened
            ? {
                id: opened.id,
                title: opened.name,
                fields: [
                  { label: '负责人', value: <Person name={opened.owner} /> },
                  { label: '状态', value: opened.status },
                  { label: '进度', value: `${opened.progress}%` },
                  {
                    label: '说明',
                    value:
                      '项目成员按当前计划推进任务，并在阶段评审前同步进度。',
                  },
                ],
              }
            : undefined
        }
      />
    </PageContainer>
  );
}
```

## workbench/PersonalWorkbenchPage.tsx

```tsx
import { useState, type CSSProperties } from 'react';
import { Button, Message, Radio, Tag } from '@ds/react-arco';
import { IconRefresh } from '@ds/react-arco/icon';
import {
  DetailDrawer,
  type DetailDrawerRecord,
  IconAction,
  MetricGroup,
  NoticeCard,
  PageContainer,
  Person,
  ScheduleCard,
  ShortcutGrid,
  type TodoItem,
  TodoList,
  TrendChart,
  WelcomeBar,
  WorkbenchCard,
  WorkbenchGrid,
} from '@ds/business';
import { TaskForm } from '../form/exampleForms';
import {
  demoToday,
  makeTodos,
  makeSchedules,
  makeNotices,
  shortcutNames,
  trendData,
} from './data';
import './workbench.css';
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
                    currentUser="林一"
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
        currentUser="林一"
        visible={Boolean(opened)}
        record={opened}
        onClose={() => setOpened(undefined)}
      />
      <TaskForm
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
```

## workbench/data.ts

```ts
import {
  type ChartDatum,
  dateKey,
  type NoticeItem,
  type ScheduleItem,
  type TodoItem,
} from '@ds/business';
export const demoToday = new Date(2026, 11, 9, 9, 30);
export const makeTodos = (): TodoItem[] => [
  {
    id: 'T001',
    title: '整理项目评审材料',
    scope: 'todo',
    person: '林一',
    due: '2026-12-09 18:00',
  },
  {
    id: 'T002',
    title: '确认接口联调计划',
    scope: 'todo',
    person: '周宁',
    due: '2026-12-08 18:00',
    overdue: true,
  },
  {
    id: 'T003',
    title: '更新协作规范文档',
    scope: 'todo',
    person: '陈禾',
    due: '2026-12-10 12:00',
  },
  {
    id: 'A001',
    title: '项目资源调整申请',
    scope: 'approval',
    person: '许川',
    due: '2026-12-09 17:00',
    status: '待审批',
  },
  {
    id: 'A002',
    title: '协作会议安排申请',
    scope: 'approval',
    person: '周宁',
    due: '2026-12-10 12:00',
    status: '待审批',
  },
  {
    id: 'C001',
    title: '知识库更新计划',
    scope: 'created',
    person: '林一',
    due: '2026-12-11 18:00',
    status: '进行中',
  },
];
export const makeSchedules = (): ScheduleItem[] => [
  {
    id: 'S001',
    date: dateKey(demoToday),
    start: '10:00',
    minutes: 30,
    title: '项目进度同步',
    type: '会议',
    place: '线上会议',
    people: ['林一', '周宁', '陈禾', '许川'],
  },
  {
    id: 'S002',
    date: dateKey(demoToday),
    start: '14:00',
    minutes: 60,
    title: '协作流程评审',
    type: '评审',
    place: '会议室 A',
    people: ['林一', '陈禾'],
  },
  {
    id: 'S003',
    date: '2026-12-10',
    start: '09:30',
    minutes: 30,
    title: '知识文档共创',
    type: '协作',
    place: '线上文档',
    people: ['周宁', '许川'],
  },
];
export const makeNotices = (): NoticeItem[] => [
  {
    id: 'N001',
    title: '本周项目协作安排',
    type: '公告',
    time: '2026-12-09',
    person: '林一',
    body: '本周将完成项目阶段评审，' +
      '请各负责人更新进度与待确认事项。\n\n' +
      '评审资料统一放入项目文档，便于成员提前阅读。',
  },
  {
    id: 'N002',
    title: '会议室使用安排更新',
    type: '通知',
    time: '2026-12-08',
    person: '周宁',
    body: '会议开始前请确认参与成员与会议方式。\n\n如有时间调整，请同步更新日程。',
  },
  {
    id: 'N003',
    title: '项目文档编写指南',
    type: '文档',
    time: '2026-12-07',
    person: '陈禾',
    read: true,
    body: '文档先说明背景、目标与当前结论。\n\n' +
      '每项决定记录负责人、时间与下一步，方便后续追踪。',
  },
];
export const shortcutNames = [
  '项目管理',
  '任务中心',
  '审批中心',
  '合同管理',
  '知识文档',
  '我的日程',
  '团队成员',
  '公告中心',
  '协作空间',
  '项目归档',
  '文件管理',
  '个人设置',
  '帮助中心',
];
export function trendData(days = 7): ChartDatum[] {
  return Array.from({ length: days }, (_, index) => ({
    category: dateKey(new Date(2026, 11, 9 - days + index + 1)).slice(5),
    series: '完成任务',
    value: 12 + ((index * 7) % 21),
  }));
}
export const projectBars = (range = 7): ChartDatum[] =>
  ['协作平台', '知识空间', '流程优化', '项目归档'].flatMap(
    (category, index) => [
      {
        category,
        series: '已完成',
        value: 18 + index * 7 + (range === 30 ? 24 : 0),
      },
      {
        category,
        series: '进行中',
        value: 9 + index * 2 + (range === 30 ? 5 : 0),
      },
    ],
  );
export const statusData = (range = 7): ChartDatum[] =>
  ['已完成', '进行中', '待处理'].map((category, index) => ({
    category,
    series: '任务',
    value: [82, 46, 32][index] + (range === 30 ? [63, 18, 12][index] : 0),
  }));
export const rankData = ['林一', '周宁', '陈禾', '许川', '叶青'].map(
  (name, index) => ({
    id: `R${index}`,
    name,
    value: 48 - index * 7,
  }),
);
export const projects = ['协作平台', '知识空间', '流程优化', '项目归档'].map(
  (name, index) => ({
    id: `P00${index + 1}`,
    name,
    owner: ['林一', '周宁', '陈禾', '许川'][index],
    status: index === 3 ? '已完成' : '进行中',
    progress: [72, 58, 36, 100][index],
  }),
);
```

## workbench/workbench.css

```css
.ds-wb-page {
  color: var(--ds-color-text-strong);
}
.ds-wb-stack {
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-16);
  min-width: 0;
}
.ds-wb-project-table {
  overflow-x: auto;
}
@media (max-width: 767px) {
  .ds-wb-page {
    padding: var(--ds-space-16) !important;
  }
}
```

## form/exampleForms.tsx

```tsx
/** 示例页面用的几张弹窗表单：给 ModalForm 传入各自的字段。 */
import { Form, Input, Select } from '@ds/react-arco';
import type { Customer } from '../list-page/mock';
import {
  editableRowsError,
  EditableTable,
  FormSection,
  ModalForm,
  type ModalFormProps,
} from '@ds/business';
import { BasicFields, memberColumns, saveCustomer } from './fields';

export type ExampleFormProps<T extends object = Record<string, any>> = Omit<
  ModalFormProps<T>,
  'title' | 'children' | 'onSubmit'
>;
const people = ['林一', '陈二', '周三', '王四'];

export function CustomerForm(props: ExampleFormProps<Customer>) {
  return (
    <ModalForm<Customer>
      {...props}
      title={props.initial?.id ? '编辑客户' : '新建客户'}
      onSubmit={(values) => saveCustomer({ ...values })}
    >
      <FormSection card={false}>
        <BasicFields selfName={props.initial?.name} />
      </FormSection>
    </ModalForm>
  );
}

export function ProjectForm(props: ExampleFormProps) {
  return (
    <ModalForm {...props} title={props.initial?.id ? '编辑项目' : '新建项目'} onSubmit={saveCustomer}>
      <FormSection card={false}>
        <Form.Item
          field="name"
          label="项目名称"
          rules={[{ required: true, message: '请输入项目名称' }]}
        >
          <Input placeholder="请输入项目名称" maxLength={80} />
        </Form.Item>
        <Form.Item
          field="owner"
          label="负责人"
          rules={[{ required: true, message: '请选择负责人' }]}
        >
          <Select options={[...new Set([props.initial?.owner ?? people[0], ...people])]} />
        </Form.Item>
      </FormSection>
    </ModalForm>
  );
}

/** 含成员表格的项目表单，用宽抽屉 */
export function ProjectMembersForm(props: ExampleFormProps) {
  return (
    <ModalForm {...props} drawer wide title="新建项目" onSubmit={saveCustomer}>
      <FormSection
        title="项目信息"
        card={false}
        notice="含表格的表单使用宽抽屉，便于录入关联成员。"
      >
        <Form.Item
          label="项目名称"
          field="name"
          rules={[{ required: true, message: '请输入项目名称' }]}
        >
          <Input placeholder="请输入项目名称" />
        </Form.Item>
        <Form.Item label="负责人" field="owner">
          <Select placeholder="请选择负责人" options={['林一', '陈二']} />
        </Form.Item>
      </FormSection>
      <FormSection title="成员" card={false}>
        <Form.Item
          field="members"
          validateTrigger="onCheck"
          rules={[
            {
              validator: (value, callback) =>
                callback(editableRowsError(value, memberColumns, '成员')),
            },
          ]}
        >
          <EditableTable name="成员" columns={memberColumns} />
        </Form.Item>
      </FormSection>
    </ModalForm>
  );
}

export function TaskForm(props: ExampleFormProps) {
  return (
    <ModalForm {...props} title="新建任务" onSubmit={saveCustomer}>
      <FormSection card={false}>
        <Form.Item
          field="name"
          label="任务名称"
          rules={[{ required: true, message: '请输入任务名称' }]}
        >
          <Input placeholder="请输入任务名称" maxLength={80} />
        </Form.Item>
        <Form.Item
          field="taskStatus"
          label="状态"
          rules={[{ required: true, message: '请选择状态' }]}
        >
          <Select
            placeholder="请选择状态"
            options={[
              { value: 'todo', label: '未开始' },
              { value: 'doing', label: '进行中' },
              { value: 'done', label: '已完成' },
              { value: 'overdue', label: '已延期' },
            ]}
          />
        </Form.Item>
        <Form.Item
          field="owner"
          label="负责人"
          rules={[{ required: true, message: '请选择负责人' }]}
        >
          <Select placeholder="请选择负责人" options={people} />
        </Form.Item>
        <Form.Item field="description" label="说明">
          <Input.TextArea placeholder="请输入说明" maxLength={200} />
        </Form.Item>
      </FormSection>
    </ModalForm>
  );
}
```

## list-page/mock.ts

```ts
import { type ListQuery } from '@ds/business';

/**
 * 示例数据与模拟接口，接入时换成业务接口。
 * 示例对象是「客户」，只为让页面看起来真实；字段、状态都是示例，不是规范。
 */
export type Status = 'active' | 'done' | 'error' | 'pending';

export interface Customer {
  id: string;
  name: string;
  status: Status;
  type: string;
  owner: string;
  amount: number;
  source: string;
  createdAt: string;
}

export const statusMeta: Record<Status, { label: string; color: string }> = {
  active: { label: '进行中', color: 'arcoblue' },
  done: { label: '已完成', color: 'green' },
  error: { label: '异常', color: 'red' },
  pending: { label: '待处理', color: 'orange' },
};

export const typeOptions = ['企业客户', '个人客户', '渠道客户'];
export const ownerOptions = ['张三', '李四', '王五', '赵六', '钱七'];
export const sourceOptions = ['官网', '展会', '转介绍', '电话'];

const companies = ['星河', '远航', '云帆', '青松', '海岳', '明德', '启航', '北辰', '长风', '致远'];
const suffix = ['科技有限公司', '贸易有限公司', '信息技术有限公司', '咨询有限公司'];
const statuses: Status[] = ['active', 'done', 'error', 'pending'];

function pad(n: number) {
  return String(n).padStart(2, '0');
}

/** 固定种子生成，刷新页面数据不变 */
export function makeCustomers(n: number): Customer[] {
  return Array.from({ length: n }, (_, i) => {
    const day = 1 + (i % 27);
    return {
      id: `C${String(10001 + i)}`,
      name: `${companies[i % companies.length]}${suffix[(i * 7) % suffix.length]}`,
      status: statuses[(i * 5) % statuses.length],
      type: typeOptions[i % typeOptions.length],
      owner: ownerOptions[(i * 3) % ownerOptions.length],
      amount: ((i * 7919) % 500000) + (i % 3 === 0 ? 0.5 : 0),
      source: sourceOptions[(i * 11) % sourceOptions.length],
      createdAt: `2026-${pad(1 + (i % 11))}-${pad(day)} ${pad(8 + (i % 10))}:${pad((i * 13) % 60)}`,
    };
  });
}

/** 模拟后端分页查询：400ms 延迟 */
export function fetchCustomers(
  all: Customer[],
  { page, pageSize, keyword, status, filters }: ListQuery,
): Promise<{ list: Customer[]; total: number }> {
  const { type, owner, source, createdFrom, createdTo } = filters;
  const rows = all.filter(
    (c) =>
      (!status || c.status === status) &&
      (!keyword || c.name.includes(keyword) || c.id.includes(keyword)) &&
      (!type || c.type === type) &&
      (!owner || c.owner === owner) &&
      (!source || c.source === source) &&
      (!createdFrom || c.createdAt.slice(0, 10) >= createdFrom) &&
      (!createdTo || c.createdAt.slice(0, 10) <= createdTo),
  );
  const list = rows.slice((page - 1) * pageSize, page * pageSize);
  return new Promise((resolve) => setTimeout(() => resolve({ list, total: rows.length }), 400));
}
```

## form/fields.tsx

```tsx
/**
 * 示例对象「客户」的表单字段。复制模板后替换成业务字段。
 * 占位符与必填提示均用「请输入 / 请选择 + 字段名」。
 */
import { Form, Input, InputNumber, Select } from '@ds/react-arco';
import { type EditableColumn } from '@ds/business';
import { makeCustomers, ownerOptions, sourceOptions, typeOptions } from '../list-page/mock';

const existingNames = new Set(makeCustomers(137).map((c) => c.name));

/** 模拟远程校验：名称是否已存在（规则：需要请求接口的校验在失焦时触发） */
export function checkNameExists(name: string, selfName?: string): Promise<boolean> {
  return new Promise((r) => setTimeout(() => r(existingNames.has(name) && name !== selfName), 300));
}

export const nameRules = (selfName?: string) => [
  { required: true, message: '请输入客户名称' },
  { maxLength: 50 },
  {
    validateTrigger: 'onBlur',
    validator: async (value: string | undefined, cb: (msg?: string) => void) => {
      if (value && (await checkNameExists(value, selfName))) return cb('客户名称已存在');
      cb();
    },
  },
];

/** 成员表格的列 */
export const memberColumns: EditableColumn[] = [
  { key: 'name', title: '姓名' },
  { key: 'role', title: '角色' },
];

/** 弹窗表单用的少量字段（≤ 8 个） */
export function BasicFields({ selfName }: { selfName?: string }) {
  return (
    <>
      <Form.Item label="客户名称" field="name" rules={nameRules(selfName)}>
        <Input placeholder="请输入客户名称" />
      </Form.Item>
      <Form.Item
        label="客户类型"
        field="type"
        rules={[{ required: true, message: '请选择客户类型' }]}
      >
        <Select placeholder="请选择客户类型" options={typeOptions} />
      </Form.Item>
      <Form.Item label="负责人" field="owner" rules={[{ required: true, message: '请选择负责人' }]}>
        <Select placeholder="请选择负责人" options={ownerOptions} showSearch />
      </Form.Item>
      <Form.Item label="客户来源" field="source">
        <Select placeholder="请选择客户来源" options={sourceOptions} allowClear />
      </Form.Item>
      <Form.Item label="合同金额" field="amount" rules={[{ type: 'number', min: 0 }]}>
        <InputNumber
          placeholder="请输入合同金额"
          prefix="¥"
          precision={2}
          style={{ width: '100%' }}
        />
      </Form.Item>
    </>
  );
}

/** 模拟保存接口：名称里含「失败」时返回字段错误，含「超时」时返回全局错误 */
export function saveCustomer(values: Record<string, unknown>): Promise<void> {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      const name = String(values.name ?? '');
      if (name.includes('超时')) reject(new Error('网络超时'));
      else resolve();
    }, 600),
  );
}
```
