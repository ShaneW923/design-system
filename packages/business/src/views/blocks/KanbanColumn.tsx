import type { CSSProperties, ReactNode } from 'react';
import { Button } from '@ds/react-arco';
import { IconMore, IconPlus } from '@ds/react-arco/icon';
import { StatusDot } from '../../blocks/cells/StatusDot';
import { IconAction } from '../../blocks/cells/IconAction';

export interface KanbanColumnData {
  id: string;
  title: string;
  status?: 'default' | 'processing' | 'success' | 'warning' | 'error';
}
export interface KanbanColumnProps {
  column: KanbanColumnData;
  count: number;
  children?: ReactNode;
  extra?: ReactNode;
  onAdd?: () => void;
  onMore?: () => void;
  compactAdd?: boolean;
  highlighted?: boolean;
  className?: string;
  style?: CSSProperties;
}
export function KanbanColumn({
  column,
  count,
  children,
  extra,
  onAdd,
  onMore,
  compactAdd,
  highlighted,
  className = '',
  style,
}: KanbanColumnProps) {
  return (
    <section
      aria-label={`${column.title}列`}
      className={`ds-kanban-column ${highlighted ? 'ds-kanban-target' : ''} ${className}`}
      style={style}
    >
      <header className="ds-view-between ds-kanban-heading">
        <span className="ds-view-inline">
          <StatusDot status={column.status ?? 'default'} text={column.title} />
          <span className="ds-view-helper">{count}</span>
        </span>
        <span>
          {compactAdd && onAdd && (
            <IconAction label={`添加任务到${column.title}`} icon={<IconPlus />} onClick={onAdd} />
          )}
          {onMore && (
            <IconAction label={`${column.title}更多`} icon={<IconMore />} onClick={onMore} />
          )}
          {extra}
        </span>
      </header>
      {!compactAdd && onAdd && (
        <Button className="ds-kanban-add" type="dashed" long size="small" icon={<IconPlus />} onClick={onAdd}>
          添加任务
        </Button>
      )}
      <div className="ds-kanban-items">
        {children}
        {count === 0 && <div className="ds-kanban-empty">暂无任务</div>}
      </div>
    </section>
  );
}
