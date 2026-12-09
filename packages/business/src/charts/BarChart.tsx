import { useMemo } from 'react';
import type { ISpec } from '@visactor/vchart';
import { ChartCard, type ChartCardProps } from './ChartCard';
import { ChartRenderer } from './ChartRenderer';
import { ChartLegend } from './ChartLegend';
import { useSeriesOrder } from './useSeriesOrder';
import { useChartTheme } from './theme';
export interface BarChartProps extends Omit<ChartCardProps, 'summary'> {
  horizontal?: boolean;
  height?: number;
  summary?: string;
}
export function BarChart({
  data,
  horizontal,
  height,
  summary,
  ...props
}: BarChartProps) {
  const theme = useChartTheme();
  const series = useSeriesOrder(data.map((row) => row.series));
  const categoryCount = new Set(data.map((row) => row.category)).size;
  const description =
    summary ??
    `${props.title ?? '类别对比'}，共 ${categoryCount} 类、${series.length} 个系列`;
  const spec = useMemo(
    () =>
      ({
        type: 'bar',
        data: { id: 'data', values: data },
        direction: horizontal ? 'horizontal' : 'vertical',
        xField: horizontal ? 'value' : ['category', 'series'],
        yField: horizontal ? ['category', 'series'] : 'value',
        seriesField: 'series',
        animation: false,
        color: { type: 'ordinal', domain: series, range: theme?.palette },
        // 数值轴顶部留 15%，最高的柱外标签不会被挤进柱内。
        axes: horizontal
          ? [{ orient: 'bottom', expand: { max: 0.15 } }, { orient: 'left' }]
          : [{ orient: 'bottom' }, { orient: 'left', expand: { max: 0.15 } }],
        legends: { visible: false },
        padding: { top: 24, bottom: 4, left: 4, right: 24 },
        label: {
          visible: true,
          position: 'outside',
          style: {
            fill: theme?.text,
            fontSize: 12,
            fontFamily: theme?.numeric,
          },
        },
      }) as ISpec,
    [data, horizontal, theme],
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
