import type { CSSProperties, ReactNode } from 'react';
import { TableCard } from '../../table/TableCard';
export function SettingSection({
  title,
  description,
  extra,
  children,
  className,
  style,
}: {
  title: ReactNode;
  description?: ReactNode;
  extra?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <TableCard
      className={`ds-setting-section ${className ?? ''}`}
      style={style}
    >
      <header className="ds-setting-section-head">
        <div>
          <h2 className="ds-text-title-xsmall">{title}</h2>
          {description && <p className="ds-text-body-small">{description}</p>}
        </div>
        {extra}
      </header>
      {children}
    </TableCard>
  );
}
