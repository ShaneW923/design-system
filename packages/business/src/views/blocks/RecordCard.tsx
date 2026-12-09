import type { CSSProperties, ReactNode } from 'react';
import { Person } from '../../blocks/cells/Person';
import { OverflowTip } from './OverflowTip';

export interface RecordCardProps {
  title: string;
  status?: ReactNode;
  fields: { label: string; value: string }[];
  person?: string;
  footer?: ReactNode;
  children?: ReactNode;
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
}

export function RecordCard({
  title,
  status,
  fields,
  person,
  footer,
  children,
  onClick,
  className = '',
  style,
}: RecordCardProps) {
  return (
    <article
      className={`ds-record-card ${onClick ? 'ds-view-clickable' : ''} ${className}`}
      style={style}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={title}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.target === event.currentTarget && onClick && ['Enter', ' '].includes(event.key)) {
          event.preventDefault();
          onClick();
        }
      }}
    >
      <div className="ds-view-between">
        <OverflowTip content={title}>
          <h3 className="ds-text-title-xsmall ds-view-ellipsis">{title}</h3>
        </OverflowTip>
        {status}
      </div>
      <dl className="ds-record-fields">
        {fields.slice(0, 3).map((field) => (
          <div key={field.label}>
            <dt>{field.label}：</dt>
            <OverflowTip content={field.value}>
              <dd>{field.value}</dd>
            </OverflowTip>
          </div>
        ))}
      </dl>
      {children}
      <div className="ds-view-between ds-record-footer">
        {person && <Person name={person} />}
        <span className="ds-view-helper">{footer}</span>
      </div>
    </article>
  );
}
