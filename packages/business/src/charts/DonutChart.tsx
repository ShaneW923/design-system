import { useMemo } from 'react';
import type { ISpec } from '@visactor/vchart';
import { ChartCard, type ChartCardProps } from './ChartCard';
import { ChartRenderer } from './ChartRenderer';
import { useSeriesOrder } from './useSeriesOrder';
import { useChartTheme } from './theme';
export function DonutChart({
  data,
  ...props
}: Omit<ChartCardProps, 'summary'>) {
  const theme = useChartTheme();
  const series = useSeriesOrder(data.map((row) => row.category));
  const total = data.reduce((sum, row) => sum + row.value, 0);
  const summary = `${props.title ?? '占比'}，总数 ${total}，共 ${data.length} 类`;
  const spec = useMemo(
    () =>
      ({
        type: 'pie',
        data: { id: 'data', values: data },
        valueField: 'value',
        categoryField: 'category',
        outerRadius: 0.88,
        innerRadius: 0.7,
        animation: false,
        padding: 0,
        color: {
          type: 'ordinal',
          domain: series,
          range: theme?.palette,
        },
        pie: {
          style: {
            fillOpacity: (row: Record<string, unknown>) =>
              !props.activeCategory || row.category === props.activeCategory
                ? 1
                : 0.25,
          },
        },
        legends: { visible: false },
        label: { visible: false },
      }) as ISpec,
    [data, theme, props.activeCategory],
  );
  return (
    <ChartCard {...props} data={data} summary={summary}>
      <div className="ds-chart-donut-layout">
        <div className="ds-chart-donut">
          <ChartRenderer
            onDatumClick={(row) =>
              props.onCategorySelect?.(String(row.category))
            }
            spec={spec}
            theme={theme}
            label={summary}
            height={200}
          />
          <div className="ds-chart-total">
            <span className="ds-wb-muted">总数</span>
            <strong>{total}</strong>
          </div>
        </div>
        <ul className="ds-chart-donut-legend">
          {data.map((row) => (
            <li
              key={row.category}
              className={
                props.activeCategory && row.category !== props.activeCategory
                  ? 'is-inactive'
                  : undefined
              }
            >
              <i
                style={{
                  background: theme?.palette[series.indexOf(row.category) % 8],
                }}
                aria-hidden="true"
              />
              <span>{row.category}</span>
              <strong className="ds-wb-number">{row.value}</strong>
              <span className="ds-wb-muted ds-wb-number">
                {total ? ((row.value / total) * 100).toFixed(1) : '0.0'}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </ChartCard>
  );
}
