# 分步表单案例代码

完整代码共 3 个文件，入口是 `form/StepFormPage.tsx`。用法、交互和边界数据见[分步表单](../usage/pattern/step-form.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { StepFormPage } from './examples/form/StepFormPage';
```

## form/StepFormPage.tsx

```tsx
import { FormSection, scrollFormError, StickyFooter } from '@ds/business';
/**
 * 分步表单页
 * 有先后顺序的内容逐步填写；下一步仅校验当前步。
 */
import { useRef, useState } from 'react';
import {
  Button,
  Card,
  Descriptions,
  Form,
  Input,
  Message,
  Modal,
  PageHeader,
  Radio,
  Result,
  Select,
  Steps,
  Upload,
} from '@ds/react-arco';
import { nameRules, saveCustomer } from './fields';
import { ownerOptions, typeOptions } from '../list-page/mock';

const steps = [
  { title: '填写基本信息', fields: ['name', 'type', 'owner'] },
  { title: '上传资质材料', fields: ['license'] },
  { title: '确认并提交', fields: [] as string[] },
];

export function StepFormPage({ onBack = () => Message.info('返回列表') }: { onBack?: () => void }) {
  const [form] = Form.useForm();
  const nextLock = useRef(false);
  const submitLock = useRef(false);
  const [cur, setCur] = useState(0);
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);

  function cancel() {
    if (!dirty) return onBack();
    Modal.confirm({
      title: '放弃未保存的修改？',
      content: '离开后，已填写的内容不会保存。',
      cancelText: '继续编辑',
      okText: '放弃修改',
      onOk: () => {
        onBack();
      },
    });
  }

  /** 规则：「下一步」始终可点，点了只校验当前步 */
  const next = async () => {
    if (nextLock.current) return;
    nextLock.current = true;
    try {
      await form.validate(steps[cur].fields);
      setCur(cur + 1);
    } catch (error) {
      scrollFormError(form, error);
      /* 错误已显示在字段下方 */
    } finally {
      nextLock.current = false;
    }
  };

  const submit = async () => {
    if (submitLock.current) return;
    submitLock.current = true;
    try {
      await form.validate();
    } catch (error) {
      setCur(1);
      requestAnimationFrame(() => scrollFormError(form, error));
      submitLock.current = false;
      return;
    }
    setSaving(true);
    try {
      await saveCustomer(form.getFieldsValue());
      setDirty(false);
      setDone(true);
    } catch {
      Message.error('提交失败，请稍后重试');
    } finally {
      submitLock.current = false;
      setSaving(false);
    }
  };

  const values = form.getFieldsValue();

  return (
    <div
      style={{
        background: 'var(--ds-color-background-secondary)',
        flex: 1,
        minHeight: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ padding: 'var(--ds-space-24)', flex: 1 }}>
        <PageHeader
          style={{ padding: 0, marginBottom: 'var(--ds-space-16)', background: 'transparent' }}
          backIcon
          onBack={cancel}
          title="新建客户"
        />
        <FormSection>
          <Steps current={done ? 4 : cur + 1} style={{ maxWidth: 720, margin: 'var(--ds-space-8) auto var(--ds-space-32)' }}>
            {steps.map((s) => (
              <Steps.Step key={s.title} title={s.title} />
            ))}
          </Steps>

          {done ? (
            <Result
              status="success"
              title="已提交"
              subTitle="资料审核通过后会通知负责人。"
              extra={[
                <Button key="back" onClick={onBack}>
                  返回列表
                </Button>,
                <Button
                  key="again"
                  type="primary"
                  onClick={() => {
                    form.resetFields();
                    setCur(0);
                    setDirty(false);
                    setDone(false);
                  }}
                >
                  继续新建
                </Button>,
              ]}
            />
          ) : (
            <Form
              form={form}
              layout="vertical"
              onValuesChange={() => setDirty(true)}
              style={{ maxWidth: 560, margin: '0 auto' }}
            >
              <div style={{ display: cur === 0 ? 'block' : 'none' }}>
                <Form.Item label="客户名称" field="name" rules={nameRules()}>
                  <Input placeholder="请输入客户名称" />
                </Form.Item>
                <Form.Item
                  label="客户类型"
                  field="type"
                  rules={[{ required: true, message: '请选择客户类型' }]}
                >
                  <Radio.Group options={typeOptions} />
                </Form.Item>
                <Form.Item
                  label="负责人"
                  field="owner"
                  rules={[{ required: true, message: '请选择负责人' }]}
                >
                  <Select placeholder="请选择负责人" options={ownerOptions} />
                </Form.Item>
              </div>
              <div style={{ display: cur === 1 ? 'block' : 'none' }}>
                <Form.Item
                  label="营业执照"
                  field="license"
                  triggerPropName="fileList"
                  rules={[{ required: true, message: '请上传营业执照' }]}
                >
                  <Upload
                    autoUpload={false}
                    drag
                    action="/"
                    limit={1}
                    tip="支持 pdf、png、jpg，不超过 10MB"
                  />
                </Form.Item>
              </div>
              {cur === 2 && (
                <Descriptions
                  column={1}
                  title="请确认以下信息"
                  data={[
                    { label: '客户名称', value: values.name ?? '-' },
                    { label: '客户类型', value: values.type ?? '-' },
                    { label: '负责人', value: values.owner ?? '-' },
                    { label: '营业执照', value: values.license?.[0]?.name ?? '-' },
                  ]}
                />
              )}
            </Form>
          )}
        </FormSection>
      </div>

      {!done && (
        // 吸底操作栏：主要按钮在最右
        <StickyFooter>
          <Button onClick={cancel}>取消</Button>
          {cur > 0 && <Button onClick={() => setCur((c) => c - 1)}>上一步</Button>}
          {cur < steps.length - 1 ? (
            <Button type="primary" onClick={next}>
              下一步
            </Button>
          ) : (
            <Button type="primary" loading={saving} onClick={submit}>
              提交
            </Button>
          )}
        </StickyFooter>
      )}
    </div>
  );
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
