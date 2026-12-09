import type { CSSProperties, ReactNode } from 'react';
import { IconArrowRise, IconArrowFall } from '@ds/react-arco/icon';
import { InfoGrid, type InfoField } from '../../detail/blocks/InfoGrid';
import { ListItem } from './ListItem';
import { ListActions, type ListAction } from './ListActions';
import type { ListMediaSource } from './MediaProvider';
export interface CardListItemProps {
  title: string;
  media?: ListMediaSource;
  tags?: ReactNode;
  extra?: ReactNode;
  fields?: InfoField[];
  columns?: 1 | 2 | 3;
  links?: { label: string; href?: string; onClick?: () => void }[];
  metrics?: { label: string; value: ReactNode; unit?: string; trend?: number }[];
  actions?: ListAction[];
  onClick?: () => void;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}
export function CardListItem({
  title,
  media,
  tags,
  extra,
  fields,
  columns = 3,
  links,
  metrics,
  actions,
  onClick,
  children,
  className,
  style,
}: CardListItemProps) {
  return (
    <article className={`ds-list-card ${className ?? ''}`} style={style}>
      <ListItem
        title={title}
        media={media}
        size="large"
        tags={tags}
        extra={extra}
        onClick={onClick}
      />
      {fields?.length ? (
        <InfoGrid className="ds-list-card-fields" items={fields} columns={columns} />
      ) : null}
      {links?.length ? (
        <div className="ds-list-card-links">
          {links.map((link) =>
            link.href ? (
              <a target="_self" key={link.label} href={link.href} className="ds-list-link">
                {link.label}
              </a>
            ) : (
              <button
                key={link.label}
                type="button"
                className="ds-list-link"
                onClick={link.onClick}
              >
                {link.label}
              </button>
            ),
          )}
        </div>
      ) : null}
      {metrics?.length ? (
        <dl className="ds-list-metrics">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <dt>{metric.label}</dt>
              <dd className="ds-text-title-medium ds-list-number">
                {metric.value}
                {metric.unit && <span className="ds-text-body-small"> {metric.unit}</span>}
              </dd>
              {metric.trend !== undefined && (
                <div className={metric.trend >= 0 ? 'ds-list-rise' : 'ds-list-fall'}>
                  {metric.trend >= 0 ? <IconArrowRise /> : <IconArrowFall />}
                  {metric.trend >= 0 ? '上升' : '下降'} {Math.abs(metric.trend)}%
                </div>
              )}
            </div>
          ))}
        </dl>
      ) : null}
      {children && <div className="ds-list-card-content">{children}</div>}
      {actions?.length ? <ListActions card actions={actions} /> : null}
    </article>
  );
}
