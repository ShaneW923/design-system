import type { CSSProperties, ReactNode } from 'react';
import { Tooltip } from '@ds/react-arco';
import { IconQuestionCircle } from '@ds/react-arco/icon';
export function StatisticsHelp({
  children,
  note,
  className,
  style,
}: {
  children: ReactNode;
  note: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={`ds-dashboard-title ${className ?? ''}`} style={style}>
      {children}
      <Tooltip content={`统计口径：${note}`}>
        <button
          type="button"
          className="ds-dashboard-info"
          aria-label={`统计口径：${note}`}
        >
          <IconQuestionCircle />
        </button>
      </Tooltip>
    </span>
  );
}
