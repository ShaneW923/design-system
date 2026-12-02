/**
 * 分步表单模板（DESIGN.md · business/form-page.md · 分步）
 * 一次要填的内容多、且有先后顺序（先填信息再传材料再确认）。每步「下一步」时只校验当前步。
 */
import { useState } from 'react';
import { Button, Card, Descriptions, Form, Input, Message, PageHeader, Radio, Result, Select, Steps, Upload } from '@ds/react-arco';
import { nameRules, saveCustomer } from './fields';
import { ownerOptions, typeOptions } from '../list-page/mock';

const steps = [
  { title: '填写基本信息', fields: ['name', 'type', 'owner'] },
  { title: '上传资质材料', fields: ['license'] },
  { title: '确认并提交', fields: [] as string[] },
];

export function StepFormPage({ onBack = () => Message.info('返回列表') }: { onBack?: () => void }) {
  const [form] = Form.useForm();
  const [cur, setCur] = useState(0);
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);

  /** 规则：「下一步」始终可点，点了只校验当前步（behaviors · 提交） */
  const next = async () => {
    try {
      await form.validate(steps[cur].fields);
      setCur((c) => c + 1);
    } catch {
      /* 错误已显示在字段下方 */
    }
  };

  const submit = async () => {
    setSaving(true);
    try {
      await saveCustomer(form.getFieldsValue());
      setDone(true);
    } catch {
      Message.error('提交失败，请稍后重试');
    } finally {
      setSaving(false);
    }
  };

  const values = form.getFieldsValue();

  return (
    <div style={{ background: 'var(--ds-color-background-secondary)', flex: 1, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: 24, flex: 1 }}>
        <PageHeader style={{ padding: 0, marginBottom: 16, background: 'transparent' }} backIcon onBack={onBack} title="新建客户" />
        <Card bordered={false}>
          <Steps current={done ? 4 : cur + 1} style={{ maxWidth: 720, margin: '8px auto 32px' }}>
            {steps.map((s) => <Steps.Step key={s.title} title={s.title} />)}
          </Steps>

          {done ? (
            <Result
              status="success"
              title="已提交"
              subTitle="资料审核通过后会通知负责人。"
              extra={[
                <Button key="back" onClick={onBack}>返回列表</Button>,
                <Button key="again" type="primary" onClick={() => { form.resetFields(); setCur(0); setDone(false); }}>继续新建</Button>,
              ]}
            />
          ) : (
            <Form form={form} layout="vertical" style={{ maxWidth: 560, margin: '0 auto' }}>
              <div style={{ display: cur === 0 ? 'block' : 'none' }}>
                <Form.Item label="客户名称" field="name" rules={nameRules()}>
                  <Input placeholder="请输入客户名称" />
                </Form.Item>
                <Form.Item label="客户类型" field="type" rules={[{ required: true, message: '请选择客户类型' }]}>
                  <Radio.Group options={typeOptions} />
                </Form.Item>
                <Form.Item label="负责人" field="owner" rules={[{ required: true, message: '请选择负责人' }]}>
                  <Select placeholder="请选择负责人" options={ownerOptions} />
                </Form.Item>
              </div>
              <div style={{ display: cur === 1 ? 'block' : 'none' }}>
                <Form.Item label="营业执照" field="license" triggerPropName="fileList" rules={[{ required: true, message: '请上传营业执照' }]}>
                  <Upload drag action="/" limit={1} tip="支持 pdf、png、jpg，不超过 10MB" />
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
        </Card>
      </div>

      {!done && (
        // 吸底操作栏：主要按钮在最右
        <div style={{ position: 'sticky', bottom: 0, background: 'var(--ds-color-background-primary)', boxShadow: 'var(--ds-shadow-1-up)', padding: '12px 24px', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <Button onClick={onBack}>取消</Button>
          {cur > 0 && <Button onClick={() => setCur((c) => c - 1)}>上一步</Button>}
          {cur < steps.length - 1 ? (
            <Button type="primary" onClick={next}>下一步</Button>
          ) : (
            <Button type="primary" loading={saving} onClick={submit}>提交</Button>
          )}
        </div>
      )}
    </div>
  );
}
