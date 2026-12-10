import { useEffect, useState } from 'react';
import {
  dashboardQuery,
  defaultDashboard,
  readDashboard,
  type DashboardValue,
} from './model';
export interface DashboardPageProps {
  value?: DashboardValue;
  onChange?: (value: DashboardValue) => void;
  metric?: string;
  onMetricChange?: (key: string) => void;
  syncUrl?: boolean;
}
export function useDashboardValue(props: DashboardPageProps) {
  const [local, setLocal] = useState(() =>
    props.syncUrl === false
      ? { value: defaultDashboard, metric: 'tasks' }
      : readDashboard(location.hash),
  );
  useEffect(() => {
    if (props.syncUrl === false || props.value) return;
    const change = () => setLocal(readDashboard(location.hash));
    window.addEventListener('hashchange', change);
    window.addEventListener('popstate', change);
    return () => {
      window.removeEventListener('hashchange', change);
      window.removeEventListener('popstate', change);
    };
  }, [props.syncUrl, props.value]);
  const value = props.value ?? local.value,
    metric = props.metric ?? local.metric;
  const save = (v: DashboardValue, m: string) => {
    setLocal({ value: v, metric: m });
    if (props.syncUrl !== false && !props.value) {
      const path = location.hash.split('?')[0] || '#/data/overview';
      history.replaceState(
        { ...history.state },
        '',
        `${path}?${dashboardQuery(v, m)}`,
      );
    }
  };
  return {
    value,
    metric,
    change: (v: DashboardValue) => {
      save(v, metric);
      props.onChange?.(v);
    },
    selectMetric: (m: string) => {
      save(value, m);
      props.onMetricChange?.(m);
    },
  };
}
