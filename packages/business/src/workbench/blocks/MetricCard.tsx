import type { CSSProperties, ReactNode } from 'react';
import { Progress, Tooltip } from '@ds/react-arco';
import { IconQuestionCircle } from '@ds/react-arco/icon';
import { WorkbenchCard, type WorkbenchState } from './WorkbenchCard';
import { MetricValue, type MetricValueProps } from './MetricValue';
import { Sparkline } from '../../charts/Sparkline';
export interface MetricCardProps extends MetricValueProps {
  tooltip?: string;
  target?: number;
  selectable?: boolean;
  selected?: boolean;
  onSelect?: () => void;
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
  target,
  selectable,
  selected,
  onSelect,
  icon,
  values,
  link,
  state,
  onRetry,
  className,
  style,
  ...metric
}: MetricCardProps) {
  const percent =
    target && typeof metric.value === 'number'
      ? (metric.value / target) * 100
      : 0;
  const targetView =
    target !== undefined ? (
      <div className="ds-dashboard-target">
        <span>
          目标 {target}
          {metric.unit} ·{' '}
          {metric.unit === '%'
            ? percent >= 100
              ? '已达标'
              : `还差 ${+(target - Number(metric.value)).toFixed(1)} 个百分点`
            : `已完成 ${percent.toFixed(0)}%`}
        </span>
        <Progress
          percent={Math.min(100, percent)}
          size="small"
          showText={false}
          color={
            percent >= 100
              ? 'var(--ds-color-text-success)'
              : 'var(--ds-color-text-link)'
          }
          aria-label={`目标完成 ${percent.toFixed(0)}%`}
        />
      </div>
    ) : null;
  if (selectable)
    return (
      <WorkbenchCard
        state={state}
        onRetry={onRetry}
        className={`ds-wb-metric-card ds-dashboard-selectable ${selected ? 'is-selected' : ''} ${className ?? ''}`}
        style={style}
      >
        <button
          type="button"
          className="ds-dashboard-metric-button"
          aria-pressed={Boolean(selected)}
          onClick={onSelect}
        >
          <MetricValue
            {...metric}
            value={
              typeof metric.value === 'number'
                ? metric.value.toLocaleString('zh-CN')
                : metric.value
            }
          />
          {targetView}
          {values && (
            <Sparkline values={values} label={`${metric.label}变化趋势`} />
          )}
        </button>
        {tooltip && (
          <Tooltip content={`统计口径：${tooltip}`}>
            <button
              type="button"
              className="ds-dashboard-info"
              aria-label={`统计口径：${tooltip}`}
            >
              <IconQuestionCircle />
            </button>
          </Tooltip>
        )}
      </WorkbenchCard>
    );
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
      {targetView}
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
