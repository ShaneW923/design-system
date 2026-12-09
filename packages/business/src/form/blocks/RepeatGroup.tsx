import type { CSSProperties, ReactNode } from 'react';
import { Button, Form, Modal } from '@ds/react-arco';
import { IconPlus } from '@ds/react-arco/icon';

export interface RepeatGroupProps {
  field: string;
  name: string;
  min?: number;
  max?: number;
  children: (field: string, index: number) => ReactNode;
  className?: string;
  style?: CSSProperties;
}

function hasContent(value: unknown): boolean {
  if (Array.isArray(value)) return value.some(hasContent);
  if (value && typeof value === 'object') return Object.values(value).some(hasContent);
  return value !== undefined && value !== null && value !== '';
}

export function RepeatGroup({
  field,
  name,
  min = 1,
  max = 3,
  children,
  className,
  style,
}: RepeatGroupProps) {
  const { form } = Form.useFormContext();
  return (
    <div className={className} style={style}>
      <Form.List field={field} initialValue={Array.from({ length: min }, () => ({}))}>
        {(fields, { add, remove }) => (
          <>
            {fields.map((item, index) => {
              function removeGroup() {
                if (!hasContent(form.getFieldValue(item.field))) return remove(index);
                Modal.confirm({
                  title: `删除${name} ${index + 1}？`,
                  content: '该分组已填写，删除后内容无法恢复。',
                  okText: '删除',
                  okButtonProps: { status: 'danger' },
                  onOk: () => remove(index),
                });
              }
              return (
                <section
                  key={item.key}
                  style={{
                    borderBottom: '1px dashed var(--ds-color-border-medium)',
                    paddingBottom: 'var(--ds-space-16)',
                    marginBottom: 'var(--ds-space-16)',
                  }}
                >
                  <div
                    style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}
                  >
                    <h3 className="ds-text-title-xsmall" style={{ margin: 0 }}>
                      {name} {index + 1}
                    </h3>
                    {fields.length > min && (
                      <Button type="text" status="danger" onClick={removeGroup}>
                        删除{name}
                      </Button>
                    )}
                  </div>
                  {children(item.field, index)}
                </section>
              );
            })}
            <Button
              type="dashed"
              long
              icon={<IconPlus />}
              disabled={fields.length >= max}
              onClick={() => add()}
            >
              {fields.length >= max ? `已达上限（${max} 组）` : `添加${name}`}
            </Button>
          </>
        )}
      </Form.List>
    </div>
  );
}
