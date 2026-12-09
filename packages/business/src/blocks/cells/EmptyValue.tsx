import type { CSSProperties } from 'react';

export function EmptyValue({ className, style }: {
  className?: string;
  style?: CSSProperties;
}) {
  return <span className={className} style={style}>-</span>;
}
