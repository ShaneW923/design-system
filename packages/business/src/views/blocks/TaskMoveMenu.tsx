import { useRef, useState } from 'react';
import { Dropdown, Menu } from '@ds/react-arco';
import { IconMore } from '@ds/react-arco/icon';
import { IconAction } from '../../blocks/cells/IconAction';
import type { KanbanColumnData } from './KanbanColumn';
import type { KanbanItem } from './KanbanBoard';

export function TaskMoveMenu({
  item,
  columns,
  index,
  count,
  onMove,
}: {
  item: KanbanItem;
  columns: KanbanColumnData[];
  index: number;
  count: number;
  onMove: (id: string, column: string, index: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLSpanElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  function move(column: string, position: number) {
    onMove(item.id, column, position);
    setOpen(false);
    requestAnimationFrame(() => {
      const card = Array.from(document.querySelectorAll<HTMLElement>('[data-task-id]')).find(
        (element) => element.dataset.taskId === item.id,
      );
      card?.querySelector<HTMLElement>('article')?.focus();
    });
  }
  return (
    <Dropdown
      trigger="click"
      popupVisible={open}
      onVisibleChange={(visible) => {
        setOpen(visible);
        if (visible)
          requestAnimationFrame(() => {
            popup.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
          });
      }}
      droplist={
        <div
          ref={popup}
          className="ds-task-move-menu"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setOpen(false);
              trigger.current?.querySelector('button')?.focus();
            }
          }}
        >
          <Menu>
            <Menu.SubMenu key="move" title="移动到">
              {columns
                .filter((column) => column.id !== item.columnId)
                .map((column) => (
                  <Menu.Item key={column.id} onClick={() => move(column.id, 0)}>
                    {column.title}
                  </Menu.Item>
                ))}
            </Menu.SubMenu>
            <Menu.Item
              key="up"
              disabled={index === 0}
              onClick={() => move(item.columnId, index - 1)}
            >
              上移
            </Menu.Item>
            <Menu.Item
              key="down"
              disabled={index === count - 1}
              onClick={() => move(item.columnId, index + 1)}
            >
              下移
            </Menu.Item>
          </Menu>
        </div>
      }
    >
      <span ref={trigger} className="ds-view-inline">
        <IconAction label={`任务 ${item.id} 更多`} icon={<IconMore />} />
      </span>
    </Dropdown>
  );
}
