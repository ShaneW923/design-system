# 任务看板案例代码

完整代码共 8 个文件，入口是 `views/KanbanPage.tsx`。用法、交互和边界数据见[任务看板](../usage/pattern/task-board.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { KanbanPage } from './examples/views/KanbanPage';
```

## views/KanbanPage.tsx

```tsx
import { useState, type CSSProperties, type ReactNode } from 'react';
import { Button, Empty, Message, Select, Space, Tag } from '@ds/react-arco';
import { IconMore, IconPlus } from '@ds/react-arco/icon';
import { KanbanBoard, PageContainer, QuickFilterBar, TableCard, TaskCard } from '@ds/business';
import { TaskForm } from '../form/exampleForms';
import { TaskDetails } from './TaskDetails';
import { useBoardTasks } from './useBoardTasks';
import { taskColumns, viewPeople } from './data';
import './views.css';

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
      className={`ds-views ds-part-status-large ds-part-card-compact-mobile ${className}`}
      // 看板页大底色用白色，列底的灰更突出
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
          <div className="ds-views-empty ds-part-empty-readable">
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
      <TaskForm
        visible={Boolean(board.adding)}
        initial={board.initial}
        onSaved={board.saved}
        onClose={() => board.setAdding(undefined)}
      />
    </PageContainer>
  );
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

## views/TaskDetails.tsx

```tsx
import { Tag } from '@ds/react-arco';
import { DetailDrawer, PersonGroup, StatusDot } from '@ds/business';
import { taskColumns, type BoardTask } from './data';
export function TaskDetails({ task, onClose }: { task?: BoardTask; onClose: () => void }) {
  const column = taskColumns.find((item) => item.id === task?.columnId);
  return (
    <DetailDrawer
      currentUser="林一"
      visible={Boolean(task)}
      onClose={onClose}
      record={
        task
          ? {
              id: task.id,
              title: task.title,
              status: (
                <StatusDot
                  className="ds-part-status-large"
                  text={column?.title ?? ''}
                  status={column?.status}
                />
              ),
              fields: [
                { label: '任务编号', value: task.id },
                { label: '状态', value: column?.title },
                { label: '任务类型', value: task.type },
                {
                  label: '优先级',
                  value: (
                    <Tag color={{ 高: 'red', 中: 'orange', 低: 'green' }[task.priority]}>
                      {task.priority}
                    </Tag>
                  ),
                },
                { label: '说明', value: task.description || '-' },
                { label: '成员', value: <PersonGroup names={task.people} /> },
                { label: '子任务', value: `${task.done}/${task.total}` },
              ],
            }
          : undefined
      }
    />
  );
}
```

## views/useBoardTasks.ts

```ts
import { useMemo, useState } from 'react';
import { Message } from '@ds/react-arco';
import { makeTasks, taskColumns, viewPeople, type BoardTask } from './data';

export function useBoardTasks(empty = false, emptyLastColumn = false) {
  const [tasks, setTasks] = useState(() =>
    empty ? [] : makeTasks().filter((task) => !emptyLastColumn || task.columnId !== 'overdue'),
  );
  const [selectedId, setSelectedId] = useState<string>();
  const [adding, setAdding] = useState<string>();
  const initial = useMemo(() => ({ taskStatus: adding ?? 'todo', owner: viewPeople[0] }), [adding]);
  const selected = tasks.find((task) => task.id === selectedId);

  function move(id: string, columnId: string, index: number, visible = tasks) {
    if (!taskColumns.some((column) => column.id === columnId)) return;
    setTasks((current) => {
      const task = current.find((row) => row.id === id);
      if (!task) return current;
      const rest = current.filter((row) => row.id !== id);
      const siblings = rest.filter((row) => row.columnId === columnId);
      const shown = visible.filter((row) => row.columnId === columnId && row.id !== id);
      const anchor = shown[index];
      const last = shown.at(-1);
      const insertion = anchor
        ? siblings.findIndex((row) => row.id === anchor.id)
        : last
          ? siblings.findIndex((row) => row.id === last.id) + 1
          : 0;
      const next = { ...task, columnId };
      const before = siblings[insertion];
      if (before)
        rest.splice(
          rest.findIndex((row) => row.id === before.id),
          0,
          next,
        );
      else if (siblings.length)
        rest.splice(rest.findIndex((row) => row.id === siblings.at(-1)?.id) + 1, 0, next);
      else rest.push(next);
      return rest;
    });
    Message.success(`已移到「${taskColumns.find((column) => column.id === columnId)?.title}」`);
  }
  function saved(values?: Record<string, unknown>) {
    const name = String(values?.name ?? '').trim();
    if (!name) return;
    const columnId = String(values?.taskStatus ?? adding ?? 'todo');
    const task: BoardTask = {
      id: `T${Date.now()}`,
      title: name,
      columnId,
      description: String(values?.description ?? ''),
      owner: String(values?.owner ?? viewPeople[0]),
      priority: '中',
      type: '协作',
      people: [String(values?.owner ?? viewPeople[0])],
      done: 0,
      total: 0,
      comments: 0,
      attachments: 0,
    };
    setTasks((current) => [task, ...current]);
  }
  return { tasks, selected, setSelectedId, adding, setAdding, initial, move, saved };
}
```

