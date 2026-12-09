import type { CSSProperties, ReactNode } from 'react';

export interface CardGridGroup {
  key: string;
  title: string;
  count: number;
  children: ReactNode;
  extra?: ReactNode;
}
export interface CardGridProps {
  children?: ReactNode;
  groups?: CardGridGroup[];
  className?: string;
  style?: CSSProperties;
}
export function CardGrid({ children, groups, className = '', style }: CardGridProps) {
  if (!groups)
    return (
      <div className={`ds-card-grid ${className}`} style={style}>
        {children}
      </div>
    );
  return (
    <div className={`ds-card-groups ${className}`} style={style}>
      {groups.map((group) => (
        <section key={group.key}>
          <div className="ds-view-between ds-card-group-heading">
            <h2 className="ds-text-title-xsmall">
              {group.title} · {group.count}
            </h2>
            {group.extra}
          </div>
          <div className="ds-card-grid">{group.children}</div>
        </section>
      ))}
    </div>
  );
}
