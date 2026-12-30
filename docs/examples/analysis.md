# 指标分析案例代码

完整代码共 4 个文件，入口是 `dashboard/MetricAnalysisPage.tsx`。用法、交互和边界数据见[指标分析](../usage/pattern/analysis.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { MetricAnalysisPage } from './examples/dashboard/MetricAnalysisPage';
```

## dashboard/MetricAnalysisPage.tsx

```tsx
import { useMemo, useState, type CSSProperties } from 'react';
import { Select } from '@ds/react-arco';
import {
  BarChart,
  DashboardCardState,
  DashboardFilter,
  DataTableCard,
  exportCsv,
  PageContainer,
  RankList,
  toggleDashboardFilter,
  TrendChart,
  WorkbenchCard,
  WorkbenchGrid,
} from '@ds/business';
import {
  useDashboardValue,
  type DashboardPageProps,
} from './useDashboardValue';
import {
  dashboardData,
  dashboardDimensions,
  tableViews,
  dashboardQuery,
  metrics,
} from './model';
import './dashboard.css';
export interface MetricAnalysisPageProps extends DashboardPageProps {
  onBack?: () => void;
  className?: string;
  style?: CSSProperties;
  failFirstCard?: string;
}
export function MetricAnalysisPage(props: MetricAnalysisPageProps) {
  const { value, metric, change, selectMetric } = useDashboardValue(props),
    [refresh, setRefresh] = useState(0);
  const query = dashboardQuery(value, metric),
    data = useMemo(() => dashboardData(value, metric), [query]);
  const selected = metrics.find((m) => m.key === metric) ?? metrics[1];
  const projectFilter = value.filters?.find(
    (f) => f.dimension === 'project',
  )?.value;
  // 项目拆分图不按自己的联动条件过滤，保留全部项目并按数值降序。
  const projectRows = useMemo(
    () =>
      dashboardData(
        {
          ...value,
          filters: value.filters?.filter((f) => f.dimension !== 'project'),
        },
        metric,
      ).projects,
    [query],
  );
  const breakdown = projectRows.map((r, i) => ({
    ...r,
    series: selected.label,
    value:
      metric === 'tasks'
        ? r.value
        : metric === 'ontime'
          ? 86 + i * 2
          : metric === 'duration'
            ? 4.2 + i / 10
            : metric === 'overdue'
              ? 8 + i
              : metric === 'projects'
                ? 3 + i
                : data.rows.filter((row) => row.project === r.category).length *
                  4,
  }));
  breakdown.sort((a, b) => b.value - a.value);
  const state = (
    key: string,
    render: Parameters<typeof DashboardCardState>[0]['children'],
  ) => (
    <DashboardCardState
      key={key}
      title={
        metrics.find((m) => m.key === key)?.label ??
        (
          {
            trend: `${selected.label}趋势`,
            gauge: '季度目标完成率',
            funnel: '任务流转',
            departments: '部门构成',
            heat: '任务活跃度',
            stacked: '各项目任务状态',
            details: '任务明细',
            breakdown: '项目维度拆分',
            ranks: '完成任务最多的项目',
          } as Record<string, string>
        )[key]
      }
      revision={`${query}-${refresh}`}
      failFirst={props.failFirstCard === key}
      empty={!data.rows.length}
      onClear={
        Object.values(value.conditions ?? {}).some(Boolean) || value.filters?.length
          ? () =>
              change({
                ...value,
                conditions: {},
                filters: [],
              })
          : undefined
      }
    >
      {render}
    </DashboardCardState>
  );
  return (
    <PageContainer
      title="指标分析"
      className={`ds-dashboard-page ${props.className ?? ''}`}
      style={props.style}
      onBack={props.onBack}
      actions={
        <>
          <Select
            aria-label="分析指标"
            style={{ width: 180 }}
            value={metric}
            onChange={selectMetric}
            options={metrics.map((m) => ({ value: m.key, label: m.label }))}
          />
        </>
      }
    >
      <p className="ds-dashboard-description">
        {selected.label}：按当前时间与维度比较变化，辅助查看任务量与主要项目。
      </p>
      <DashboardFilter
        dimensions={dashboardDimensions}
        value={value}
        onChange={change}
        updatedAt="12-09 10:30"
        onRefresh={() => setRefresh((n) => n + 1)}
        onExport={() =>
          exportCsv(
            [
              ['日期', '系列', selected.label],
              ...data.trend.map((r) => [r.category, r.series, r.value]),
            ],
            'metric-analysis',
          )
        }
      />
      {state('trend', (status, retry) => (
        <TrendChart
          title={`${selected.label}趋势`}
          data={data.trend}
          summary={`${selected.label}，本期实线、${data.compareName}虚线；单位：${selected.unit}`}
          comparisonSeries={data.compareName}
          height={320}
          state={status}
          onRetry={retry}
        />
      ))}
      <div style={{ marginTop: 'var(--ds-space-16)' }}>
        <WorkbenchGrid
          items={[
            {
              key: 'breakdown',
              span: 8,
              content: state('breakdown', (status, retry) => (
                <BarChart
                  title={`项目维度：${selected.label}`}
                  data={breakdown}
                  activeCategory={projectFilter}
                  horizontal
                  state={status}
                  onRetry={retry}
                  onCategorySelect={(category) =>
                    change(toggleDashboardFilter(value, 'project', category))
                  }
                />
              )),
            },
            {
              key: 'ranks',
              span: 4,
              content: state('ranks', (status, retry) => (
                <WorkbenchCard
                  title="完成任务最多的项目"
                  subtitle="按本期完成任务量排序"
                  state={status}
                  onRetry={retry}
                >
                  <RankList
                    avatar={false}
                    items={[...data.projects]
                      .sort((a, b) => b.value - a.value)
                      .map((r) => ({
                        id: r.category,
                        name: r.category,
                        value: r.value,
                      }))}
                  />
                </WorkbenchCard>
              )),
            },
          ]}
        />
      </div>
      {state('details', () => (
        <DataTableCard
          comparison={value.compare === 'year' ? '同比' : '环比'}
          title="辅助明细：完成任务"
          views={tableViews(data.rows)}
          valueLabel="完成任务"
          unit="项"
          fileName="dashboard-details"
        />
      ))}
    </PageContainer>
  );
}
```

## dashboard/useDashboardValue.ts

```ts
import { useEffect, useState } from 'react';
import { type DashboardValue, defaultDashboard } from '@ds/business';
import { dashboardQuery, readDashboard } from './model';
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
```

## dashboard/model.ts

```ts
/** 数据概览示例的维度、指标和数据，按筛选条件确定性生成。 */
import {
  type DashboardDimension,
  type DashboardValue,
  type DataTableRow,
  type DataTableView,
} from '@ds/business';
export const departments = ['研发', '设计', '产品', '运营'];
export const projects = ['协作流程', '资料中心', '任务追踪', '成员服务'];
export const dashboardDimensions: DashboardDimension[] = [
  { key: 'department', label: '部门', options: departments },
  { key: 'project', label: '项目', options: projects },
];
export const metrics = [
  { key: 'projects', label: '进行中项目', unit: '个' },
  { key: 'tasks', label: '本期完成任务', unit: '项' },
  { key: 'ontime', label: '按期完成率', unit: '%' },
  {
    key: 'duration',
    label: '平均处理时长',
    unit: '小时',
    positive: 'down' as const,
  },
  { key: 'overdue', label: '逾期任务', unit: '项', positive: 'down' as const },
  { key: 'members', label: '活跃成员', unit: '人' },
];
export type MetricKey = (typeof metrics)[number]['key'];
export function readDashboard(query: string): {
  value: DashboardValue;
  metric: string;
} {
  const p = new URLSearchParams(query.replace(/^.*\?/, ''));
  const ranges = ['today', '7d', '30d', 'quarter', 'custom'];
  const range = ranges.includes(p.get('range') ?? '')
    ? (p.get('range') as DashboardValue['range'])
    : '7d';
  const date = (key: string) =>
    /^\d{4}-\d{2}-\d{2}$/.test(p.get(key) ?? '') &&
    Number.isFinite(Date.parse(p.get(key)!))
      ? p.get(key)!
      : undefined;
  const filters: NonNullable<DashboardValue['filters']> = [];
  for (const dimension of ['department', 'project'] as const) {
    const value = p.get(`filter_${dimension}`);
    if (
      value &&
      (dimension === 'department' ? departments : projects).includes(value)
    )
      filters.push({ dimension, value });
  }
  return {
    value: {
      range,
      from: date('from'),
      to: date('to'),
      conditions: Object.fromEntries(
        dashboardDimensions
          .filter(({ key, options }) => options.includes(p.get(key) ?? ''))
          .map(({ key }) => [key, p.get(key)!]),
      ),
      compare: p.get('compare') === 'year' ? 'year' : 'previous',
      filters,
    },
    metric: metrics.some((m) => m.key === p.get('metric'))
      ? p.get('metric')!
      : 'tasks',
  };
}
export function dashboardQuery(value: DashboardValue, metric = 'tasks') {
  const p = new URLSearchParams({
    range: value.range,
    compare: value.compare,
    metric,
  });
  for (const key of ['from', 'to'] as const) if (value[key]) p.set(key, value[key]!);
  for (const { key } of dashboardDimensions)
    if (value.conditions?.[key]) p.set(key, value.conditions[key]!);
  for (const item of value.filters ?? [])
    p.set(`filter_${item.dimension}`, item.value);
  return p.toString();
}
export interface DataRow extends DataTableRow {
  department: string;
  project: string;
}
const seed = (s: string) =>
  [...s].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 997, 17);
