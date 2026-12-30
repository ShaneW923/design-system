# 详情页案例代码

完整代码共 6 个文件，入口是 `detail/DetailPage.tsx`。用法、交互和边界数据见[详情页](../usage/pattern/details.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { DetailPage } from './examples/detail/DetailPage';
```

## detail/DetailPage.tsx

```tsx
import { useMemo, useState, type CSSProperties } from 'react';
import { Alert, Link, List, Message, Steps, Table, Tabs, Tag } from '@ds/react-arco';
import { IconCheck, IconInfoCircleFill } from '@ds/react-arco/icon';
import { ProjectForm } from '../form/exampleForms';
import {
  ActivityDiscussion,
  DetailHeader,
  type DetailLoadState,
  DetailState,
  InfoSections,
  Person,
  TableCard,
} from '@ds/business';
import type { Customer } from '../list-page/mock';
import { projectActivities, projectMembers, projectSections, projectStages } from './projectData';
import './detail.css';

export interface DetailPageProps {
  /** 传入客户时显示客户详情；不传显示项目详情。 */
  customer?: Customer;
  onBack?: () => void;
  variant?: 'default' | 'progress';
  state?: DetailLoadState;
  onRetry?: () => void;
  className?: string;
  style?: CSSProperties;
}
export function DetailPage(props: DetailPageProps) {
  return <DetailPageContent key={props.customer?.id ?? 'project'} {...props} />;
}
function DetailPageContent({
  customer,
  onBack = () => Message.info('返回列表'),
  variant = 'default',
  state = 'ready',
  onRetry,
  className,
  style,
}: DetailPageProps) {
  const [title, setTitle] = useState(customer?.name ?? '协作平台建设项目');
  const [stage, setStage] = useState(3);
  const [editing, setEditing] = useState(false);
  const [activities, setActivities] = useState(projectActivities);
  const [owner, setOwner] = useState(customer?.owner ?? '林一');
  const number = customer?.id ?? 'P202612001';
  const initial = useMemo(() => ({ id: number, name: title, owner }), [number, title, owner]);
  const fields = [
    { label: '项目名称', value: title },
    { label: '项目编号', value: number },
    { label: '项目类型', value: '内部协作' },
    { label: '负责人', value: <Person name={owner} /> },
    { label: '开始日期', value: '2026-12-01' },
    { label: '项目说明', value: '统一项目协作流程，完善成员分工和交付安排。', span: 3 },
  ];
  return (
    <div className={`ds-detail-page ${className ?? ''}`} style={style}>
      <DetailState state={state} onRetry={onRetry}>
        <DetailHeader
          title={title}
          number={number}
          status={
            <Tag color={stage === 5 ? 'green' : 'arcoblue'}>
              {stage === 5 ? '已结项' : '进行中'}
            </Tag>
          }
          onBack={onBack}
          actions={[
            {
              key: 'edit',
              label: '编辑',
              onClick: () => {
                setEditing(true);
              },
            },
            {
              key: 'copy',
              label: '复制链接',
              onClick: async () => {
                try {
                  await navigator.clipboard.writeText(window.location.href);
                  Message.success('已复制链接');
                } catch {
                  Message.error('复制失败，请复制浏览器地址');
                }
              },
            },
            {
              key: 'delete',
              label: '删除项目',
              danger: true,
              confirm: '删除后不可恢复，相关的成员安排和动态也会一起删除。',
              onClick: () => {
                Message.success('已删除');
                onBack();
              },
            },
            {
              key: 'advance',
              label: '推进阶段',
              primary: true,
              disabled: stage === 5,
              onClick: () => {
                setStage((value) => Math.min(5, value + 1));
                setActivities((items) => [
                  {
                    id: `stage-${Date.now()}`,
                    time: new Date().toLocaleString('sv-SE').slice(0, 16),
                    person: owner,
                    content: `推进到「${projectStages[stage]}」阶段`,
                    type: 'change',
                  },
                  ...items,
                ]);
                Message.success('已推进到下一阶段');
              },
            },
          ]}
          meta={[
            { label: '负责人', value: <Person name={owner} /> },
            { label: '项目类型', value: '内部协作' },
            {
              label: '合同金额',
              value: `¥${(customer?.amount ?? 128000).toLocaleString('zh-CN')}`,
            },
            { label: '创建时间', value: '2026-12-01' },
          ]}
          stages={variant === 'progress' ? undefined : projectStages}
          current={stage}
        />
        {variant === 'progress' && (
          <div className="ds-detail-progress ds-part-steps-scroll-mobile">
            <Steps className="ds-detail-progress-steps" current={stage} size="small">
              {projectStages.map((item, index) => (
                <Steps.Step
                  key={item}
                  title={item}
                  icon={
                    index < stage - 1 ? (
                      <IconCheck style={{ color: 'var(--ds-color-text-link)' }} />
                    ) : undefined
                  }
                  description={index < stage ? `12-0${index + 1} 10:30` : '待处理'}
                />
              ))}
            </Steps>
            <Alert
              type="info"
              icon={<IconInfoCircleFill style={{ color: 'var(--ds-color-text-link)' }} />}
              content={
                stage === 5
                  ? '项目已结项，全部阶段处理完成。'
                  : `项目正在${projectStages[stage - 1]}阶段，距离计划完成还有 22 天。`
              }
            />
          </div>
        )}
        <div className="ds-detail-main">
          <TableCard className="ds-detail-primary" style={{ borderRadius: 'var(--ds-radius-8)' }}>
            <Tabs defaultActiveTab="info">
              <Tabs.TabPane key="info" title="基本信息">
                <InfoSections
                  sections={[{ title: '基本信息', fields }, ...projectSections(true)]}
                />
              </Tabs.TabPane>
              <Tabs.TabPane key="members" title="成员">
                <div className="ds-detail-table">
                  <Table
                    rowKey="key"
                    density="compact"
                    pagination={false}
                    scroll={{ x: 480 }}
                    columns={[
                      {
                        title: '姓名',
                        dataIndex: 'name',
                        render: (name) => <Person name={name} />,
                      },
                      { title: '手机号', dataIndex: 'phone' },
                      { title: '职务', dataIndex: 'role' },
                    ]}
                    data={projectMembers}
                  />
                </div>
              </Tabs.TabPane>
              <Tabs.TabPane key="files" title="附件">
                <List
                  size="small"
                  dataSource={['项目计划.pdf', '交付清单.pdf']}
                  render={(file) => (
                    <List.Item
                      key={file}
                      actions={[
                        <Link
                          key="download"
                          onClick={() => Message.info('示例附件，接入文件服务后可下载')}
                        >
                          下载
                        </Link>,
                      ]}
                    >
                      {file}
                    </List.Item>
                  )}
                />
              </Tabs.TabPane>
            </Tabs>
          </TableCard>
          <TableCard style={{ borderRadius: 'var(--ds-radius-8)' }}>
            <h2 className="ds-text-title-xsmall" style={{ margin: '0 0 var(--ds-space-16)' }}>
              动态
            </h2>
            <ActivityDiscussion items={activities} currentUser="林一" />
          </TableCard>
        </div>
      </DetailState>
      <ProjectForm
        visible={editing}
        initial={initial}
        onClose={() => setEditing(false)}
        onSaved={(values) => {
          if (typeof values?.name === 'string') setTitle(values.name);
          if (typeof values?.owner === 'string') setOwner(values.owner);
        }}
      />
    </div>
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

## detail/projectData.tsx

```tsx
/** 项目示例的数据。 */
import { Table } from '@ds/react-arco';
import { type ActivityItem, type DetailSection, InfoSection, Person } from '@ds/business';
import './detail.css';
export const projectStages = ['立项', '规划', '执行', '验收', '结项'];
export const projectActivities: ActivityItem[] = [
  {
    id: 'p1',
    time: '2026-12-09 10:30',
    person: '陈二',
    content: '推进到「执行」阶段',
    type: 'change',
  },
  {
    id: 'p2',
    time: '2026-12-09 09:20',
    person: '林一',
    content: '已补充本周的交付安排。',
    type: 'comment',
  },
  {
    id: 'p3',
    time: '2026-12-08 16:00',
    person: '周三',
    content: '上传附件「项目计划.pdf」',
    type: 'change',
  },
  { id: 'p4', time: '2026-12-08 11:20', person: '林一', content: '创建项目', type: 'change' },
];
export const projectMembers = [
  { key: '1', name: '林一', phone: '138****0001', role: '项目负责人' },
  { key: '2', name: '陈二', phone: '139****0002', role: '协作成员' },
];
const projectExpenses = [
  { key: '1', title: '项目调研', amount: '¥2,400.00', owner: '林一' },
  { key: '2', title: '阶段评审', amount: '¥1,200.00', owner: '陈二' },
];
const expenses = (
  <InfoSection title="费用明细" level={2}>
    <div className="ds-detail-table">
      <Table
        rowKey="key"
        density="compact"
        pagination={false}
        columns={[
          { title: '费用项目', dataIndex: 'title' },
          { title: '金额', dataIndex: 'amount' },
          { title: '经办人', dataIndex: 'owner', render: (name) => <Person name={name} /> },
        ]}
        data={projectExpenses}
        scroll={{ x: 400 }}
      />
    </div>
  </InfoSection>
);
/** 基本信息之外的分组 */
export const projectSections = (withExpenses = false): DetailSection[] => [
  {
    title: '协作安排',
    fields: [
      { label: '协作成员', value: <Person name="陈二" /> },
      { label: '计划完成', value: '2026-12-31' },
      { label: '备注', value: '每周五同步项目进度，阶段交付后共同验收。', span: 3 },
    ],
    content: withExpenses && expenses,
  },
];
/** 三栏抽屉右侧的附加信息 */
export const projectAside: DetailSection[] = [
  {
    title: '记录信息',
    fields: [
      { label: '创建人', value: <Person name="林一" /> },
      { label: '更新时间', value: '2026-12-09 10:30' },
    ],
  },
];
```

## detail/detail.css

```css
.ds-detail-page {
  flex: 1;
  min-width: 0;
  background: var(--ds-color-background-secondary);
}
.ds-detail-main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  align-items: start;
  padding: var(--ds-space-24);
  gap: var(--ds-space-16);
}
.ds-detail-main > *,
.ds-detail-primary {
  min-width: 0;
}
.ds-detail-progress {
  margin: var(--ds-space-24) var(--ds-space-24) 0;
}
.ds-detail-progress .ds-detail-progress-steps {
  margin-bottom: var(--ds-space-16);
}
.ds-detail-table {
  overflow-x: auto;
}
@media (max-width: 1000px) {
  .ds-detail-main {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 767px) {
  .ds-detail-main {
    padding: var(--ds-space-16);
  }
  .ds-detail-progress {
    margin: var(--ds-space-16) var(--ds-space-16) 0;
  }
}
.ds-approval-page {
  display: flex;
  flex: 1;
  min-height: 100%;
  min-width: 0;
  align-items: stretch;
  background: var(--ds-color-background-primary);
}
.ds-approval-list {
  width: 320px;
  flex: none;
  border-right: 1px solid var(--ds-color-border-weak);
}
.ds-approval-filter {
  padding: var(--ds-space-16);
  border-bottom: 1px solid var(--ds-color-border-weak);
}
.ds-approval-filter h1 {
  margin: 0 0 var(--ds-space-16);
}
.ds-approval-filter > .ds-approval-views {
  margin-bottom: var(--ds-space-12);
}
.ds-approval-list-item {
  display: block;
  width: 100%;
  padding: var(--ds-space-16);
  border: 0;
  border-bottom: 1px solid var(--ds-color-border-weak);
  background: transparent;
  color: var(--ds-color-text-strong);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.ds-approval-list-item > span + span {
  margin-top: var(--ds-space-12);
}
.ds-approval-list-item:hover {
  background: var(--ds-color-fill-secondary-hover);
}
.ds-approval-list-item[aria-pressed='true'] {
  background: var(--ds-color-fill-selected);
}
.ds-approval-list-item:focus-visible {
  outline: 2px solid var(--ds-color-border-focus);
  outline-offset: -2px;
}
.ds-approval-detail {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.ds-approval-content {
  padding: var(--ds-space-24);
  flex: 1;
}
@media (max-width: 767px) {
  .ds-approval-page {
    flex-direction: column;
  }
  .ds-approval-list {
    width: 100%;
    border-right: 0;
  }
  .ds-approval-list > [role='list'] {
    max-height: 280px;
    overflow-y: auto;
  }
  .ds-approval-content {
    padding: var(--ds-space-16);
  }
}

.ds-approval-list,
.ds-approval-list-item {
  box-sizing: border-box;
}
.ds-approval-page {
  height: 100dvh;
  min-height: 0;
  flex: none;
}
.ds-approval-list {
  overflow-y: auto;
}
.ds-approval-detail {
  min-height: 0;
}
.ds-approval-content {
  overflow-y: auto;
}
.ds-approval-detail > div:last-child {
  flex-shrink: 0;
}
@media (max-width: 767px) {
  .ds-approval-page {
    height: auto;
    min-height: 100%;
  }
  .ds-approval-list {
    overflow: visible;
  }
  .ds-approval-content {
    overflow: visible;
  }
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
