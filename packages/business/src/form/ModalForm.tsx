/**
 * 弹窗表单模板（DESIGN.md · business/modal-form.md）
 * 字段少（≤ 8 个）的新建 / 编辑。字段多或需要对照列表时用抽屉（DrawerForm），再多用表单页。
 */
import { useEffect, useState } from 'react';
import { Drawer, Form, Message, Modal } from '@ds/react-arco';
import { BasicFields, saveCustomer } from './fields';
import type { Customer } from '../list-page/mock';

export interface ModalFormProps {
  visible: boolean;
  /** 传入即为编辑 */
  initial?: Partial<Customer>;
  onClose: () => void;
  onSaved?: () => void;
  /** 抽屉形式（字段较多、或需要一边看列表一边填） */
  drawer?: boolean;
}

export function ModalForm({ visible, initial, onClose, onSaved, drawer }: ModalFormProps) {
  const [form] = Form.useForm();
  const editing = Boolean(initial?.id);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (!visible) return;
    form.resetFields();
    if (initial) form.setFieldsValue(initial);
    setDirty(false);
  }, [visible, initial, form]);

  /** 规则：提交中按钮加载、不可重复点击；成功后关闭并刷新列表 + 全局消息；失败保留已填内容 */
  const submit = async () => {
    await form.validate();
    try {
      await saveCustomer(form.getFieldsValue());
      Message.success(editing ? '已保存' : '已创建');
      onSaved?.();
      onClose();
    } catch {
      Message.error(editing ? '保存失败，请稍后重试' : '创建失败，请稍后重试');
      throw new Error('save failed'); // 保持弹窗打开
    }
  };

  /** 有未保存的修改时，关闭前先确认 */
  const close = () => {
    if (!dirty) return onClose();
    Modal.confirm({
      title: '放弃未保存的修改？',
      content: '关闭后，已填写的内容不会保存。',
      okText: '放弃修改',
      cancelText: '继续编辑',
      onOk: onClose,
    });
  };

  const title = editing ? '编辑客户' : '新建客户';
  const body = (
    // 规则：弹窗 / 抽屉里标签在上、单列
    <Form form={form} layout="vertical" onValuesChange={() => setDirty(true)}>
      <BasicFields selfName={initial?.name} />
    </Form>
  );
  // 规则：编辑已有数据、还没有改动时「保存」禁用（behaviors · 提交）
  const okButtonProps = { disabled: editing && !dirty };

  return drawer ? (
    <Drawer width={480} title={title} visible={visible} okText="保存" okButtonProps={okButtonProps} onOk={submit} onCancel={close} unmountOnExit>
      {body}
    </Drawer>
  ) : (
    <Modal title={title} visible={visible} okText="保存" okButtonProps={okButtonProps} onOk={submit} onCancel={close} unmountOnExit>
      {body}
    </Modal>
  );
}
