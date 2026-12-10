export interface DashboardValue {
  range: 'today' | '7d' | '30d' | 'quarter' | 'custom';
  from?: string;
  to?: string;
  department?: string;
  project?: string;
  compare: 'previous' | 'year';
  filters?: { dimension: 'department' | 'project'; value: string }[];
}
export const defaultDashboard: DashboardValue = {
  range: '7d',
  compare: 'previous',
};
export const departments = ['研发', '设计', '产品', '运营'];
export const projects = ['协作流程', '资料中心', '任务追踪', '成员服务'];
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
      department: departments.includes(p.get('department') ?? '')
        ? p.get('department')!
        : undefined,
      project: projects.includes(p.get('project') ?? '')
        ? p.get('project')!
        : undefined,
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
  for (const key of ['from', 'to', 'department', 'project'] as const)
    if (value[key]) p.set(key, value[key]!);
  for (const item of value.filters ?? [])
    p.set(`filter_${item.dimension}`, item.value);
  return p.toString();
}
export function toggleDashboardFilter(
  value: DashboardValue,
  dimension: 'department' | 'project',
  category: string,
) {
  const filters = value.filters ?? [];
  const exists = filters.some(
    (f) => f.dimension === dimension && f.value === category,
  );
  return {
    ...value,
    filters: [
      ...filters.filter((f) => f.dimension !== dimension),
      ...(!exists ? [{ dimension, value: category }] : []),
    ],
  };
}
export interface DataRow {
  id: string;
  name: string;
  department: string;
  project: string;
  value: number;
  share: number;
  trend: number;
  values: number[];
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
    share: 0,
    trend:
      (((i * 7 + period) % 25) - 12) * (value.compare === 'year' ? 1.5 : 1),
    values: Array.from({ length: 7 }, (_, n) =>
      Math.round(((8 + ((i * 7 + n * 3) % 20)) * period) / 7),
    ),
  })).filter(
    (row) =>
      (!value.department || row.department === value.department) &&
      (!value.project || row.project === value.project) &&
      (value.filters ?? []).every((f) => row[f.dimension] === f.value),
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
    rows: rows.map((r) => ({
      ...r,
      share: total ? (r.value / total) * 100 : 0,
    })),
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
export function aggregateRows(rows: DataRow[], dimension: string): DataRow[] {
  if (dimension === 'member') return rows;
  const key = dimension === 'project' ? 'project' : 'department';
  return [...new Set(rows.map((r) => r[key]))].map((name) => {
    const list = rows.filter((r) => r[key] === name),
      first = list[0];
    return {
      ...first,
      id: name,
      name,
      value: list.reduce((s, r) => s + r.value, 0),
      share: list.reduce((s, r) => s + r.share, 0),
      trend: +(list.reduce((s, r) => s + r.trend, 0) / list.length).toFixed(1),
      values: first.values.map((_, i) =>
        list.reduce((s, r) => s + r.values[i], 0),
      ),
    };
  });
}
