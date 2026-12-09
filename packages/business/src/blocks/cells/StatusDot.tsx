import type { CSSProperties } from 'react';
import { Badge } from '@ds/react-arco';

export function StatusDot({ status = 'processing', text, className, style }: {
  status?: 'default' | 'processing' | 'success' | 'warning' | 'error';
  text: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={className} style={style}>
      <Badge status={status} text={text} />
    </span>
  );
}
