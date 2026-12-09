import type { CSSProperties, ReactNode } from 'react';
import { Button, Dropdown, Menu, Modal } from '@ds/react-arco';
import { IconMore } from '@ds/react-arco/icon';

export interface DetailAction {
  key: string;
  label: string;
  primary?: boolean;
  danger?: boolean;
  disabled?: boolean;
  confirm?: ReactNode;
  onClick: () => void | Promise<void>;
}

/** 头部和抽屉共用：最多三个直出操作，主要操作始终留在最右。 */
export function ActionBar({
  actions = [],
  extra,
  className,
  style,
}: {
  actions?: DetailAction[];
  extra?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const primary = actions.find((action) => action.primary);
  const secondary = actions.filter((action) => action !== primary);
  const shown = secondary.slice(0, primary ? 2 : 3);
  const overflow = secondary.slice(shown.length);
  const run = (action: DetailAction) => {
    if (action.danger && action.confirm !== false) {
      Modal.confirm({
        title: `${action.label}？`,
        content: action.confirm ?? '操作后不可恢复，请确认后继续。',
        okText: action.label,
        cancelText: '取消',
        okButtonProps: { status: 'danger' },
        onOk: action.onClick,
      });
    } else void action.onClick();
  };
  return (
    <div className={`ds-detail-actions ${className ?? ''}`} style={style}>
      {extra}
      {overflow.length > 0 && (
        <Dropdown
          trigger="click"
          position="br"
          droplist={
            <Menu onClickMenuItem={(key) => run(overflow.find((item) => item.key === key)!)}>
              {overflow.map((action) => (
                <Menu.Item key={action.key} disabled={action.disabled}>
                  <span className={action.danger ? 'ds-detail-danger' : undefined}>
                    {action.label}
                  </span>
                </Menu.Item>
              ))}
            </Menu>
          }
        >
          <Button icon={<IconMore />} aria-label="更多操作">
            更多
          </Button>
        </Dropdown>
      )}
      {[...shown, ...(primary ? [primary] : [])].map((action) => (
        <Button
          key={action.key}
          type={action.primary ? 'primary' : 'secondary'}
          status={action.danger ? 'danger' : undefined}
          disabled={action.disabled}
          onClick={() => run(action)}
        >
          {action.label}
        </Button>
      ))}
    </div>
  );
}
