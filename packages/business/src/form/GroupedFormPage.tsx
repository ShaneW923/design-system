import { useId, useState, type CSSProperties, type ReactNode } from 'react';
import {
  Message,
  Button,
  Form,
  Input,
  InputNumber,
  Select,
  Space,
  Tabs,
  Upload,
} from '@ds/react-arco';
import { PageContainer } from '../blocks/PageContainer';
import { FormSection } from './blocks/FormSection';
import { AnchorLayout } from './blocks/AnchorLayout';
import { StickyFooter } from './blocks/StickyFooter';
import { FormList } from './blocks/FormList';
import { EditableTable, editableRowsError } from './blocks/EditableTable';
import { saveCustomer } from './fields';
import { useFormActions } from './useFormActions';

export interface GroupedFormPageProps {
  grouping?: 'anchor' | 'sections' | 'tabs';
  onBack?: () => void;
  className?: string;
  style?: CSSProperties;
  extra?: ReactNode;
}

export function GroupedFormPage({
  grouping = 'anchor',
  onBack,
  className,
  style,
  extra,
}: GroupedFormPageProps) {
  const { form, changed, cancel, markSaved } = useFormActions(undefined, onBack);

  const [active, setActive] = useState('basic');
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const prefix = useId().replace(/:/g, '');
  const groups = [
    { id: 'basic', title: '项目信息', fields: ['name', 'owner'] },
    { id: 'budget', title: '预算与成员', fields: ['budget', 'members'] },
    {
      id: 'contacts',
      title: grouping === 'sections' ? '协作与附件' : '协作人员',
      fields: ['contacts'],
    },
    ...(grouping === 'sections' ? [] : [{ id: 'files', title: '附件', fields: ['files'] }]),
  ];

  async function submit() {
    try {
      await form.validate();
    } catch (error) {
      const fields = Object.keys((error as { errors?: object })?.errors ?? error ?? {});
      const invalid = groups.filter((group) =>
        group.fields.some((name) =>
          fields.some(
            (field) =>
              field === name || field.startsWith(`${name}.`) || field.startsWith(`${name}[`),
          ),
        ),
      );
      setErrors(invalid.map((group) => group.id));
      if (invalid.length) {
        setActive(invalid[0].id);
        requestAnimationFrame(() => {
          const first = fields[0];
          if (first) form.scrollToField(first, { block: 'center' });
        });
      }
      return;
    }
    setErrors([]);
    setSubmitting(true);
    try {
      await saveCustomer(form.getFieldsValue());
      markSaved();
      Message.success('已创建');
      onBack?.();
    } catch {
      Message.error('保存失败，请稍后重试');
    } finally {
      setSubmitting(false);
    }
  }

  function body(id: string): ReactNode {
    if (id === 'basic')
      return (
        <>
          <Form.Item
            label="项目名称"
            field="name"
            rules={[{ required: true, message: '请输入项目名称' }]}
          >
            <Input placeholder="请输入项目名称" />
          </Form.Item>
          <Form.Item
            label="负责人"
            field="owner"
            rules={[{ required: true, message: '请选择负责人' }]}
          >
            <Select placeholder="请选择负责人" options={['林一', '陈二', '周三']} />
          </Form.Item>
        </>
      );
    if (id === 'budget')
      return (
        <>
          <Form.Item label="预算" field="budget">
            <InputNumber placeholder="请输入预算" min={0} suffix="元" style={{ width: '100%' }} />
          </Form.Item>
          <div style={{ gridColumn: '1 / -1' }}>
            <Form.Item
              label="成员"
              field="members"
              validateTrigger="onCheck"
              rules={[
                {
                  validator: (value, callback) => callback(editableRowsError(value)),
                },
              ]}
            >
              <EditableTable />
            </Form.Item>
          </div>
        </>
      );
    if (id === 'contacts')
      return (
        <div style={{ gridColumn: '1 / -1' }}>
          <FormList field="contacts" name="协作人员" max={3}>
            {(field, index, rowActions) => (
              <div className="ds-form-list-row">
                <Form.Item
                  label="姓名"
                  field={`${field}.name`}
                  rules={[{ required: true, message: '请输入姓名' }]}
                >
                  <Input placeholder="请输入姓名" />
                </Form.Item>
                <Form.Item label="角色" field={`${field}.role`}>
                  <Select placeholder="请选择角色" options={['设计', '开发', '测试']} />
                </Form.Item>
                <div style={{ paddingTop: 30 }}>{rowActions}</div>
              </div>
            )}
          </FormList>
        </div>
      );
    return (
      <Form.Item label="附件" field="files" triggerPropName="fileList">
        <Upload
          autoUpload={false}
          tip={
            <span style={{ color: 'var(--ds-color-text-medium)' }}>仅作本地示例，文件不会上传</span>
          }
        />
      </Form.Item>
    );
  }

  const sections = groups.map((group, index) => (
    <div
      key={group.id}
      style={grouping === 'tabs' ? { display: active === group.id ? 'block' : 'none' } : {}}
    >
      <FormSection
        id={`${prefix}-${group.id}`}
        // 标签页模式下标签已是组名，内容里不再重复标题
        title={grouping === 'tabs' ? undefined : group.title}
        columns={2}
        card={grouping === 'anchor'}
        notice={index === 0 ? '请先确认项目范围，再填写预算和协作信息。' : undefined}
      >
        {body(group.id)}
        {grouping === 'sections' && group.id === 'contacts' && (
          <Form.Item label="附件" field="files" triggerPropName="fileList">
            <Upload
              autoUpload={false}
              tip={
                <span style={{ color: 'var(--ds-color-text-medium)' }}>
                  仅作本地示例，文件不会上传
                </span>
              }
            />
          </Form.Item>
        )}
      </FormSection>
    </div>
  ));

  const content = (
    <Form
      form={form}
      layout="vertical"
      onValuesChange={changed}
      style={{ flex: 1, minWidth: 0, maxWidth: 960 }}
    >
      {grouping === 'anchor' ? (
        <Space direction="vertical" size={16} style={{ width: '100%' }}>
          {sections}
        </Space>
      ) : (
        <FormSection>
          {grouping === 'tabs' && (
            <Tabs
              type="line"
              activeTab={active}
              onChange={setActive}
              style={{ marginBottom: 'var(--ds-space-16)' }}
            >
              {groups.map((group) => (
                <Tabs.TabPane
                  key={group.id}
                  title={
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      {group.title}
                      {errors.includes(group.id) && (
                        <span aria-label={`${group.title}有错误`} className="ds-form-error-dot" />
                      )}
                    </span>
                  }
                />
              ))}
            </Tabs>
          )}
          <div className={grouping === 'sections' ? 'ds-form-sections' : undefined}>
            {sections}
          </div>
        </FormSection>
      )}
      {extra}
    </Form>
  );

  return (
    <div className={`ds-form-page ${className ?? ''}`} style={style}>
      <PageContainer title="新建项目" onBack={cancel}>
        {grouping === 'anchor' ? (
          <AnchorLayout
            items={groups.map((group) => ({ id: `${prefix}-${group.id}`, title: group.title }))}
          >
            {content}
          </AnchorLayout>
        ) : (
          content
        )}
      </PageContainer>
      <StickyFooter>
        <Button onClick={cancel}>取消</Button>
        <Button type="primary" loading={submitting} onClick={submit}>
          创建
        </Button>
      </StickyFooter>
    </div>
  );
}
