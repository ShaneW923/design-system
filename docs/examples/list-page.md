# 查询列表案例代码

完整代码共 6 个文件，入口是 `list-page/ListPage.tsx`。用法、交互和边界数据见[查询列表](../usage/pattern/list-page.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { ListPage } from './examples/list-page/ListPage';
```

## list-page/ListPage.tsx

```tsx
/** 查询列表示例：用 ListTemplate 接上客户数据。自己的页面照这个写法传入列、筛选条件和接口。 */
import { useRef } from 'react';
import { Message } from '@ds/react-arco';
import { CustomerForm } from '../form/exampleForms';
import {
  DetailDrawer,
  type ListColumn,
  type ListFilter,
  type ListQuery,
  ListTemplate,
} from '@ds/business';
import { customerRecord } from './customerRecord';
import {
  fetchCustomers,
  makeCustomers,
  ownerOptions,
  sourceOptions,
  statusMeta,
  typeOptions,
  type Customer,
} from './mock';

export interface ListPageProps {
  /** 演示用：示例数据条数；0 = 从没有过数据 */
  total?: number;
  /** 演示用：第一次加载失败 */
  failFirstLoad?: boolean;
  /** 演示用：一直停在加载状态，旧数据保留 */
  keepLoading?: boolean;
  /** 演示用：把筛选条件和页码写进地址栏 */
  syncUrl?: boolean;
}

const statuses = Object.entries(statusMeta).map(([value, meta]) => ({ value, ...meta }));

const filters: ListFilter[] = [
  { key: 'type', label: '类型', options: typeOptions },
  { key: 'owner', label: '负责人', options: ownerOptions },
  { key: 'source', label: '来源', options: sourceOptions, more: true },
  { key: 'created', label: '创建时间', type: 'dateRange', more: true },
];

const columns: ListColumn<Customer>[] = [
  { title: '客户名称', dataIndex: 'name', width: 240, ellipsis: true },
  { title: '客户编号', dataIndex: 'id', width: 110 },
  { title: '状态', dataIndex: 'status', width: 100, kind: 'status' },
  { title: '类型', dataIndex: 'type', width: 100 },
  { title: '来源', dataIndex: 'source', width: 90, defaultHidden: true },
  { title: '负责人', dataIndex: 'owner', width: 120, kind: 'person' },
  { title: '合同金额', dataIndex: 'amount', width: 140, kind: 'money' },
  { title: '创建时间', dataIndex: 'createdAt', width: 150 },
];

export function ListPage({ total = 137, failFirstLoad = false, keepLoading, syncUrl }: ListPageProps) {
  // 示例数据只存在当前页面，删除后刷新恢复
  const data = useRef<Customer[]>();
  data.current ??= makeCustomers(total);
  const failNext = useRef(failFirstLoad);

  async function request(query: ListQuery) {
    const result = await fetchCustomers(data.current!, query);
    if (!failNext.current) return result;
    failNext.current = false;
    throw new Error('示例：第一次加载失败');
  }

  async function remove(keys: (string | number)[]) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    data.current = data.current!.filter((customer) => !keys.includes(customer.id));
  }

  return (
    <ListTemplate
      title="客户管理"
      objectName="客户"
      columns={columns}
      statuses={statuses}
      searchLabel="客户名称或编号"
      filters={filters}
      request={request}
      onDelete={remove}
      onExport={() => Message.info('这是示例页面，导出未接入')}
      tableWidth={1100}
      loading={keepLoading}
      syncUrl={syncUrl}
      renderForm={({ record, ...form }) => <CustomerForm {...form} initial={record} />}
      renderDetail={({ record, ...detail }) => (
        <DetailDrawer {...detail} currentUser="林一" record={customerRecord(record)} />
      )}
    />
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

## list-page/customerRecord.tsx

```tsx
import { Tag } from '@ds/react-arco';
import { type DetailDrawerRecord, Person } from '@ds/business';
import { activitiesOf, statusLabel } from '../detail/data';
import type { Customer } from './mock';

/** 把客户数据转成详情抽屉需要的内容 */
export function customerRecord(c: Customer): DetailDrawerRecord {
  const status = statusLabel(c);
  return {
    id: c.id,
    title: c.name,
    status: <Tag color={status.color}>{status.label}</Tag>,
    fieldsTitle: '客户信息',
    fields: [
      { label: '客户编号', value: c.id },
      { label: '客户类型', value: c.type },
      { label: '负责人', value: <Person name={c.owner} /> },
      { label: '客户来源', value: c.source },
      {
        label: '合同金额',
        value: `¥${c.amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}`,
      },
      { label: '创建时间', value: c.createdAt },
    ],
    activities: activitiesOf(c).map((item, index) => ({
      id: String(index),
      time: item.time,
      person: item.who,
      content: item.what,
      type: 'change',
    })),
  };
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

## detail/data.ts

```ts
/** 客户详情的动态；项目示例见 projectData.tsx。 */
import { statusMeta, type Customer } from '../list-page/mock';

export const stages = ['初步接触', '需求确认', '方案报价', '签约'];

export function stageOf(c: Customer) {
  return { active: 0, pending: 1, error: 2, done: 3 }[c.status];
}

export function contactsOf(c: Customer) {
  return [
    { key: '1', name: '陈经理', phone: '138****0001', role: '采购负责人' },
    { key: '2', name: '刘工', phone: '139****0002', role: '技术对接' },
  ].map((x) => ({ ...x, customer: c.id }));
}

export function activitiesOf(c: Customer) {
  return [
    { time: '2026-11-28 09:12', who: c.owner, what: '推进到「方案报价」' },
    { time: '2026-11-27 15:00', who: '李四', what: '上传了附件「报价单.pdf」' },
    { time: '2026-11-27 14:30', who: c.owner, what: `创建了客户「${c.name}」` },
  ];
}

export const statusLabel = (c: Customer) => statusMeta[c.status];
```
