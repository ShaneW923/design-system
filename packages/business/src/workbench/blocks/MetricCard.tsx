import type { CSSProperties, ReactNode } from 'react';
import { Tooltip } from '@ds/react-arco';
import { IconQuestionCircle } from '@ds/react-arco/icon';
import { WorkbenchCard, type WorkbenchState } from './WorkbenchCard';
import { MetricValue, type MetricValueProps } from './MetricValue';
import { Sparkline } from '../../charts/Sparkline';
export interface MetricCardProps extends MetricValueProps {
  tooltip?: string;
  icon?: ReactNode;
  values?: number[];
  link?: { label?: string; href?: string; onClick?: () => void };
  state?: WorkbenchState;
  onRetry?: () => void;
  className?: string;
  style?: CSSProperties;
}
export function MetricCard({
  tooltip,
  icon,
  values,
  link,
  state,
  onRetry,
  className,
  style,
  ...metric
}: MetricCardProps) {
  return (
    <WorkbenchCard
      state={state}
      onRetry={onRetry}
      className={`ds-wb-metric-card ${className ?? ''}`}
      style={style}
    >
      <div className="ds-wb-metric-top">
        <MetricValue {...metric} />
        {tooltip && (
          <Tooltip content={tooltip}>
            <IconQuestionCircle aria-label={tooltip} />
          </Tooltip>
        )}
        {icon && (
          <span className="ds-wb-icon-tile" aria-hidden="true">
            {icon}
          </span>
        )}
      </div>
      {values && (
        <Sparkline values={values} label={`${metric.label}变化趋势`} />
      )}
      {link &&
        (link.href ? (
          <a className="ds-wb-link" href={link.href} target="_self">
            {link.label ?? '去处理'}
          </a>
        ) : (
          <button type="button" className="ds-wb-link" onClick={link.onClick}>
            {link.label ?? '去处理'}
          </button>
        ))}
    </WorkbenchCard>
  );
}
