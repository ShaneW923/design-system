import type { CSSProperties, ReactNode } from 'react';
import { Tooltip } from '@ds/react-arco';
import { IconQuestionCircle } from '@ds/react-arco/icon';

export function FieldLabel({
  children,
  help,
  className,
  style,
}: {
  children: ReactNode;
  help: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 6, ...style }}
    >
      {children}
      <Tooltip content={help}>
        <span
          tabIndex={0}
          aria-label={help}
          style={{
            display: 'inline-flex',
            color: 'var(--ds-color-icon-medium)',
            fontSize: 14,
          }}
        >
          <IconQuestionCircle />
        </span>
      </Tooltip>
    </span>
  );
}
