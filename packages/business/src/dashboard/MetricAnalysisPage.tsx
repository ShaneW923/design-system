import { useMemo, useState, type CSSProperties } from 'react';
import { Select } from '@ds/react-arco';
import { PageContainer } from '../blocks/PageContainer';
import { WorkbenchGrid } from '../workbench/blocks/WorkbenchGrid';
import { WorkbenchCard } from '../workbench/blocks/WorkbenchCard';
import { RankList } from '../workbench/blocks/RankList';
import { TrendChart } from '../charts/TrendChart';
import { BarChart } from '../charts/BarChart';
import { DashboardFilter } from './blocks/DashboardFilter';
import { DashboardCardState } from './blocks/DashboardCardState';
import { DataTableCard } from './blocks/DataTableCard';
import {
  useDashboardValue,
  type DashboardPageProps,
} from './useDashboardValue';
import {
  dashboardData,
  dashboardQuery,
  metrics,
  toggleDashboardFilter,
} from './model';
import { exportDashboardCsv } from './exportCsv';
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
        value.department || value.project || value.filters?.length
          ? () =>
              change({
                ...value,
                department: undefined,
                project: undefined,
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
        value={value}
        onChange={change}
        onRefresh={() => setRefresh((n) => n + 1)}
        onExport={() =>
          exportDashboardCsv(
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
          rows={data.rows}
        />
      ))}
    </PageContainer>
  );
}
