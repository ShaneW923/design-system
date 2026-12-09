import type { CSSProperties, ReactNode } from 'react';
import { Rate } from '@ds/react-arco';
import { RatingStar } from './RatingStar';
import { OverflowTip } from '../../views/blocks/OverflowTip';
import { EmptyValue } from '../../blocks/cells/EmptyValue';
import { ListMedia, type ListMediaSource } from './MediaProvider';
import { ListActions, type ListAction } from './ListActions';

export interface ListItemProps {
  title: string;
  media?: ListMediaSource;
  size?: 'small' | 'large';
  tags?: ReactNode;
  tagsPosition?: 'inline' | 'below' | 'bottom';
  href?: string;
  onClick?: () => void;
  description?: ReactNode;
  lines?: 1 | 2;
  fields?: { label: string; value: ReactNode }[];
  meta?: ReactNode[];
  rating?: number;
  dateRange?: { start: string; end: string; description?: ReactNode };
  extra?: ReactNode;
  actions?: ListAction[];
  selected?: boolean;
  disabled?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}
export function ListItem({
  title,
  media,
  size = 'small',
  tags,
  tagsPosition = 'inline',
  href,
  onClick,
  description,
  lines = 2,
  fields,
  meta,
  rating,
  dateRange,
  extra,
  actions,
  selected,
  disabled,
  children,
  className,
  style,
}: ListItemProps) {
  const titleClass = `ds-list-title ${href || onClick ? 'ds-list-title-link' : ''}`;
  const heading = (
    <OverflowTip content={title}>
      {href && !disabled ? (
        <a
          target="_self"
          className={titleClass}
          href={href}
          onClick={(event) => event.stopPropagation()}
        >
          {title}
        </a>
      ) : onClick ? (
        <h3 className="ds-list-heading">
          <button
            type="button"
            data-overflow
            className={titleClass}
            disabled={disabled}
            onClick={onClick}
          >
            {title}
          </button>
        </h3>
      ) : (
        <h3 className={titleClass}>{title}</h3>
      )}
    </OverflowTip>
  );
  // 键盘焦点只在标题上；整项点击只是鼠标的便捷入口，避免按钮里再套按钮。
  return (
    <article
      className={`ds-list-item ${onClick ? 'ds-list-clickable' : ''} ${className ?? ''}`}
      style={style}
      aria-disabled={disabled || undefined}
      data-selected={selected || undefined}
      onClick={(event) => {
        const target = event.target as Element;
        if (!disabled && !target.closest('a,button,input,label,[role="menu"]')) onClick?.();
      }}
    >
      <ListMedia media={media} size={size} />
      <div className="ds-list-item-main">
        <div className="ds-list-title-row">
          {heading}
          {tagsPosition === 'inline' && tags}
        </div>
        {tagsPosition === 'below' && tags && <div className="ds-list-tags">{tags}</div>}
        {description && (
          <div className="ds-list-description" style={{ WebkitLineClamp: lines }}>
            {description}
          </div>
        )}
        {fields?.length ? (
          <dl className="ds-list-fields">
            {fields.slice(0, 3).map((field) => (
              <div key={field.label}>
                <dt>{field.label}：</dt>
                <dd>
                  {field.value === null || field.value === undefined || field.value === '' ? (
                    <EmptyValue />
                  ) : (
                    field.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
        {rating !== undefined && (
          <div className="ds-list-rating" aria-label={`评分 ${rating} / 5`}>
            <span aria-hidden="true">
              <Rate
                readonly
                allowHalf
                value={rating}
                style={{ fontSize: 12 }}
                character={(index) => <RatingStar fraction={rating - index} />}
              />
            </span>
            <span className="ds-list-number">{rating.toFixed(1)} / 5</span>
          </div>
        )}
        {meta?.length ? (
          <div className="ds-list-meta">
            {meta.map((item, index) => (
              <span key={index}>{item}</span>
            ))}
          </div>
        ) : null}
        {dateRange && (
          <div className="ds-list-meta">
            <span className="ds-list-number">
              {dateRange.start} - {dateRange.end}
            </span>
            <span>{dateRange.description}</span>
          </div>
        )}
        {tagsPosition === 'bottom' && tags && <div className="ds-list-tags">{tags}</div>}
        {children}
      </div>
      {(extra || actions?.length) && (
        <div className="ds-list-item-extra">
          {extra}
          <ListActions actions={actions} disabled={disabled} />
        </div>
      )}
    </article>
  );
}
