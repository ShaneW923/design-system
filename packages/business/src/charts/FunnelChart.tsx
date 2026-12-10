import type { ISpec } from '@visactor/vchart';
import { ChartCard, type ChartCardProps } from './ChartCard';
import { ChartRenderer } from './ChartRenderer';
import { useChartTheme } from './theme';
export function FunnelChart({
  data,
  ...props
}: Omit<ChartCardProps, 'summary'>) {
  const theme = useChartTheme();
  const rate = (a: number, b: number) =>
    b ? `${((a / b) * 100).toFixed(1)}%` : '—';
  const title = typeof props.title === 'string' ? props.title : '任务流转';
  const totalRate = rate(data.at(-1)?.value ?? 0, data[0]?.value ?? 0);
  const summary = `${title}，总转化率 ${totalRate}`;
  const spec = {
    type: 'bar',
    direction: 'horizontal',
    data: { id: 'data', values: data },
    xField: 'value',
    yField: 'category',
    animation: false,
    color: [theme?.palette[0]],
    legends: { visible: false },
    axes: [{ orient: 'left' }, { orient: 'bottom' }],
    padding: { top: 12, right: 36, bottom: 4, left: 4 },
    label: {
      visible: true,
      position: 'outside',
      style: {
        fill: theme?.text,
        fontSize: 12,
        fontFamily: theme?.numeric,
      },
    },
  } as ISpec;
  return (
    <ChartCard {...props} data={data} summary={summary}>
      <ChartRenderer spec={spec} theme={theme} label={summary} height={240} />
      <ol className="ds-dashboard-conversion">
        {data.map((row, i) => (
          <li key={row.category}>
            <span>{row.category}</span>
            <strong>{row.value.toLocaleString('zh-CN')}</strong>
            <span className="ds-wb-muted">
              {i
                ? `较上一步 ${rate(row.value, data[i - 1].value)}`
                : '起始步骤'}
            </span>
          </li>
        ))}
      </ol>
    </ChartCard>
  );
}
