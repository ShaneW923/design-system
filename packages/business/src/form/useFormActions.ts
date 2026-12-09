import { scrollFormError } from './scrollFormError';
import { useRef, useState } from 'react';
import { Form, Message, Modal } from '@ds/react-arco';
import { saveCustomer } from './fields';

export function useFormActions(
  initial?: Record<string, unknown>,
  onBack: () => void = () => {
    Message.info('返回列表');
  },
) {
  const [form] = Form.useForm();
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const lock = useRef(false);

  function changed() {
    setDirty(JSON.stringify(form.getFieldsValue()) !== JSON.stringify(initial ?? {}));
  }

  function cancel() {
    if (!dirty) return onBack();
    Modal.confirm({
      title: '放弃未保存的修改？',
      content: '离开后，已填写的内容不会保存。',
      okText: '放弃修改',
      cancelText: '继续编辑',
      onOk: onBack,
    });
  }

  async function submit() {
    if (lock.current) return;
    lock.current = true;
    try {
      await form.validate();
    } catch (error) {
      scrollFormError(form, error);
      lock.current = false;
      return;
    }
    lock.current = true;
    setSaving(true);
    try {
      await saveCustomer(form.getFieldsValue());
      setDirty(false);
      Message.success(initial ? '已保存' : '已创建');
      onBack();
    } catch {
      Message.error('保存失败，请稍后重试');
    } finally {
      lock.current = false;
      setSaving(false);
    }
  }

  return { form, dirty, saving, changed, cancel, submit, markSaved: () => setDirty(false) };
}
