import type { CSSProperties } from 'react';
import { useHashNavigation } from '../shell/useHashNavigation';
import { DataOverviewPage } from './DataOverviewPage';
import { MetricAnalysisPage } from './MetricAnalysisPage';
import { dashboardQuery, readDashboard, type DashboardValue } from './model';
export function DashboardDemo({
  initialPage = 'overview',
  syncHash = true,
  failFirstCard,
  className,
  style,
}: {
  initialPage?: 'overview' | 'analysis';
  syncHash?: boolean;
  failFirstCard?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const { activeKey, navigate } = useHashNavigation(
    `/data/${initialPage}`,
    syncHash,
  );
  const parsed = readDashboard(activeKey),
    path = activeKey.split('?')[0];
  const update = (value: DashboardValue, metric = parsed.metric) =>
    void navigate(`${path}?${dashboardQuery(value, metric)}`);
  const shared = {
    value: parsed.value,
    metric: parsed.metric,
    onChange: update,
    onMetricChange: (metric: string) => update(parsed.value, metric),
    syncUrl: false,
    failFirstCard,
    className,
    style,
  };
  return path === '/data/analysis' ? (
    <MetricAnalysisPage
      {...shared}
      onBack={() =>
        void navigate(
          `/data/overview?${dashboardQuery(parsed.value, parsed.metric)}`,
        )
      }
    />
  ) : (
    <DataOverviewPage
      {...shared}
      onAnalysis={(_, query) => void navigate(`/data/analysis?${query}`)}
    />
  );
}
