import { useMemo, useState, type CSSProperties } from 'react';
import { Button } from '@ds/react-arco';
import { PageContainer } from '../blocks/PageContainer';
import { WorkbenchGrid } from '../workbench/blocks/WorkbenchGrid';
import { MetricCard } from '../workbench/blocks/MetricCard';
import { TrendChart } from '../charts/TrendChart';
import { DonutChart } from '../charts/DonutChart';
import { BarChart } from '../charts/BarChart';
import { FunnelChart } from '../charts/FunnelChart';
import { HeatmapChart } from '../charts/HeatmapChart';
import { GaugeChart } from '../charts/GaugeChart';
import { DashboardFilter } from './blocks/DashboardFilter';
import { DashboardCardState } from './blocks/DashboardCardState';
import { StatisticsHelp } from './blocks/StatisticsHelp';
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
export interface DataOverviewPageProps extends DashboardPageProps {
  onAnalysis?: (metric: string, query: string) => void;
  failFirstCard?: string;
  className?: string;
  style?: CSSProperties;
}
export function DataOverviewPage(props: DataOverviewPageProps) {
  const { value, metric, change, selectMetric } = useDashboardValue(props);
  const [refresh, setRefresh] = useState(0);
  const query = dashboardQuery(value, metric);
  const data = useMemo(() => dashboardData(value, metric), [query]);
  // 被点击的图表不按自己的联动条件过滤：保留全部类别，只把其余类别变淡。
  const linked = (dimension: 'department' | 'project') =>
    value.filters?.find((f) => f.dimension === dimension)?.value;
  const source = useMemo(() => {
    const without = (dimension: 'department' | 'project') =>
      dashboardData(
        {
          ...value,
          filters: value.filters?.filter((f) => f.dimension !== dimension),
        },
        metric,
      );
    return {
      departments: without('department').departments,
      stacked: without('project').stacked,
    };
  }, [query]);
  const selected = metrics.find((m) => m.key === metric) ?? metrics[1];
  const trendSummary =
    `${selected.label}趋势；本期实线，${data.compareName}虚线，` +
    `单位：${selected.unit}`;
  const clear = () =>
    change({
      ...value,
      department: undefined,
      project: undefined,
      filters: [],
    });
  const filtered = Boolean(
    value.department || value.project || value.filters?.length,
  );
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
      onClear={filtered ? clear : undefined}
    >
      {render}
    </DashboardCardState>
  );
  const help = (title: string, note: string) => (
    <StatisticsHelp note={note}>{title}</StatisticsHelp>
  );
  return (
    <PageContainer
      title="数据概览"
      className={`ds-dashboard-page ${props.className ?? ''}`}
      style={props.style}
    >
      <DashboardFilter
        value={value}
        onChange={change}
        onRefresh={() => setRefresh((n) => n + 1)}
        updatedAt={
          refresh
            ? `12-09 10:${String(30 + refresh).padStart(2, '0')}`
            : undefined
        }
        onExport={() =>
          exportDashboardCsv([
            ['指标', '数值', '单位'],
            ...metrics.map((m, i) => [m.label, data.values[i], m.unit]),
          ])
        }
      />
      <div className="ds-dashboard-metrics">
        {metrics.map(({ key: metricKey, ...m }, i) =>
          state(metricKey, (status, retry) => (
            <MetricCard
              {...m}
              value={data.values[i]}
              comparison={value.compare === 'year' ? '同比' : '环比'}
              trend={data.rows.length ? data.changes[i] : undefined}
              selectable
              selected={metric === metricKey}
              onSelect={() => selectMetric(metricKey)}
              tooltip={`${m.label}按当前时间范围与维度汇总，示例数据`}
              target={metricKey === 'ontime' ? 95 : undefined}
              state={status}
              onRetry={retry}
            />
          )),
        )}
      </div>
      <WorkbenchGrid
        items={[
          {
            key: 'trend',
            span: 8,
            content: state('trend', (status, retry) => (
              <TrendChart
                title={help(
                  `${selected.label}趋势`,
                  '本期与对比期按相同日期位置对齐，虚线为对比期',
                )}
                summary={trendSummary}
                data={data.trend}
                comparisonSeries={data.compareName}
                state={status}
                onRetry={retry}
                extra={
                  <Button
                    type="text"
                    size="small"
                    onClick={() => props.onAnalysis?.(metric, query)}
                    disabled={!props.onAnalysis}
                  >
                    查看分析
                  </Button>
                }
              />
            )),
          },
          {
            key: 'gauge',
            span: 4,
            content: state('gauge', (status, retry) => (
              <GaugeChart
                title="季度目标完成率"
                value={data.quarter.value}
                target={data.quarter.target}
                state={status}
                onRetry={retry}
              />
            )),
          },
          {
            key: 'funnel',
            span: 6,
            content: state('funnel', (status, retry) => (
              <FunnelChart
                title={help(
                  '任务流转',
                  '同一任务批次各步骤的数量，转化率以相邻步骤为分母',
                )}
                data={data.funnel}
                state={status}
                onRetry={retry}
              />
            )),
          },
          {
            key: 'departments',
            span: 6,
            content: state('departments', (status, retry) => (
              <DonutChart
                title="部门构成"
                data={source.departments}
                activeCategory={linked('department')}
                state={status}
                onRetry={retry}
                onCategorySelect={(category) =>
                  change(toggleDashboardFilter(value, 'department', category))
                }
              />
            )),
          },
          {
            key: 'heat',
            span: 6,
            content: state('heat', (status, retry) => (
              <HeatmapChart
                title="任务活跃度"
                data={data.heat}
                state={status}
                onRetry={retry}
              />
            )),
          },
          {
            key: 'stacked',
            span: 6,
            content: state('stacked', (status, retry) => (
              <BarChart
                title="各项目任务状态"
                data={source.stacked}
                activeCategory={linked('project')}
                stacked
                state={status}
                onRetry={retry}
                onCategorySelect={(category) =>
                  change(toggleDashboardFilter(value, 'project', category))
                }
              />
            )),
          },
        ]}
      />
      {state('details', () => (
        <DataTableCard
          comparison={value.compare === 'year' ? '同比' : '环比'}
          rows={data.rows}
        />
      ))}
    </PageContainer>
  );
}
