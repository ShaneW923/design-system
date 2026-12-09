import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Button, Checkbox, Message, Tag } from '@ds/react-arco';
import { QuickViews } from '../../blocks/QuickViews';
import { Person } from '../../blocks/cells/Person';
import { ListItem } from '../../list/blocks/ListItem';
import { ListView } from '../../list/blocks/ListView';
export interface TodoItem {
  id: string;
  title: string;
  scope: 'todo' | 'approval' | 'created';
  person: string;
  due: string;
  overdue?: boolean;
  status?: string;
}
export function TodoList({
  items,
  onChange,
  onOpen,
  onMore,
  className,
  style,
}: {
  items: TodoItem[];
  onChange: (items: TodoItem[]) => void;
  onOpen: (item: TodoItem) => void;
  onMore?: () => void;
  className?: string;
  style?: CSSProperties;
}) {
  const [scope, setScope] = useState('todo');
  const [pending, setPending] = useState<string[]>([]);
  const latest = useRef({ items, onChange });
  latest.current = { items, onChange };
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const messages = useRef<(() => void)[]>([]);
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      messages.current.forEach((close) => close());
    },
    [],
  );
  const toggle = (item: TodoItem, checked: boolean) => {
    clearTimeout(timers.current.get(item.id));
    timers.current.delete(item.id);
    setPending((all) =>
      checked ? [...all, item.id] : all.filter((id) => id !== item.id),
    );
    if (!checked) return;
    const index = latest.current.items.findIndex((row) => row.id === item.id);
    timers.current.set(
      item.id,
      setTimeout(() => {
        timers.current.delete(item.id);
        latest.current.onChange(
          latest.current.items.filter((row) => row.id !== item.id),
        );
        setPending((all) => all.filter((id) => id !== item.id));
        const id = `completed-${item.id}`;
        let close = () => {};
        close = Message.info({
          id,
          duration: 6000,
          content: (
            <span>
              已完成「{item.title}」{' '}
              <Button
                type="text"
                size="mini"
                onClick={() => {
                  const next = [...latest.current.items];
                  if (!next.some((row) => row.id === item.id))
                    next.splice(index, 0, item);
                  latest.current.onChange(next);
                  close();
                }}
              >
                撤销
              </Button>
            </span>
          ),
        });
        messages.current.push(close);
      }, 2000),
    );
  };
  const filtered = items.filter((item) => item.scope === scope);
  return (
    <div className={`ds-wb-todos ${className ?? ''}`} style={style}>
      <QuickViews
        value={scope}
        onChange={setScope}
        items={[
          { key: 'todo', label: '待办' },
          { key: 'approval', label: '待我审批' },
          { key: 'created', label: '我发起的' },
        ].map((item) => ({
          ...item,
          label: `${item.label} ${items.filter((row) => row.scope === item.key).length}`,
        }))}
      />
      <ListView
        empty="暂无待办"
        items={filtered.map((item) => ({
          key: item.id,
          content: (
            <div
              className={`ds-wb-todo ${pending.includes(item.id) ? 'ds-wb-todo-done' : ''}`}
            >
              <Checkbox
                aria-label={`完成${item.title}`}
                  disabled={item.status === '已完成'}
                checked={pending.includes(item.id)}
                onChange={(checked) => toggle(item, checked)}
              />
              <ListItem
                title={item.title}
                onClick={() => onOpen(item)}
                tags={<Tag size="small">{item.status ?? '待处理'}</Tag>}
                meta={[
                  <Person key="person" name={item.person} />,
                  <span
                    key="due"
                    className={item.overdue ? 'ds-wb-error' : 'ds-wb-muted'}
                  >
                    {item.overdue && '已逾期 · '}
                    {item.due}
                  </span>,
                ]}
              />
              <Button type="text" size="small" onClick={() => onOpen(item)}>
                去处理
              </Button>
            </div>
          ),
        }))}
      />
      <Button type="text" size="small" onClick={onMore} disabled={!onMore}>
        查看全部 {items.length} 项
      </Button>
    </div>
  );
}
