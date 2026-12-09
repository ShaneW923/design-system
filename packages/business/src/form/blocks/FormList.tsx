import type { CSSProperties, ReactNode } from 'react';
import { Button, Form, Space, Tooltip } from '@ds/react-arco';
import { IconCopy, IconDelete, IconPlus } from '@ds/react-arco/icon';
import { IconAction } from '../../blocks/cells/IconAction';

export interface FormListProps {
  field: string;
  name: string;
  min?: number;
  max?: number;
  copyable?: boolean;
  legacyActions?: boolean;
  initialValue?: Record<string, unknown>[];
  children: (field: string, index: number, actions: ReactNode) => ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function FormList({
  field,
  name,
  min = 1,
  max = 10,
  copyable = true,
  legacyActions = false,
  initialValue,
  children,
  className,
  style,
}: FormListProps) {
  const { form } = Form.useFormContext();
  return (
    <div className={className} style={style}>
      <Form.List
        field={field}
        initialValue={initialValue ?? Array.from({ length: min }, () => ({}))}
      >
        {(fields, { add, remove }) => (
          <>
            {fields.map((item, index) => {
              const actions = legacyActions ? (
                <Button
                  type="text"
                  icon={<IconDelete />}
                  aria-label={`删除${name}`}
                  disabled={fields.length <= min}
                  onClick={() => remove(index)}
                />
              ) : (
                <Space size={4}>
                  {copyable && (
                    <IconAction
                      label={`复制${name}`}
                      icon={<IconCopy />}
                      disabled={fields.length >= max}
                      onClick={() =>
                        add(structuredClone(form.getFieldValue(item.field) ?? {}), index + 1)
                      }
                    />
                  )}
                  <IconAction
                    label={`删除${name}`}
                    icon={<IconDelete />}
                    disabled={fields.length <= min}
                    onClick={() => remove(index)}
                  />
                </Space>
              );
              return <div key={item.key}>{children(item.field, index, actions)}</div>;
            })}
            <Tooltip content={fields.length >= max ? `最多添加 ${max} 个${name}` : undefined}>
              <Button
                type="dashed"
                long
                icon={<IconPlus />}
                onClick={() => add()}
                disabled={fields.length >= max}
              >
                添加{name}
              </Button>
            </Tooltip>
          </>
        )}
      </Form.List>
    </div>
  );
}
