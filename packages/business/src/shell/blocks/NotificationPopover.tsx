import { useId, useRef, useState, type CSSProperties } from 'react';
import { Button, Popover } from '@ds/react-arco';
import { IconNotification } from '@ds/react-arco/icon';
import { ListItem } from '../../list/blocks/ListItem';
import { ListView } from '../../list/blocks/ListView';
import { Person } from '../../blocks/cells/Person';
import { QuickViews } from '../../blocks/QuickViews';
import { DetailDrawer } from '../../detail/DetailDrawer';
import { ShellBadge } from './ShellBadge';
export interface NotificationItem {
  id: string;
  title: string;
  type: '通知' | '待办' | '公告';
  time: string;
  body: string;
  person?: string;
  read?: boolean;
}
export function NotificationPopover({
  items,
  onRead,
  onReadAll,
  onViewAll,
  className,
  style,
}: {
  items: NotificationItem[];
  onRead: (id: string) => void;
  onReadAll: () => void;
  onViewAll?: () => void;
  className?: string;
  style?: CSSProperties;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [scope, setScope] = useState('通知');
  const [opened, setOpened] = useState<NotificationItem>();
  const trigger = useRef<HTMLButtonElement>(null);
  const unread = items.filter((item) => !item.read).length;
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  const change = (visible: boolean) => {
    setOpen(visible);
    if (visible)
      requestAnimationFrame(() =>
        document
          .getElementById(id)
          ?.querySelector<HTMLElement>(
            'button:not(:disabled),[role="tab"][tabindex="0"]',
          )
          ?.focus(),
      );
  };
  return (
    <>
      <Popover
        trigger="click"
        position="br"
        popupVisible={open}
        onVisibleChange={change}
        className="ds-shell-notification-popover"
        style={{ maxWidth: 'calc(100vw - 16px)' }}
        content={
          <section
            id={id}
            aria-label="消息通知列表"
            className="ds-shell-notifications"
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                close();
              }
            }}
          >
            <header>
              <h2>消息通知</h2>
              <Button
                type="text"
                size="small"
                disabled={!unread}
                onClick={onReadAll}
              >
                全部已读
              </Button>
            </header>
            <QuickViews
              value={scope}
              onChange={setScope}
              items={['通知', '待办', '公告'].map((key) => ({
                key,
                label: `${key} ${items.filter((item) => item.type === key && !item.read).length}`,
              }))}
            />
            <div className="ds-shell-notification-list">
              <ListView
                empty="暂无消息"
                items={items
                  .filter((item) => item.type === scope)
                  .map((item) => ({
                    key: item.id,
                    content: (
                      <ListItem
                        title={item.title}
                        media={
                          <span
                            className={`ds-wb-unread ${item.read ? 'is-read' : ''}`}
                            aria-hidden={item.read || undefined}
                            role={item.read ? undefined : 'img'}
                            aria-label={item.read ? undefined : '未读'}
                          />
                        }
                        meta={[
                          <span key="time" className="ds-shell-muted">
                            {item.time}
                          </span>,
                          item.person ? (
                            <Person key="person" name={item.person} />
                          ) : null,
                        ]}
                        onClick={() => {
                          onRead(item.id);
                          setOpened(item);
                          setOpen(false);
                        }}
                      />
                    ),
                  }))}
              />
            </div>
            <Button
              type="text"
              long
              onClick={() => {
                close();
                onViewAll?.();
              }}
              disabled={!onViewAll}
            >
              查看全部
            </Button>
          </section>
        }
      >
        <button
          ref={trigger}
          type="button"
          className={`ds-shell-icon-button ${className ?? ''}`}
          style={style}
          aria-label={`消息通知，${unread} 条未读`}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? id : undefined}
        >
          <ShellBadge count={unread}>
            <IconNotification aria-hidden="true" />
          </ShellBadge>
        </button>
      </Popover>
      <DetailDrawer
        visible={Boolean(opened)}
        onClose={() => {
          setOpened(undefined);
          trigger.current?.focus();
        }}
        record={
          opened
            ? {
                id: opened.id,
                title: opened.title,
                fields: [
                  { label: '类型', value: opened.type },
                  { label: '时间', value: opened.time },
                  ...(opened.person
                    ? [
                        {
                          label: '发起人',
                          value: <Person name={opened.person} />,
                        },
                      ]
                    : []),
                  { label: '内容', value: opened.body },
                ],
              }
            : undefined
        }
      />
    </>
  );
}
