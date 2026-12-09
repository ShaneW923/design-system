import type { CSSProperties } from 'react';
import { WorkbenchCard } from './WorkbenchCard';
import { MetricValue, type MetricValueProps } from './MetricValue';
export function MetricGroup({
  items,
  card = true,
  size = 'large',
  className,
  style,
}: {
  items: MetricValueProps[];
  card?: boolean;
  size?: MetricValueProps['size'];
  className?: string;
  style?: CSSProperties;
}) {
  const group = (
    <div className={`ds-wb-metric-group ${className ?? ''}`} style={style}>
      {items.map((item) => (
        <MetricValue key={item.label} size={size} {...item} />
      ))}
    </div>
  );
  return card ? <WorkbenchCard>{group}</WorkbenchCard> : group;
}
