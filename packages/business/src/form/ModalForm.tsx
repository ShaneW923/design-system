import { scrollFormError } from './scrollFormError';
/**
 * 弹窗表单模板（DESIGN.md · business/modal-form.md）
 * 少量字段用弹窗；需对照列表用抽屉；更多字段用页面。
 */
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { Drawer, Form, Message, Modal } from '@ds/react-arco';
import { EditableTable, editableRowsError } from './blocks/EditableTable';
import { Input, Select } from '@ds/react-arco';
import { FormSection } from './blocks/FormSection';
import { BasicFields, saveCustomer } from './fields';
import { ContractFields, type ContractValues } from '../list/ContractFields';
import { ArticleFields } from '../list/ArticleFields';
import {
  SettingsModalFields,
  settingsModalTitles,
  type SettingsModalKind,
} from '../settings/SettingsModalFields';
import type { Customer } from '../list-page/mock';

export interface ModalFormProps {
  visible: boolean;
  /** 传入即为编辑 */
  initial?: Partial<Customer> & Partial<ContractValues>;
  onClose: () => void;
  onSaved?: (values?: Record<string, unknown>) => void;
  settings?: SettingsModalKind;
  settingsRoles?: string[];
  settingsInitial?: Record<string, unknown>;
  task?: boolean;
  project?: boolean;
  contract?: boolean;
  article?: boolean;
  /** 抽屉形式（字段较多、或需要一边看列表一边填） */
  drawer?: boolean;
  wide?: boolean;
  style?: CSSProperties;
  confirmIcon?: ReactNode;
}

export function ModalForm({
  visible,
  initial,
  onClose,
  onSaved,
  drawer,
  wide,
  task,
  settings,
  settingsRoles,
  settingsInitial,
  project,
  contract,
  article,
  style,
  confirmIcon,
}: ModalFormProps) {
  const lastSettings = useRef(settings);
  if (settings) lastSettings.current = settings;
  const displaySettings = visible ? settings : lastSettings.current;
  const [form] = Form.useForm();
  const editing = Boolean(initial?.id);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (!visible) return;
    form.resetFields();
    if (initial) form.setFieldsValue(initial);
    if (settingsInitial) form.setFieldsValue(settingsInitial);
    setDirty(false);
  }, [visible, initial, settingsInitial, form]);

  /** 提交时加载；成功后关闭并刷新，失败保留内容。 */
  const submit = async () => {
    try {
      await form.validate();
    } catch (error) {
      scrollFormError(form, error);
      return;
    }
    try {
      if (settings) {
        await new Promise((resolve) => setTimeout(resolve, 400));
        const values = form.getFieldsValue();
        // 账号表单只回传脱敏结果；密码不离开临时表单，关闭立即清空。
        const result =
          settings === 'password'
            ? {}
            : settings === 'phone'
              ? {
                  phone:
                    String(values.phone).slice(0, 3) +
                    '****' +
                    String(values.phone).slice(-4),
                }
              : values;
        onSaved?.(result);
        form.resetFields();
        setDirty(false);
        onClose();
        Message.success(
          settings === 'password' || settings === 'phone'
            ? '演示：已修改'
            : '已保存',
        );
        return;
      }
      await saveCustomer(form.getFieldsValue());
      Message.success(article ? '已发布' : editing ? '已保存' : '已创建');
      onSaved?.(form.getFieldsValue());
      onClose();
    } catch {
      Message.error(
        article
          ? '发布失败，请稍后重试'
          : editing
            ? '保存失败，请稍后重试'
            : '创建失败，请稍后重试',
      );
      throw new Error('save failed'); // 保持弹窗打开
    }
  };

  /** 有未保存的修改时，关闭前先确认 */
  const close = () => {
    const finish = () => {
      if (settings) form.resetFields();
      onClose();
    };
    if (!dirty) return finish();
    Modal.confirm({
      title: '放弃未保存的修改？',
      icon: confirmIcon,
      style,
      content: '关闭后，已填写的内容不会保存。',
      okText: '放弃修改',
      cancelText: '继续编辑',
      onOk: finish,
    });
  };

  const title = displaySettings
    ? settingsModalTitles[displaySettings]
    : contract
      ? editing
        ? '编辑合同'
        : '新建合同'
      : article
        ? '发布公告'
        : project
          ? editing
            ? '编辑项目'
            : '新建项目'
          : task
            ? '新建任务'
            : wide
              ? '新建项目'
              : editing
                ? '编辑客户'
                : '新建客户';
  const submitText =
    displaySettings === 'invite'
      ? '邀请成员'
      : displaySettings === 'transfer'
        ? '下一步'
        : displaySettings === 'role'
          ? '新建角色'
          : displaySettings === 'phone' || displaySettings === 'password'
            ? '修改'
            : article
              ? '发布'
              : '保存';
  const body = (
    // 规则：弹窗 / 抽屉里标签在上、单列
    <Form form={form} layout="vertical" onValuesChange={() => setDirty(true)}>
      {displaySettings ? (
        <SettingsModalFields
          kind={displaySettings}
          form={form}
          roles={settingsRoles}
        />
      ) : contract ? (
        <FormSection card={false}>
          <ContractFields />
        </FormSection>
      ) : article ? (
        <FormSection card={false}>
          <ArticleFields />
        </FormSection>
      ) : project ? (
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
            <Select
              options={[
                ...new Set([
                  initial?.owner ?? '林一',
                  '林一',
                  '陈二',
                  '周三',
                  '王四',
                ]),
              ]}
            />
          </Form.Item>
        </FormSection>
      ) : task ? (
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
            <Select
              placeholder="请选择负责人"
              options={['林一', '陈二', '周三', '王四']}
            />
          </Form.Item>
          <Form.Item field="description" label="说明">
            <Input.TextArea placeholder="请输入说明" maxLength={200} />
          </Form.Item>
        </FormSection>
      ) : wide ? (
        <>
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
                    callback(editableRowsError(value)),
                },
              ]}
            >
              <EditableTable />
            </Form.Item>
          </FormSection>
        </>
      ) : (
        <FormSection card={false}>
          <BasicFields selfName={initial?.name} />
        </FormSection>
      )}
    </Form>
  );
  // 规则：编辑已有数据、还没有改动时「保存」禁用（behaviors · 提交）
  const okButtonProps = { disabled: editing && !dirty };

  return drawer ? (
    <Drawer
      width={wide ? 'min(720px, 100vw)' : 'min(480px, 100vw)'}
      title={title}
      visible={visible}
      okText={submitText}
      okButtonProps={okButtonProps}
      onOk={submit}
      onCancel={close}
      unmountOnExit
    >
      {body}
    </Drawer>
  ) : (
    <Modal
      style={{
        ...(contract || article || settings
          ? { maxWidth: 'calc(100vw - 32px)' }
          : {}),
        ...style,
      }}
      title={title}
      visible={visible}
      okText={submitText}
      okButtonProps={okButtonProps}
      onOk={submit}
      onCancel={close}
      unmountOnExit
    >
      {body}
    </Modal>
  );
}
