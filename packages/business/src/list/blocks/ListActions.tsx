import type { CSSProperties } from 'react';
import { Button, Dropdown, Menu, Modal } from '@ds/react-arco';
import { IconDown } from '@ds/react-arco/icon';
export interface ListAction {
  key: string;
  label: string;
  primary?: boolean;
  danger?: boolean;
  /** 危险操作的确认文案；标题按文案规范写「删除{对象}「{名称}」？」。 */
  confirm?: { title: string; content?: string; okText?: string };
  disabled?: boolean;
  onClick: () => void | Promise<void>;
}
export function ListActions({
  actions = [],
  card,
  disabled,
  className,
  style,
}: {
  actions?: ListAction[];
  card?: boolean;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const primary = card ? actions.find((action) => action.primary) : undefined;
  const other = actions.filter((action) => action !== primary);
  const shown = other.slice(0, primary ? 1 : 2);
  const more = other.slice(shown.length);
  const run = (action: ListAction) => {
    if (disabled || action.disabled) return;
    if (action.danger)
      Modal.confirm({
        title: action.confirm?.title ?? `${action.label}？`,
        content: action.confirm?.content ?? '删除后不可恢复，请确认后继续。',
        okText: action.confirm?.okText ?? action.label,
        cancelText: '取消',
        okButtonProps: { status: 'danger' },
        onOk: action.onClick,
      });
    else void action.onClick();
  };
  const renderAction = (action: ListAction) => (
    <Button
      key={action.key}
      size="small"
      type={action === primary ? 'primary' : card ? 'secondary' : 'text'}
      disabled={disabled || action.disabled}
      onClick={() => run(action)}
    >
      {action.label}
    </Button>
  );
  return (
    <div
      className={`ds-list-actions ${className ?? ''}`}
      style={style}
      onClick={(e) => e.stopPropagation()}
    >
      {shown.map(renderAction)}
      {more.length > 0 && (
        <Dropdown
          trigger="click"
          position="br"
          droplist={
            <Menu onClickMenuItem={(key) => run(more.find((action) => action.key === key)!)}>
              {more.map((action) => (
                <Menu.Item key={action.key} disabled={disabled || action.disabled}>
                  <span className={action.danger ? 'ds-list-danger' : undefined}>
                    {action.label}
                  </span>
                </Menu.Item>
              ))}
            </Menu>
          }
        >
          <Button type="text" size="small" disabled={disabled} aria-label="更多操作">
            更多 <IconDown />
          </Button>
        </Dropdown>
      )}
      {primary && renderAction(primary)}
    </div>
  );
}
