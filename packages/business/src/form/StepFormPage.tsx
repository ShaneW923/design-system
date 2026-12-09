import { scrollFormError } from './scrollFormError';
/**
 * 分步表单模板（DESIGN.md · business/form-page.md · 分步）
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
import { StickyFooter } from './blocks/StickyFooter';
import { FormSection } from './blocks/FormSection';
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

  /** 规则：「下一步」始终可点，点了只校验当前步（behaviors · 提交） */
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
      <div style={{ padding: 24, flex: 1 }}>
        <PageHeader
          style={{ padding: 0, marginBottom: 16, background: 'transparent' }}
          backIcon
          onBack={cancel}
          title="新建客户"
        />
        <FormSection>
          <Steps current={done ? 4 : cur + 1} style={{ maxWidth: 720, margin: '8px auto 32px' }}>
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
