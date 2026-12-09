import type { ReactNode } from 'react';
import { Badge } from '@ds/react-arco';
export function ShellBadge({
  count = 0,
  children,
}: {
  count?: number;
  children?: ReactNode;
}) {
  return (
    <Badge
      count={count}
      maxCount={99}
      offset={children ? [8, -6] : undefined}
      dotStyle={{
        background:
          'linear-gradient(var(--ds-color-fill-selected), ' +
          'var(--ds-color-fill-selected)), var(--ds-color-background-primary)',
        color: 'var(--ds-color-text-selected)',
        fontSize: 12,
      }}
    >
      {children}
    </Badge>
  );
}
