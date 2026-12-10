import type { ISpec } from '@visactor/vchart';
import { ChartCard, type ChartCardProps } from './ChartCard';
import { ChartRenderer } from './ChartRenderer';
import { useChartTheme } from './theme';
export function HeatmapChart({
  data,
  ...props
}: Omit<ChartCardProps, 'summary'>) {
  const theme = useChartTheme();
  const min = Math.min(0, ...data.map((r) => r.value));
  const max = Math.max(0, ...data.map((r) => r.value));
  const summary = `${props.title}，活跃任务最低 ${min}、最高 ${max}；颜色越强表示越多`;
  const spec = {
    type: 'heatmap',
    data: { id: 'data', values: data },
    xField: 'category',
    yField: 'series',
    valueField: 'value',
    animation: false,
    color: {
      type: 'linear',
      domain: [min, max || 1],
      range: theme?.sequential,
    },
    cell: {
      style: {
        fill: { field: 'value', scale: 'color' },
        stroke: theme?.background,
        lineWidth: 2,
      },
    },
    axes: [
      { orient: 'bottom', type: 'band', bandPadding: 0 },
      { orient: 'left', type: 'band', bandPadding: 0 },
    ],
    legends: { visible: false },
    padding: { top: 8, right: 4, bottom: 4, left: 4 },
    tooltip: { visible: true },
  } as ISpec;
  return (
    <ChartCard {...props} data={data} summary={summary}>
      <ChartRenderer spec={spec} theme={theme} label={summary} height={240} />
      <div
        className="ds-dashboard-heat-legend"
        aria-label={`低值 ${min} 至高值 ${max}`}
      >
        <span>低 {min}</span>
        {theme?.sequential.map((color, i) => (
          <i key={i} style={{ background: color }} aria-hidden="true" />
        ))}
        <span>高 {max}</span>
      </div>
    </ChartCard>
  );
}
