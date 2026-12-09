import { useState, useRef, type CSSProperties, type DragEvent, type ReactNode } from 'react';
import { TaskMoveMenu } from './TaskMoveMenu';
import { KanbanColumn, type KanbanColumnData } from './KanbanColumn';

export interface KanbanItem {
  id: string;
  columnId: string;
}
export interface KanbanBoardProps<T extends KanbanItem> {
  columns: KanbanColumnData[];
  items: T[];
  onMove: (itemId: string, toColumnId: string, index: number) => void;
  renderItem: (item: T, actions: ReactNode) => ReactNode;
  onAdd?: (columnId: string) => void;
  onMore?: (columnId: string) => void;
  compactAdd?: boolean;
  /** 列固定高度（列内滚动）；不传时列高跟随内容，只有页面一层滚动 */
  columnHeight?: number | string;
  extra?: ReactNode;
  className?: string;
  style?: CSSProperties;
}
export function KanbanBoard<T extends KanbanItem>({
  columns,
  items,
  onMove,
  renderItem,
  onAdd,
  onMore,
  compactAdd,
  columnHeight,
  extra,
  className = '',
  style,
}: KanbanBoardProps<T>) {
  const activeDrag = useRef<string>();
  const [dragging, setDragging] = useState<string>();
  const [target, setTarget] = useState<{ column: string; index: number }>();

  function insertion(event: DragEvent, id: string) {
    const cards = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('[data-task-id]'),
    ).filter((card) => card.dataset.taskId !== id);
    const index = cards.findIndex((card) => {
      const rect = card.getBoundingClientRect();
      return event.clientY < rect.top + rect.height / 2;
    });
    return index < 0 ? cards.length : index;
  }
  function over(event: DragEvent, column: string) {
    const id = activeDrag.current;
    if (!id) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    setTarget({ column, index: insertion(event, id) });
  }
  function drop(event: DragEvent, column: string) {
    event.preventDefault();
    const id = event.dataTransfer.getData('text/plain');
    if (activeDrag.current === id && items.some((item) => item.id === id)) {
      onMove(id, column, insertion(event, id));
    }
    activeDrag.current = undefined;
    setDragging(undefined);
    setTarget(undefined);
  }
  function actions(item: T) {
    const siblings = items.filter((row) => row.columnId === item.columnId);
    const index = siblings.findIndex((row) => row.id === item.id);
    return (
      <TaskMoveMenu
        item={item}
        columns={columns}
        index={index}
        count={siblings.length}
        onMove={onMove}
      />
    );
  }
  return (
    <div className={`ds-kanban-shell ${className}`} style={style}>
      {extra}
      <div className="ds-kanban-board" aria-label="任务看板">
        {columns.map((column) => {
          const rows = items.filter((item) => item.columnId === column.id);
          const remaining = rows.filter((item) => item.id !== dragging);
          return (
            <div
              key={column.id}
              className="ds-kanban-drop"
              style={columnHeight === undefined ? undefined : { height: columnHeight }}
              onDragOver={(event) => over(event, column.id)}
              onDrop={(event) => drop(event, column.id)}
            >
              <KanbanColumn
                column={column}
                count={rows.length}
                compactAdd={compactAdd}
                highlighted={target?.column === column.id}
                onAdd={onAdd ? () => onAdd(column.id) : undefined}
                onMore={onMore ? () => onMore(column.id) : undefined}
              >
                {rows.map((item) => (
                  <div key={item.id}>
                    {target?.column === column.id &&
                      item.id !== dragging &&
                      remaining.findIndex((row) => row.id === item.id) === target.index && (
                        <div className="ds-kanban-insert" />
                      )}
                    <div
                      draggable
                      data-task-id={item.id}
                      className={dragging === item.id ? 'ds-task-dragging' : ''}
                      onDragStart={(event) => {
                        event.dataTransfer.setData('text/plain', item.id);
                        event.dataTransfer.effectAllowed = 'move';
                        activeDrag.current = item.id;
                        setDragging(item.id);
                      }}
                      onDragEnd={() => {
                        activeDrag.current = undefined;
                        setDragging(undefined);
                        setTarget(undefined);
                      }}
                    >
                      {renderItem(item, actions(item))}
                    </div>
                  </div>
                ))}
                {target?.column === column.id && target.index === remaining.length && (
                  <div className="ds-kanban-insert" />
                )}
              </KanbanColumn>
            </div>
          );
        })}
      </div>
    </div>
  );
}
