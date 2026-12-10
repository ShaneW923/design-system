import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { Button, Form } from '@ds/react-arco';
import { useFormActions } from '../../form/useFormActions';
import { SettingSection } from './SettingSection';
export function EditableSettingSection({
  title,
  className,
  style,
  description,
  values,
  editing,
  onEdit,
  onClose,
  onSave,
  onDirtyChange,
  read,
  children,
}: {
  title: string;
  className?: string;
  style?: CSSProperties;
  description?: string;
  values: Record<string, unknown>;
  editing: boolean;
  onEdit: () => void;
  onClose: () => void;
  onSave: (values: Record<string, unknown>) => void;
  onDirtyChange: (dirty: boolean) => void;
  read: ReactNode;
  children: (markChanged: () => void) => ReactNode;
}) {
  const actions = useFormActions(values, onClose, {
    save: async (data) => {
      await new Promise((r) => setTimeout(r, 350));
      onSave(data);
    },
    successMessage: '已保存',
  });
  useEffect(() => {
    if (editing) {
      actions.form.resetFields();
      actions.form.setFieldsValue(values);
      actions.markSaved();
    }
  }, [editing]);
  useEffect(() => {
    if (editing) onDirtyChange(actions.dirty);
  }, [editing, actions.dirty]);
  return (
    <SettingSection
      title={title}
      className={className}
      style={style}
      description={description}
      extra={!editing && <Button onClick={onEdit}>编辑</Button>}
    >
      {editing ? (
        <Form
          form={actions.form}
          layout="vertical"
          onValuesChange={actions.changed}
        >
          {children(actions.changed)}
          <div className="ds-settings-actions">
            <Button onClick={actions.cancel}>取消</Button>
            <Button
              type="primary"
              loading={actions.saving}
              disabled={!actions.dirty}
              onClick={actions.submit}
            >
              保存
            </Button>
          </div>
        </Form>
      ) : (
        read
      )}
    </SettingSection>
  );
}
