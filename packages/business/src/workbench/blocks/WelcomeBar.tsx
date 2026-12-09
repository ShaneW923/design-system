import type { CSSProperties, ReactNode } from 'react';
import { WorkbenchCard } from './WorkbenchCard';
export function WelcomeBar({
  name,
  hint,
  actions,
  now = new Date(),
  className,
  style,
}: {
  name: string;
  hint?: string;
  actions?: ReactNode;
  now?: Date;
  className?: string;
  style?: CSSProperties;
}) {
  const hour = now.getHours();
  const greeting = hour < 12 ? '上午好' : hour < 18 ? '下午好' : '晚上好';
  return (
    <WorkbenchCard className={`ds-wb-welcome ${className ?? ''}`} style={style}>
      <div>
        <h2 className="ds-text-title-medium">
          {greeting}，{name}
        </h2>
        <p className="ds-wb-muted">
          {now.toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long',
          })}
          {hint && ` · ${hint}`}
        </p>
      </div>
      {actions && <div className="ds-wb-welcome-actions">{actions}</div>}
    </WorkbenchCard>
  );
}
