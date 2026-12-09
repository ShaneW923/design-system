import type { CSSProperties, ReactNode } from 'react';
import { Progress, Tag } from '@ds/react-arco';
import { IconAttachment, IconMessage } from '@ds/react-arco/icon';
import { Person } from '../../blocks/cells/Person';
import { PersonGroup } from '../../blocks/cells/PersonGroup';

export interface TaskCardProps {
  title: string;
  lines?: 1 | 2;
  priority?: '高' | '中' | '低';
  description?: string;
  progress?: { done: number; total: number };
  overdue?: boolean;
  people?: string[];
  comments?: number;
  attachments?: number;
  number?: string;
  status?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
}
export function TaskCard({
  title,
  lines = 1,
  priority,
  description,
  progress,
  overdue,
  people = [],
  comments,
  attachments,
  number,
  status,
  actions,
  children,
  onClick,
  className = '',
  style,
}: TaskCardProps) {
  return (
    <article
      className={`ds-task-card ${onClick ? 'ds-view-clickable' : ''} ${className}`}
      style={style}
      tabIndex={onClick ? 0 : undefined}
      aria-label={title}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.target === event.currentTarget && onClick && event.key === 'Enter') onClick();
      }}
    >
      <div className="ds-view-between ds-task-heading">
        <h3 className={`ds-text-title-xsmall ds-task-lines ds-task-lines-${lines}`}>{title}</h3>
        {priority && (
          <Tag size="small" color={{ 高: 'red', 中: 'orange', 低: 'green' }[priority]}>
            {priority}
          </Tag>
        )}
        {actions && <span onClick={(event) => event.stopPropagation()}>{actions}</span>}
      </div>
      {description && <p className="ds-task-description ds-task-lines">{description}</p>}
      {progress && (
        <div className="ds-task-progress">
          <div className="ds-view-between">
            <span>子任务</span>
            <span>
              {progress.done}/{progress.total}
            </span>
          </div>
          <Progress
            size="small"
            percent={progress.total ? Math.round((progress.done / progress.total) * 100) : 0}
            showText={false}
            color={overdue ? 'var(--ds-color-text-error)' : 'var(--ds-color-text-link)'}
          />
        </div>
      )}
      {children}
      <div className="ds-view-between ds-task-footer">
        <span className="ds-view-inline">
          {number && <span>{number}</span>}
          {status}
          {people.length === 1 ? (
            <Person name={people[0]} />
          ) : (
            people.length > 1 && <PersonGroup names={people} />
          )}
        </span>
        <span className="ds-view-inline ds-task-counts">
          {comments !== undefined && (
            <span aria-label={`${comments} 条评论`}>
              <IconMessage /> {comments}
            </span>
          )}
          {attachments !== undefined && (
            <span aria-label={`${attachments} 个附件`}>
              <IconAttachment /> {attachments}
            </span>
          )}
        </span>
      </div>
    </article>
  );
}
