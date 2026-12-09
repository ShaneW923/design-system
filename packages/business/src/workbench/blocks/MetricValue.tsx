import type { ReactNode } from 'react';
import { IconArrowRise, IconArrowFall } from '@ds/react-arco/icon';
export interface MetricValueProps {
  label: string;
  value: ReactNode;
  unit?: string;
  trend?: number;
  /** 哪个方向是好的：默认上升好；逾期、成本等指标传 down，下降显示为绿色。 */
  positive?: 'up' | 'down';
  comparison?: string;
  size?: 'small' | 'medium' | 'large';
}
export function MetricValue({
  label,
  value,
  unit,
  trend,
  positive = 'up',
  comparison,
  size = 'large',
}: MetricValueProps) {
  const good = trend !== undefined && (positive === 'up' ? trend > 0 : trend < 0);
  return (
    <div className={`ds-wb-metric ds-wb-metric-${size}`}>
      <div className="ds-wb-metric-label">{label}</div>
      <div className="ds-wb-metric-value">
        {value}
        {unit && <span className="ds-wb-unit"> {unit}</span>}
      </div>
      {(comparison || trend !== undefined) && (
        <div className="ds-wb-comparison">
          {comparison && <span className="ds-wb-muted">{comparison}</span>}
          {trend !== undefined && (
            <span
              className={
                trend === 0 ? 'ds-wb-muted' : good ? 'ds-list-rise' : 'ds-list-fall'
              }
            >
              {trend > 0 && <IconArrowRise />}
              {trend < 0 && <IconArrowFall />}
              {trend === 0 ? '持平' : `${trend > 0 ? '上升' : '下降'} ${Math.abs(trend)}%`}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
