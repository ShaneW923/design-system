import { scrollFormError } from './scrollFormError';
/**
 * 表单页模板（DESIGN.md · business/form-page.md）
 * 字段多时用卡片分组，4 组以上加左侧锚点。
 *
 * 复制后：改 groups 里的字段和接口 saveCustomer；示例对象「客户」只为让页面真实。
 */
import { useRef, useState } from 'react';
import {
  Alert,
  Anchor,
  Button,
  Card,
  DatePicker,
  Form,
  Grid,
  Input,
  InputNumber,
  Message,
  Modal,
  PageHeader,
  Radio,
  Select,
  Space,
  Upload,
} from '@ds/react-arco';
import { IconDelete, IconPlus } from '@ds/react-arco/icon';
import { FormList } from './blocks/FormList';
import { FormSection } from './blocks/FormSection';
import { AnchorLayout } from './blocks/AnchorLayout';
import { StickyFooter } from './blocks/StickyFooter';
import './form.css';
import { nameRules, saveCustomer } from './fields';
import { ownerOptions, sourceOptions, typeOptions } from '../list-page/mock';

export interface FormPageProps {
  /** 编辑模式的初始值；不传为新建 */
  initial?: Record<string, unknown>;
  /** 演示用：返回上一页 */
  onBack?: () => void;
  onDirtyChange?: (dirty: boolean) => void;
  embedded?: boolean;
}

const groups = [
  { id: 'basic', title: '基本信息' },
  { id: 'contract', title: '合同信息' },
  { id: 'contacts', title: '联系人' },
  { id: 'attachments', title: '附件与备注' },
];

