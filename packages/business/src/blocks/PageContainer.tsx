import { PageHeader } from '@ds/react-arco';
import type { CSSProperties, ReactNode } from 'react';

export interface PageContainerProps {
  title: ReactNode;
  onBack?: () => void;
  primaryAction?: ReactNode;
  actions?: ReactNode;
  more?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function PageContainer({
  title,
  onBack,
  primaryAction,
  actions,
  more,
  children,
  className,
  style,
}: PageContainerProps) {
  return (
    <div
      className={className}
      style={{
        background: 'var(--ds-color-background-secondary)',
        padding: 'var(--ds-space-24)',
        flex: 1,
        minWidth: 0,
        minHeight: '100%',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--ds-space-12)',
          flexWrap: 'wrap',
          marginBottom: 'var(--ds-space-16)',
        }}
      >
        {onBack ? (
          <PageHeader
            backIcon
            onBack={onBack}
            title={title}
            style={{ padding: 0, background: 'transparent' }}
          />
        ) : (
          <h1
            className="ds-text-title-large"
            style={{ margin: 0, color: 'var(--ds-color-text-ultrastrong)' }}
          >
            {title}
          </h1>
        )}
        <div style={{ display: 'flex', gap: 'var(--ds-space-8)', alignItems: 'center' }}>
          {actions}
          {primaryAction}
          {more}
        </div>
      </div>
      {children}
    </div>
  );
}
