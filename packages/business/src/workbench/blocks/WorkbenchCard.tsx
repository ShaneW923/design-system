import type { CSSProperties, ReactNode } from 'react';
import { Button, Empty, Skeleton } from '@ds/react-arco';
import { IconExclamationCircleFill } from '@ds/react-arco/icon';
import { TableCard } from '../../table/TableCard';
export type WorkbenchState = 'ready' | 'loading' | 'empty' | 'error';
export interface WorkbenchCardProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  extra?: ReactNode;
  tabs?: ReactNode;
  more?: { label?: string; href?: string; onClick?: () => void };
  state?: WorkbenchState;
  emptyText?: ReactNode;
  emptyAction?: ReactNode;
  onRetry?: () => void;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}
export function WorkbenchCard({
  title,
  subtitle,
  extra,
  tabs,
  more,
  state = 'ready',
  emptyText = '暂无内容',
  emptyAction,
  onRetry,
  children,
  className,
  style,
}: WorkbenchCardProps) {
  return (
    <TableCard className={`ds-wb-card ${className ?? ''}`} style={style}>
      {(title || subtitle || extra || more) && (
        <header className="ds-wb-card-head">
          <div className="ds-wb-card-heading">
            {title && <h2 className="ds-text-title-xsmall">{title}</h2>}
            {subtitle && (
              <div className="ds-text-body-small ds-wb-muted">{subtitle}</div>
            )}
          </div>
          <div className="ds-wb-card-extra">
            {extra}
            {more?.href ? (
              <a className="ds-wb-link" href={more.href} target="_self">
                {more.label ?? '更多'}
              </a>
            ) : more ? (
              <Button type="text" size="small" onClick={more.onClick}>
                {more.label ?? '更多'}
              </Button>
            ) : null}
          </div>
        </header>
      )}
      {tabs}
      <div className="ds-wb-card-body" aria-busy={state === 'loading'}>
        {state === 'loading' ? (
          <div aria-label="加载中" role="status">
            <Skeleton animation text={{ rows: 4 }} />
          </div>
        ) : state === 'empty' ? (
          <div className="ds-wb-state">
            <Empty description={emptyText} />
            {emptyAction}
          </div>
        ) : state === 'error' ? (
          <div className="ds-wb-state" role="alert">
            <IconExclamationCircleFill className="ds-wb-error-icon" />
            <p>加载失败，请稍后重试</p>
            <Button onClick={onRetry} disabled={!onRetry}>
              重试
            </Button>
          </div>
        ) : (
          children
        )}
      </div>
    </TableCard>
  );
}
