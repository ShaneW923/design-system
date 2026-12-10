import { useMemo } from 'react';
import type { ISpec } from '@visactor/vchart';
import { ChartCard, type ChartCardProps } from './ChartCard';
import { ChartRenderer } from './ChartRenderer';
import { ChartLegend } from './ChartLegend';
import { useSeriesOrder } from './useSeriesOrder';
import { useChartTheme } from './theme';
export interface BarChartProps extends Omit<ChartCardProps, 'summary'> {
  horizontal?: boolean;
  stacked?: boolean;
  percent?: boolean;
  height?: number;
  summary?: string;
}
export function BarChart({
  data,
  horizontal,
  stacked,
  percent,
  height,
  summary,
  ...props
}: BarChartProps) {
  const theme = useChartTheme();
  const series = useSeriesOrder(data.map((row) => row.series));
  const displayedSeries = stacked || percent ? series.slice(0, 5) : series;
  const chartData =
    stacked || percent
      ? data.filter((row) => series.slice(0, 5).includes(row.series))
      : data;
  const categoryCount = new Set(data.map((row) => row.category)).size;
  const description =
    summary ??
    `${props.title ?? '类别对比'}，共 ${categoryCount} 类、${series.length} 个系列`;
  const spec = useMemo(
    () =>
      ({
        type: 'bar',
        data: { id: 'data', values: chartData },
        direction: horizontal ? 'horizontal' : 'vertical',
        xField: horizontal
          ? 'value'
          : stacked || percent
            ? 'category'
            : ['category', 'series'],
        yField: horizontal
          ? stacked || percent
            ? 'category'
            : ['category', 'series']
          : 'value',
        stack: Boolean(stacked || percent),
        percent: Boolean(percent),
        seriesField: 'series',
        animation: false,
        color: {
          type: 'ordinal',
          domain: displayedSeries,
          range: theme?.palette,
        },
        // 数值轴顶部留 15%，最高的柱外标签不会被挤进柱内。
        axes: horizontal
          ? [
              {
                orient: 'bottom',
                expand: { max: percent ? 0 : 0.15 },
                max: percent ? 1 : undefined,
                label: percent
                  ? {
                      formatMethod: (v: string) =>
                        `${Math.round(Number(v) * 100)}%`,
                    }
                  : undefined,
              },
              { orient: 'left' },
            ]
          : [
              { orient: 'bottom' },
              {
                orient: 'left',
                expand: { max: percent ? 0 : 0.15 },
                max: percent ? 1 : undefined,
                label: percent
                  ? {
                      formatMethod: (v: string) =>
                        `${Math.round(Number(v) * 100)}%`,
                    }
                  : undefined,
              },
            ],
        bar: {
          style: {
            fillOpacity: (row: Record<string, unknown>) =>
              !props.activeCategory || row.category === props.activeCategory
                ? 1
                : 0.25,
          },
        },
        legends: { visible: false },
        padding: { top: 24, bottom: 4, left: 4, right: 24 },
        label: {
          visible: !stacked && !percent,
          position: 'outside',
          style: {
            fill: theme?.text,
            fontSize: 12,
            fontFamily: theme?.numeric,
          },
        },
      }) as ISpec,
    [data, horizontal, stacked, percent, theme, props.activeCategory],
  );
  return (
    <ChartCard {...props} data={chartData} summary={description}>
      <ChartLegend series={displayedSeries} theme={theme} />
      <ChartRenderer
        onDatumClick={(row) => props.onCategorySelect?.(String(row.category))}
        spec={spec}
        theme={theme}
        label={description}
        height={height}
      />
    </ChartCard>
  );
}
