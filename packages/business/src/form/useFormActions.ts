import { scrollFormError } from './scrollFormError';
import { useRef, useState } from 'react';
import { Form, Message, Modal } from '@ds/react-arco';
import { saveCustomer } from './fields';

export function useFormActions(
  initial?: Record<string, unknown>,
  onBack: () => void = () => {
    Message.info('返回列表');
  },
  options?: {
    save: (values: Record<string, unknown>) => Promise<void>;
    stay?: boolean;
    successMessage?: string;
    failureMessage?: string;
  },
) {
  const [form] = Form.useForm();
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const lock = useRef(false);

  function changed() {
    const canonical = (value: unknown): unknown =>
      Array.isArray(value)
        ? value.map(canonical)
        : value && typeof value === 'object'
          ? Object.fromEntries(
              Object.entries(value)
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([key, item]) => [key, canonical(item)]),
            )
          : value;
    if (options) {
      setDirty(
        JSON.stringify(canonical(form.getFieldsValue())) !==
          JSON.stringify(canonical(initial ?? {})),
      );
      return;
    }
    setDirty(
      JSON.stringify(form.getFieldsValue()) !== JSON.stringify(initial ?? {}),
    );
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
      await (options?.save ?? saveCustomer)(form.getFieldsValue());
      setDirty(false);
      Message.success(
        options?.successMessage ?? (initial ? '已保存' : '已创建'),
      );
      if (!options?.stay) onBack();
    } catch {
      Message.error(options?.failureMessage ?? '保存失败，请稍后重试');
    } finally {
      lock.current = false;
      setSaving(false);
    }
  }

  return {
    form,
    dirty,
    saving,
    changed,
    cancel,
    submit,
    markSaved: () => setDirty(false),
  };
}
