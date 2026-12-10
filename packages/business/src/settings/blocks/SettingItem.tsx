import type { CSSProperties, ReactNode } from 'react';
export function SettingItem({
  name,
  description,
  children,
  className,
  style,
}: {
  name: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`ds-setting-item ${className ?? ''}`} style={style}>
      <div className="ds-setting-label">
        <strong>{name}</strong>
        {description && <p className="ds-text-body-small">{description}</p>}
      </div>
      <div className="ds-setting-control">{children}</div>
    </div>
  );
}
