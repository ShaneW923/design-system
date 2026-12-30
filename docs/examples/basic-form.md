# 基础表单案例代码

完整代码共 4 个文件，入口是 `form/BasicFormPage.tsx`。用法、交互和边界数据见[基础表单](../usage/pattern/basic-form.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { BasicFormPage } from './examples/form/BasicFormPage';
```

## form/BasicFormPage.tsx

```tsx
import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { Button, Form, Input, Message, Select, Space, Upload } from '@ds/react-arco';
import { FieldLabel, FormSection, PageContainer, StickyFooter, useFormActions } from '@ds/business';
import { saveCustomer } from './fields';
import './form.css';

export interface BasicFormPageProps {
  editing?: boolean;
  showErrors?: boolean;
  className?: string;
  style?: CSSProperties;
  extra?: ReactNode;
}
const initial = { name: '项目示例', code: 'PRJ-001', category: '内部项目', description: '' };

export function BasicFormPage({
  editing = false,
  showErrors = false,
  className,
  style,
  extra,
}: BasicFormPageProps) {
  const { form, dirty, saving, changed, cancel, submit } = useFormActions({
    initial: editing ? initial : undefined,
    save: saveCustomer,
    onBack: () => Message.info('返回列表'),
  });
  useEffect(() => {
    if (showErrors) form.validate().catch(() => undefined);
  }, [form, showErrors]);

  function generateCode() {
    form.setFieldsValue({ code: 'PRJ-20261208' });
    changed();
  }

  return (
    <div className={`ds-form-page ${className ?? ''}`} style={style}>
      <PageContainer title={editing ? '编辑项目' : '新建项目'} onBack={cancel}>
        <Form
          form={form}
          layout="vertical"
          initialValues={editing ? initial : undefined}
          onValuesChange={changed}
          style={{ maxWidth: 560 }}
        >
          <FormSection title="项目信息">
            <Form.Item
              label={<FieldLabel help="名称用于识别项目，最多 50 个字。">项目名称</FieldLabel>}
              field="name"
              rules={[{ required: true, message: '请输入项目名称' }, { maxLength: 50 }]}
              extra={
                <span style={{ color: 'var(--ds-color-text-medium)' }}>
                  使用团队易识别的名称。
                  <Button
                    type="text"
                    size="mini"
                    onClick={() => Message.info('示例：设计系统升级')}
                  >
                    示例
                  </Button>
                </span>
              }
            >
              <Input placeholder="请输入项目名称" />
            </Form.Item>
            <Form.Item label="项目编号" field="code">
              <Input
                placeholder="请输入项目编号"
                addAfter={
                  <Button type="text" onClick={generateCode}>
                    生成编号
                  </Button>
                }
              />
            </Form.Item>
            <Form.Item
              label="项目类型"
              field="category"
              rules={[{ required: true, message: '请选择项目类型' }]}
            >
              <Select placeholder="请选择项目类型" options={['内部项目', '协作项目']} />
            </Form.Item>
            <Form.Item label="说明" field="description">
              <Input.TextArea
                placeholder="请输入说明"
                maxLength={200}
                showWordLimit
                autoSize={{ minRows: 3 }}
              />
            </Form.Item>
            <Form.Item label="联系电话" field="phone">
              <Input
                placeholder="请输入联系电话"
                addBefore={
                  <Select
                    defaultValue="+86"
                    options={['+86', '+852']}
                    aria-label="区号"
                    style={{ width: 90 }}
                  />
                }
              />
            </Form.Item>
            <Form.Item label="计划周期" field="duration">
              <Input placeholder="请输入计划周期" addAfter="天" />
            </Form.Item>
            <Form.Item label="附件" field="files" triggerPropName="fileList">
              <Upload
                autoUpload={false}
                tip={
                  <span style={{ color: 'var(--ds-color-text-medium)' }}>
                    仅本地预览，不上传文件
                  </span>
                }
              />
            </Form.Item>
          </FormSection>
          {extra}
        </Form>
      </PageContainer>
      <StickyFooter>
        <Button onClick={cancel}>取消</Button>
        <Button type="primary" disabled={editing && !dirty} loading={saving} onClick={submit}>
          {editing ? '保存' : '创建'}
        </Button>
      </StickyFooter>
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

## form/form.css

```css
.ds-form-page {
  flex: 1;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  overflow: auto;
}
.ds-form-list-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ds-space-12);
  align-items: flex-start;
}
.ds-form-list-row > .ds-form-list-field {
  flex: 1;
  min-width: 150px;
}
.ds-form-sections > div + div {
  border-top: 1px solid var(--ds-color-border-medium);
  padding-top: var(--ds-space-16);
}
.ds-form-error-dot {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: var(--ds-radius-full);
  background: var(--ds-color-text-error);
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