export function dashboardData(value: DashboardValue, metric: string) {
  const dateSeed = seed(`${value.from ?? ''}${value.to ?? ''}`) % 9;
  const period =
    value.range === 'today'
      ? 1
      : value.range === '7d'
        ? 7
        : value.range === '30d'
          ? 30
          : value.range === 'quarter'
            ? 90
            : Math.max(
                1,
                Math.round(
                  (Date.parse(value.to ?? '2026-12-09') -
                    Date.parse(value.from ?? '2026-12-01')) /
                    86400000,
                ) + 1,
              );
  const rows = Array.from({ length: 24 }, (_, i) => ({
    id: `D${i + 1}`,
    name: `成员 ${String(i + 1).padStart(2, '0')}`,
    department: departments[i % 4],
    project: projects[Math.floor(i / 4) % 4],
    value: Math.round((9 + ((i * 7 + dateSeed) % 17)) * period),
    trend:
      (((i * 7 + period) % 25) - 12) * (value.compare === 'year' ? 1.5 : 1),
    values: Array.from({ length: 7 }, (_, n) =>
      Math.round(((8 + ((i * 7 + n * 3) % 20)) * period) / 7),
    ),
  })).filter(
    (row) =>
      dashboardDimensions.every(({ key }) => {
        const picked = value.conditions?.[key];
        return !picked || row[key as 'department' | 'project'] === picked;
      }) &&
      (value.filters ?? []).every(
        (f) => row[f.dimension as 'department' | 'project'] === f.value,
      ),
  );
  const total = rows.reduce((s, r) => s + r.value, 0);
  const by = (dimension: 'department' | 'project') =>
    (dimension === 'department' ? departments : projects)
      .map((name) => ({
        category: name,
        series: '完成任务',
        value: rows
          .filter((r) => r[dimension] === name)
          .reduce((s, r) => s + r.value, 0),
      }))
      .filter((r) => r.value > 0);
  const factor = Math.max(1, rows.length);
  const values = [
    new Set(rows.map((r) => r.project)).size,
    total,
    rows.length ? 86 + (period % 10) : 0,
    rows.length ? +(4.2 + (factor % 7) / 10).toFixed(1) : 0,
    rows.length ? Math.round(factor * 0.7) : 0,
    rows.length * 4,
  ];
  const current =
    values[
      Math.max(
        0,
        metrics.findIndex((m) => m.key === metric),
      )
    ];
  const compareName = value.compare === 'year' ? '去年同期' : '上一周期';
  const count = Math.min(7, period);
  const weights = Array.from(
    { length: count },
    (_, i) => 10 + ((i * 7 + period) % 8),
  );
  const sum = weights.reduce((s, n) => s + n, 0);
  const cumulative = metric === 'tasks';
  // 计数类指标取整数；时长、比率保留 1 位小数。
  const digits = metric === 'duration' || metric === 'ontime' ? 1 : 0;
  const fix = (n: number) => +n.toFixed(digits);
  const end = Date.parse(value.to ?? '2026-12-09');
  const trend = weights.map((weight, i) => ({
    category: new Date(
      end -
        (count - 1 - i) * Math.max(1, Math.floor(period / count)) * 86400000,
    )
      .toISOString()
      .slice(5, 10),
    series: '本期',
    value: rows.length
      ? fix(
          cumulative
            ? (current * weight) / sum
            : Math.min(
                metric === 'ontime' ? 100 : Infinity,
                (current * weight) / (sum / count),
              ),
        )
      : 0,
  }));
  const changes = [8, 9, 10, -11, -12, 13].map((n) =>
    value.compare === 'year' ? n * 1.5 : n,
  );
  const change =
    changes[
      Math.max(
        0,
        metrics.findIndex((m) => m.key === metric),
      )
    ];
  return {
    rows,
    total,
    values,
    changes,
    quarter: {
      value: Math.round((total / period) * 70),
      target: Math.round((total / period) * 90),
    },
    departments: by('department'),
    projects: by('project'),
    trend: rows.length
      ? [
          ...trend,
          ...trend.map((r, i) => ({
            ...r,
            series: compareName,
            value: fix(r.value / (1 + change / 100)),
          })),
        ]
      : [],
    compareName,
    funnel: rows.length
      ? ['创建', '分配', '进行中', '完成', '验收'].map((category, i) => ({
          category,
          series: '任务流转',
          value: Math.round(total * [1.5, 1.35, 1.2, 1, 0.86][i]),
        }))
      : [],
    heat: rows.length
      ? ['周一', '周二', '周三', '周四', '周五', '周六', '周日'].flatMap(
          (category, i) =>
            ['09:00', '11:00', '14:00', '16:00'].map((series, n) => ({
              category,
              series,
              // 工作日活跃、周末明显偏低，更接近 B 端团队的真实分布。
              value: Math.round(
                (18 + ((i * 13 + n * 7 + factor) % 41)) * (i >= 5 ? 0.25 : 1),
              ),
            })),
        )
      : [],
    stacked: rows.length
      ? by('project').flatMap((r) =>
          ['未开始', '进行中', '已完成'].map((series, i) => ({
            category: r.category,
            series,
            value: Math.round(r.value * [0.15, 0.25, 0.6][i]),
          })),
        )
      : [],
  };
}
function aggregateRows(rows: DataRow[], key: 'department' | 'project'): DataRow[] {
  return [...new Set(rows.map((r) => r[key]))].map((name) => {
    const list = rows.filter((r) => r[key] === name),
      first = list[0];
    return {
      ...first,
      id: name,
      name,
      value: list.reduce((s, r) => s + r.value, 0),
      trend: +(list.reduce((s, r) => s + r.trend, 0) / list.length).toFixed(1),
      values: first.values.map((_, i) =>
        list.reduce((s, r) => s + r.values[i], 0),
      ),
    };
  });
}
/** 明细表的三种维度；真实项目里各维度的数据由接口返回 */
export const tableViews = (rows: DataRow[]): DataTableView[] => [
  { key: 'department', label: '部门', rows: aggregateRows(rows, 'department') },
  { key: 'project', label: '项目', rows: aggregateRows(rows, 'project') },
  { key: 'member', label: '成员', rows, person: true },
];
```

## dashboard/dashboard.css

```css
.ds-dashboard-page {
  flex-shrink: 0;
}
.ds-dashboard-metrics {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: var(--ds-space-16);
  margin-bottom: var(--ds-space-16);
}
.ds-dashboard-description {
  margin: 0 0 var(--ds-space-16);
  color: var(--ds-color-text-medium);
}
@media (max-width: 1199px) {
  .ds-dashboard-metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (max-width: 767px) {
  .ds-dashboard-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.ds-dashboard-metrics > .ds-dashboard-card-state {
  display: flex;
}
.ds-dashboard-metrics .ds-wb-card {
  height: 100%;
  box-sizing: border-box;
}
```
