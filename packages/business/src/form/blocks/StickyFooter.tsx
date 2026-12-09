import type { CSSProperties, ReactNode } from 'react';

export function StickyFooter({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={className}
      style={{
        position: 'sticky',
        bottom: 0,
        background: 'var(--ds-color-background-primary)',
        boxShadow: 'var(--ds-shadow-1-up)',
        padding: '12px 24px',
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 8,
        zIndex: 2,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
