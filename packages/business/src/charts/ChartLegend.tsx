import type { ChartTheme } from './theme';
export function ChartLegend({
  series,
  theme,
}: {
  series: string[];
  theme?: ChartTheme;
}) {
  return (
    <div className="ds-chart-legend">
      {series.map((name, index) => (
        <span key={name}>
          <i
            style={{ background: theme?.palette[index % 8] }}
            aria-hidden="true"
          />
          {name}
        </span>
      ))}
    </div>
  );
}
