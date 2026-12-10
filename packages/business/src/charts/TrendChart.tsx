import { useMemo } from 'react';
import type { ISpec } from '@visactor/vchart';
import { ChartCard, type ChartCardProps } from './ChartCard';
import { ChartRenderer } from './ChartRenderer';
import { ChartLegend } from './ChartLegend';
import { useSeriesOrder } from './useSeriesOrder';
import { useChartTheme } from './theme';
export interface TrendChartProps extends Omit<ChartCardProps, 'summary'> {
  area?: boolean;
  comparisonSeries?: string;
  height?: number;
  summary?: string;
}
export function TrendChart({
  data,
  area,
  comparisonSeries,
  height,
  summary,
  ...props
}: TrendChartProps) {
  const theme = useChartTheme();
  const series = useSeriesOrder(data.map((row) => row.series));
  const values = data.map((row) => row.value);
  const description =
    summary ??
    `${props.title ?? '趋势'}，最高 ${Math.max(0, ...values)}，最低 ${values.length ? Math.min(...values) : 0}`;
  const spec = useMemo(
    () =>
      ({
        type: area ? 'area' : 'line',
        data: { id: 'data', values: data },
        xField: 'category',
        yField: 'value',
        seriesField: 'series',
        animation: false,
        color: { type: 'ordinal', domain: series, range: theme?.palette },
        axes: [
          { orient: 'bottom', label: { autoHide: true } },
          { orient: 'left' },
        ],
        legends: { visible: false },
        padding: { top: 24, bottom: 4, left: 4, right: 16 },
        point: { visible: true, style: { size: 5 } },
        line: {
          style: {
            lineDash: (row: Record<string, unknown>) =>
              row.series === comparisonSeries ? [6, 4] : [],
          },
        },
        area: { style: { fillOpacity: 0.12 } },
        label: {
          visible: data.length <= 24,
          style: {
            fill: theme?.text,
            fontSize: 12,
            fontFamily: theme?.numeric,
          },
        },
        tooltip: { visible: true },
      }) as ISpec,
    [data, area, comparisonSeries, theme],
  );
  return (
    <ChartCard {...props} data={data} summary={description}>
      <ChartLegend series={series} theme={theme} />
      <ChartRenderer
        spec={spec}
        theme={theme}
        label={description}
        height={height}
      />
    </ChartCard>
  );
}
