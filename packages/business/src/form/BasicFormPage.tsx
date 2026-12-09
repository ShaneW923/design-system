import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { Button, Form, Input, Message, Select, Space, Upload } from '@ds/react-arco';
import { PageContainer } from '../blocks/PageContainer';
import { FormSection } from './blocks/FormSection';
import { StickyFooter } from './blocks/StickyFooter';
import { FieldLabel } from './blocks/FieldLabel';
import { useFormActions } from './useFormActions';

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
  const { form, dirty, saving, changed, cancel, submit } = useFormActions(
    editing ? initial : undefined,
  );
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
