import type { CSSProperties, ReactNode } from 'react';
import { Card } from '@ds/react-arco';

export function TableCard({ children, className, style }: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Card bordered={false} className={className} style={{ minWidth: 0, ...style }}>
      {children}
    </Card>
  );
}