## views/data.ts

```ts
import { type KanbanColumnData } from '@ds/business';
export const viewPeople = ['林一', '陈二', '周三', '王四'];
export const approvalTypes = ['请假', '出差', '报销'];
export const approvalStates = ['待提交', '审批中', '已通过', '已驳回'];
export const approvalColors = ['gray', 'arcoblue', 'green', 'red'];
export interface ApprovalRecord {
  id: string;
  title: string;
  type: string;
  status: string;
  owner: string;
  processedAt: string;
  fields: { label: string; value: string }[];
}
export function makeApprovals(count = 57): ApprovalRecord[] {
  return Array.from({ length: count }, (_, index) => {
    const type = approvalTypes[index % 3];
    const day = String((index % 20) + 1).padStart(2, '0');
    const fields =
      type === '请假'
        ? [
            { label: '请假类型', value: '年假' },
            { label: '开始日期', value: `2026-12-${day}` },
            { label: '请假事由', value: '处理个人事务，已完成工作交接' },
          ]
        : type === '出差'
          ? [
              { label: '出差地点', value: ['上海', '杭州', '苏州'][index % 3] },
              { label: '出差日期', value: `2026-12-${day}` },
              { label: '出差事由', value: '项目沟通与阶段评审' },
            ]
          : [
              { label: '报销类型', value: '差旅费用' },
              { label: '报销金额', value: `¥${(index + 1) * 120}.00` },
              { label: '报销事由', value: '项目出差期间的交通与住宿费用' },
            ];
    return {
      id: `A${1001 + index}`,
      title: `${type}申请 ${String(index + 1).padStart(2, '0')}`,
      type,
      status: approvalStates[index % 4],
      owner: viewPeople[index % 4],
      processedAt: `12-${day} 16:38`,
      fields,
    };
  });
}
export const taskColumns: KanbanColumnData[] = [
  { id: 'todo', title: '未开始', status: 'default' },
  { id: 'doing', title: '进行中', status: 'processing' },
  { id: 'done', title: '已完成', status: 'success' },
  { id: 'overdue', title: '已延期', status: 'error' },
];
export interface BoardTask {
  id: string;
  title: string;
  columnId: string;
  description: string;
  priority: '高' | '中' | '低';
  owner: string;
  type: string;
  people: string[];
  done: number;
  total: number;
  comments: number;
  attachments: number;
}
export function makeTasks(): BoardTask[] {
  const names = [
    '成员培训',
    '项目文档',
    '预算录入',
    '规则配置',
    '进度提醒',
    '权限核对',
    '费用汇总',
    '报表导出',
    '方案评审',
    '数据校验',
    '交接确认',
    '单元测试',
  ];
  return names.map((title, index) => ({
    id: `T${index + 1}`,
    title,
    columnId: index < 2 ? 'todo' : index < 7 ? 'doing' : index < 11 ? 'done' : 'overdue',
    description: `完善${title}的操作流程，整理本阶段需要确认的内容，与成员协作完成。`,
    priority: (['高', '中', '低'] as const)[index % 3],
    owner: viewPeople[index % 4],
    type: ['设计', '开发', '协作'][index % 3],
    people: [viewPeople[index % 4], viewPeople[(index + 1) % 4]],
    done: index < 7 ? 6 : index < 11 ? 12 : 3,
    total: 12,
    comments: index % 4,
    attachments: index % 3,
  }));
}
```

## views/views.css

```css
.ds-views {
  min-width: 0;
  color: var(--ds-color-text-strong);
}
.ds-views-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ds-space-12);
  align-items: center;
  margin-bottom: var(--ds-space-16);
}
.ds-views-tools {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ds-space-8);
  align-items: center;
  margin-left: auto;
}
.ds-views-pagination {
  margin-top: var(--ds-space-16);
}
.ds-views-description {
  color: var(--ds-color-text-medium);
  margin: 0 0 var(--ds-space-16);
}
.ds-views-empty {
  padding: var(--ds-space-32);
  color: var(--ds-color-text-medium);
}
@media (max-width: 767px) {
  .ds-views > div {
    max-width: 100%;
  }
  .ds-views-tools {
    margin-left: 0;
    max-width: 100%;
  }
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
