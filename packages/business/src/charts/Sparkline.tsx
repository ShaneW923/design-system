import { useMemo, type CSSProperties } from 'react';
import { Empty } from '@ds/react-arco';
import type { ISpec } from '@visactor/vchart';
import { ChartRenderer } from './ChartRenderer';
import { useChartTheme } from './theme';
export function Sparkline({
  values,
  label,
  compact,
  className,
  style,
}: {
  values: number[];
  label: string;
  compact?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const theme = useChartTheme();
  const summary = `${label}：${values.join('、')}`;
  const spec = useMemo(
    () =>
      ({
        type: 'line',
        data: {
          id: 'data',
          values: values.map((value, index) => ({ index, value })),
        },
        xField: 'index',
        yField: 'value',
        axes: [
          { orient: 'bottom', visible: false },
          { orient: 'left', visible: false },
        ],
        legends: { visible: false },
        point: { visible: false },
        animation: false,
        padding: 4,
        color: theme?.palette,
        line: { style: { lineWidth: 2 } },
      }) as ISpec,
    [values, theme],
  );
  return values.length ? (
    <div className={`ds-chart-sparkline ${className ?? ''}`} style={style}>
      <ChartRenderer
        spec={spec}
        theme={theme}
        label={summary}
        height={compact ? 20 : 56}
      />
      {!compact && (
        <span className="ds-text-body-small ds-wb-muted ds-wb-number">
          最低 {Math.min(...values)} · 最高 {Math.max(...values)}
        </span>
      )}
    </div>
  ) : (
    <div className={className} style={style}>
      <Empty description="暂无趋势" />
    </div>
  );
}