export function FormPage({
  initial,
  onBack = () => Message.info('返回上一页'),
  onDirtyChange,
  embedded,
}: FormPageProps) {
  const [form] = Form.useForm();
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const editing = Boolean(initial);

  const submit = async () => {
    try {
      // 规则：点「提交」校验全部并滚到第一个错误（套件默认 scrollToFirstError）
      await form.validate();
    } catch (error) {
      scrollFormError(form, error);
      return;
    }
    setSaving(true);
    try {
      await saveCustomer(form.getFieldsValue());
      setDirty(false);
      onDirtyChange?.(false);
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
    Modal.confirm({
      title: '放弃未保存的修改？',
      content: '离开后，已填写的内容不会保存。',
      okText: '放弃修改',
      cancelText: '继续编辑',
      onOk: () => {
        onDirtyChange?.(false);
        onBack();
      },
    });
  };

  const col = { xs: 24, md: 12 };

  return (
    // 规则：页面底 background.secondary，内容区内边距 24；表单放在白色卡片里
    <div
      id="ds-form-page-scroll"
      ref={scrollRef}
      style={{
        background: 'var(--ds-color-background-secondary)',
        flex: embedded ? 'none' : 1,
        height: embedded ? '100%' : undefined,
        minHeight: embedded ? 0 : '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'auto',
      }}
    >
      <div style={{ padding: 24, flex: 1 }}>
        {/* 二级页面：页头带返回（返回同「取消」，有修改时先确认） */}
        <PageHeader
          style={{ padding: 0, marginBottom: 16, background: 'transparent' }}
          backIcon
          onBack={cancel}
          title={editing ? '编辑客户' : '新建客户'}
        />
        <AnchorLayout items={groups} scrollContainer="#ds-form-page-scroll">
          <Form
            form={form}
            layout="vertical"
            initialValues={initial}
            onValuesChange={() => {
              setDirty(true);
              onDirtyChange?.(true);
            }}
            style={{ flex: 1, minWidth: 0, maxWidth: 960 }}
          >
            <Space direction="vertical" size={16} style={{ width: '100%' }}>
              <FormSection id="basic" title="基本信息">
                <Grid.Row gutter={24}>
                  <Grid.Col {...col}>
                    <Form.Item
                      label="客户名称"
                      field="name"
                      rules={nameRules(initial?.name as string | undefined)}
                      extra="与营业执照上的名称一致"
                    >
                      <Input placeholder="请输入客户名称" />
                    </Form.Item>
                  </Grid.Col>
                  <Grid.Col {...col}>
                    <Form.Item
                      label="客户类型"
                      field="type"
                      rules={[{ required: true, message: '请选择客户类型' }]}
                    >
                      <Radio.Group type="button" options={typeOptions} />
                    </Form.Item>
                  </Grid.Col>
                  <Grid.Col {...col}>
                    <Form.Item
                      label="负责人"
                      field="owner"
                      rules={[{ required: true, message: '请选择负责人' }]}
                    >
                      <Select
                        placeholder="请选择负责人"
                        options={ownerOptions}
                        showSearch
                      />
                    </Form.Item>
                  </Grid.Col>
                  <Grid.Col {...col}>
                    <Form.Item label="客户来源" field="source">
                      <Select
                        placeholder="请选择客户来源"
                        options={sourceOptions}
                        allowClear
                      />
                    </Form.Item>
                  </Grid.Col>
                </Grid.Row>
              </FormSection>

              <FormSection id="contract" title="合同信息">
                {/* 区块说明：放在卡片内容顶部的信息提示条 */}
                <Alert
                  type="info"
                  content="合同金额用于业绩统计，签约后不可修改。"
                  style={{ marginBottom: 16 }}
                />
                <Grid.Row gutter={24}>
                  <Grid.Col {...col}>
                    <Form.Item
                      label="合同金额"
                      field="amount"
                      rules={[
                        { required: true, message: '请输入合同金额' },
                        { type: 'number', min: 0 },
                      ]}
                    >
                      <InputNumber
                        placeholder="请输入合同金额"
                        prefix="¥"
                        precision={2}
                        style={{ width: '100%' }}
                      />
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
              </FormSection>

              <FormSection id="contacts" title="联系人">
                {/* 每组一行，行尾删除，末尾虚线添加。 */}
                <FormList
                  field="contacts"
                  name="联系人"
                  copyable={false}
                  legacyActions
                >
                  {(field, i, actions) => (
                    <Grid.Row gutter={24} align="start">
                      <Grid.Col span={7}>
                        <Form.Item
                          label={i === 0 ? '姓名' : undefined}
                          field={`${field}.name`}
                          rules={[{ required: true, message: '请输入姓名' }]}
                        >
                          <Input placeholder="请输入姓名" />
                        </Form.Item>
                      </Grid.Col>
                      <Grid.Col span={7}>
                        <Form.Item
                          label={i === 0 ? '手机号' : undefined}
                          field={`${field}.phone`}
                          rules={[
                            {
                              match: /^1\d{10}$/,
                              message: '手机号格式不正确，请输入 11 位手机号',
                            },
                          ]}
                        >
                          <Input placeholder="请输入手机号" />
                        </Form.Item>
                      </Grid.Col>
                      <Grid.Col span={7}>
                        <Form.Item
                          label={i === 0 ? '职务' : undefined}
                          field={`${field}.role`}
                        >
                          <Input placeholder="请输入职务" />
                        </Form.Item>
                      </Grid.Col>
                      <Grid.Col
                        span={3}
                        style={{ paddingTop: i === 0 ? 30 : 0 }}
                      >
                        {actions}
                      </Grid.Col>
                    </Grid.Row>
                  )}
                </FormList>
              </FormSection>

              <FormSection id="attachments" title="附件与备注">
                <Form.Item
                  label="附件"
                  field="files"
                  triggerPropName="fileList"
                >
                  <Upload action="/" tip="支持 pdf、png，单个不超过 10MB" />
                </Form.Item>
                <Form.Item label="备注" field="remark">
                  <Input.TextArea
                    placeholder="请输入备注"
                    maxLength={500}
                    showWordLimit
                    autoSize={{ minRows: 3 }}
                  />
                </Form.Item>
              </FormSection>
            </Space>
          </Form>
        </AnchorLayout>
      </div>

      {/* 吸底操作栏：主要按钮在最右，提交后校验。 */}
      <StickyFooter>
        <Button onClick={cancel}>取消</Button>
        <Button
          type="primary"
          loading={saving}
          disabled={editing && !dirty}
          onClick={submit}
        >
          {editing ? '保存' : '创建'}
        </Button>
      </StickyFooter>
    </div>
  );
}
