/**
 * 表单页模板（DESIGN.md · business/form-page.md）
 * 新建 / 编辑一个对象，字段多（> 8 个）。分组用卡片 + 区块标题；4 组以上加左侧锚点导航。
 *
 * 复制后：改 groups 里的字段和接口 saveCustomer；示例对象「客户」只为让页面真实。
 */
import { useRef, useState } from 'react';
import {
  Alert, Anchor, Button, Card, DatePicker, Form, Grid, Input, InputNumber, Message, Modal, PageHeader, Radio, Select, Space, Upload,
} from '@ds/react-arco';
import { IconDelete, IconPlus } from '@ds/react-arco/icon';
import { nameRules, saveCustomer } from './fields';
import { ownerOptions, sourceOptions, typeOptions } from '../list-page/mock';

export interface FormPageProps {
  /** 编辑模式的初始值；不传为新建 */
  initial?: Record<string, unknown>;
  /** 演示用：返回上一页 */
  onBack?: () => void;
}

const groups = [
  { id: 'basic', title: '基本信息' },
  { id: 'contract', title: '合同信息' },
  { id: 'contacts', title: '联系人' },
  { id: 'attachments', title: '附件与备注' },
];

export function FormPage({ initial, onBack = () => Message.info('返回上一页') }: FormPageProps) {
  const [form] = Form.useForm();
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const editing = Boolean(initial);

  const submit = async () => {
    try {
      // 规则：点「提交」校验全部并滚到第一个错误（套件默认 scrollToFirstError）
      await form.validate();
    } catch {
      return;
    }
    setSaving(true);
    try {
      await saveCustomer(form.getFieldsValue());
      setDirty(false);
      Message.success(editing ? '已保存' : '已创建');
      onBack();
    } catch {
      Message.error('保存失败，请稍后重试');
    } finally {
      setSaving(false);
    }
  };

  /** 规则：有未保存的修改时，离开前先确认 */
  const cancel = () => {
    if (!dirty) return onBack();
    Modal.confirm({ title: '放弃未保存的修改？', content: '离开后，已填写的内容不会保存。', okText: '放弃修改', cancelText: '继续编辑', onOk: onBack });
  };

  const col = { xs: 24, md: 12 };

  return (
    // 规则：页面底 background.secondary，内容区内边距 24；表单放在白色卡片里
    <div id="ds-form-page-scroll" ref={scrollRef} style={{ background: 'var(--ds-color-background-secondary)', flex: 1, minHeight: '100%', display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
      <div style={{ padding: 24, flex: 1 }}>
        {/* 二级页面：页头带返回（返回同「取消」，有修改时先确认） */}
        <PageHeader style={{ padding: 0, marginBottom: 16, background: 'transparent' }} backIcon onBack={cancel} title={editing ? '编辑客户' : '新建客户'} />
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
          {/* 4 组以上加锚点导航（分组表单 · 锚点） */}
          <div style={{ width: 160, flex: 'none', position: 'sticky', top: 24 }}>
            <Anchor affix={false} lineless={false} scrollContainer="#ds-form-page-scroll" onSelect={(hash) => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })}>
              {groups.map((g) => <Anchor.Link key={g.id} href={`#${g.id}`} title={g.title} />)}
            </Anchor>
          </div>

          <Form form={form} layout="vertical" initialValues={initial} onValuesChange={() => setDirty(true)} style={{ flex: 1, minWidth: 0, maxWidth: 960 }}>
            <Space direction="vertical" size={16} style={{ width: '100%' }}>
              <Card id="basic" title="基本信息" bordered={false}>
                <Grid.Row gutter={24}>
                  <Grid.Col {...col}>
                    <Form.Item label="客户名称" field="name" rules={nameRules(initial?.name as string | undefined)} extra="与营业执照上的名称一致">
                      <Input placeholder="请输入客户名称" />
                    </Form.Item>
                  </Grid.Col>
                  <Grid.Col {...col}>
                    <Form.Item label="客户类型" field="type" rules={[{ required: true, message: '请选择客户类型' }]}>
                      <Radio.Group type="button" options={typeOptions} />
                    </Form.Item>
                  </Grid.Col>
                  <Grid.Col {...col}>
                    <Form.Item label="负责人" field="owner" rules={[{ required: true, message: '请选择负责人' }]}>
                      <Select placeholder="请选择负责人" options={ownerOptions} showSearch />
                    </Form.Item>
                  </Grid.Col>
                  <Grid.Col {...col}>
                    <Form.Item label="客户来源" field="source">
                      <Select placeholder="请选择客户来源" options={sourceOptions} allowClear />
                    </Form.Item>
                  </Grid.Col>
                </Grid.Row>
              </Card>

              <Card id="contract" title="合同信息" bordered={false}>
                {/* 区块说明：放在卡片内容顶部的信息提示条 */}
                <Alert type="info" content="合同金额用于业绩统计，签约后不可修改。" style={{ marginBottom: 16 }} />
                <Grid.Row gutter={24}>
                  <Grid.Col {...col}>
                    <Form.Item label="合同金额" field="amount" rules={[{ required: true, message: '请输入合同金额' }, { type: 'number', min: 0 }]}>
                      <InputNumber placeholder="请输入合同金额" prefix="¥" precision={2} style={{ width: '100%' }} />
                    </Form.Item>
                  </Grid.Col>
                  <Grid.Col {...col}>
                    <Form.Item label="签约日期" field="signedAt">
                      <DatePicker style={{ width: '100%' }} />
                    </Form.Item>
                  </Grid.Col>
                  <Grid.Col {...col}>
                    <Form.Item label="合同有效期" field="period">
                      <DatePicker.RangePicker style={{ width: '100%' }} />
                    </Form.Item>
                  </Grid.Col>
                </Grid.Row>
              </Card>

              <Card id="contacts" title="联系人" bordered={false}>
                {/* 动态增减：每组一行，删除图标在行尾；「添加」用虚线按钮放在最后（按钮规格 · 虚线：添加类操作） */}
                <Form.List field="contacts" initialValue={[{}]}>
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map((item, i) => (
                        <Grid.Row key={item.key} gutter={24} align="start">
                          <Grid.Col span={7}>
                            <Form.Item label={i === 0 ? '姓名' : undefined} field={`${item.field}.name`} rules={[{ required: true, message: '请输入姓名' }]}>
                              <Input placeholder="请输入姓名" />
                            </Form.Item>
                          </Grid.Col>
                          <Grid.Col span={7}>
                            <Form.Item label={i === 0 ? '手机号' : undefined} field={`${item.field}.phone`} rules={[{ match: /^1\d{10}$/, message: '手机号格式不正确，请输入 11 位手机号' }]}>
                              <Input placeholder="请输入手机号" />
                            </Form.Item>
                          </Grid.Col>
                          <Grid.Col span={7}>
                            <Form.Item label={i === 0 ? '职务' : undefined} field={`${item.field}.role`}>
                              <Input placeholder="请输入职务" />
                            </Form.Item>
                          </Grid.Col>
                          <Grid.Col span={3} style={{ paddingTop: i === 0 ? 30 : 0 }}>
                            <Button type="text" icon={<IconDelete />} aria-label="删除联系人" disabled={fields.length === 1} onClick={() => remove(i)} />
                          </Grid.Col>
                        </Grid.Row>
                      ))}
                      <Button type="dashed" long icon={<IconPlus />} onClick={() => add()} disabled={fields.length >= 10}>
                        添加联系人
                      </Button>
                    </>
                  )}
                </Form.List>
              </Card>

              <Card id="attachments" title="附件与备注" bordered={false}>
                <Form.Item label="附件" field="files" triggerPropName="fileList">
                  <Upload action="/" tip="支持 pdf、png，单个不超过 10MB" />
                </Form.Item>
                <Form.Item label="备注" field="remark">
                  <Input.TextArea placeholder="请输入备注" maxLength={500} showWordLimit autoSize={{ minRows: 3 }} />
                </Form.Item>
              </Card>
            </Space>
          </Form>
        </div>
      </div>

      {/* 吸底操作栏：阴影向上 1 档；主要按钮在最右；字段多时提交始终可点，点了再校验 */}
      <div style={{ position: 'sticky', bottom: 0, background: 'var(--ds-color-background-primary)', boxShadow: 'var(--ds-shadow-1-up)', padding: '12px 24px', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <Button onClick={cancel}>取消</Button>
        <Button type="primary" loading={saving} onClick={submit}>
          {editing ? '保存' : '创建'}
        </Button>
      </div>
    </div>
  );
}
