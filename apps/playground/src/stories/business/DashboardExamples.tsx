import { useMemo, useState } from 'react';
import { Button, Message, Spin } from '@ds/react-arco';
import {
  DashboardFilter,
  DashboardCardState,
  DataTableCard,
  MetricCard,
  WorkbenchCard,
  WorkbenchGrid,
  FunnelChart,
  HeatmapChart,
  GaugeChart,
  BarChart,
  DonutChart,
  dashboardData,
  defaultDashboard,
  toggleDashboardFilter,
  type DashboardValue,
} from '@ds/business';
export function FilterExample() {
  const [value, setValue] = useState<DashboardValue>(defaultDashboard);
  return (
    <DashboardFilter
      value={value}
      onChange={setValue}
      onRefresh={() => Message.success('已刷新示例')}
      onExport={() => Message.info('请在整页示例导出当前数据')}
    />
  );
}
export function MetricExample() {
  const [selected, setSelected] = useState('任务');
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))',
        gap: 16,
      }}
    >
      {['任务', '项目'].map((label, i) => (
        <MetricCard
          key={label}
          label={label}
          value={430 + i * 100}
          target={500}
          unit="项"
          selectable
          selected={selected === label}
          onSelect={() => setSelected(label)}
        />
      ))}
    </div>
  );
}
export function NewChartExamples() {
  const data = useMemo(() => dashboardData(defaultDashboard, 'tasks'), []);
  return (
    <WorkbenchGrid
      items={[
        {
          key: 'funnel',
          span: 6,
          content: <FunnelChart title="任务流转" data={data.funnel} />,
        },
        {
          key: 'heat',
          span: 6,
          content: <HeatmapChart title="任务活跃度" data={data.heat} />,
        },
        {
          key: 'gauge',
          span: 4,
          content: (
            <GaugeChart title="季度目标完成率" value={430} target={500} />
          ),
        },
        {
          key: 'stack',
          span: 8,
          content: (
            <BarChart title="项目任务构成" data={data.stacked} stacked />
          ),
        },
        {
          key: 'percent',
          span: 12,
          content: (
            <BarChart title="项目任务构成占比" data={data.stacked} percent />
          ),
        },
      ]}
    />
  );
}
export function DataTableExample() {
  const data = useMemo(() => dashboardData(defaultDashboard, 'tasks'), []);
  return <DataTableCard rows={data.rows} />;
}
export function CardStateExamples() {
  return (
    <WorkbenchGrid
      items={[
        {
          key: 'loading',
          span: 4,
          content: (
            <WorkbenchCard title="加载中">
              <Spin loading delay={300} style={{ width: '100%' }}>
                <div style={{ minHeight: 120 }}>按当前条件更新数据</div>
              </Spin>
            </WorkbenchCard>
          ),
        },
        {
          key: 'empty',
          span: 4,
          content: (
            <DashboardCardState
              revision="empty"
              empty
              onClear={() => Message.info('已清空示例筛选')}
            >
              {() => null}
            </DashboardCardState>
          ),
        },
        {
          key: 'error',
          span: 4,
          content: (
            <DashboardCardState revision="error" failFirst>
              {(state, retry) => (
                <WorkbenchCard title="任务完成量" state={state} onRetry={retry}>
                  <p>已重新加载，完成任务 430 项。</p>
                </WorkbenchCard>
              )}
            </DashboardCardState>
          ),
        },
      ]}
    />
  );
}
export function LinkedExample() {
  const [value, setValue] = useState<DashboardValue>(defaultDashboard);
  const data = useMemo(() => dashboardData(value, 'tasks'), [value]);
  return (
    <>
      <DashboardFilter value={value} onChange={setValue} />
      <DonutChart
        title="部门构成"
        data={data.departments}
        onCategorySelect={(category) =>
          setValue(toggleDashboardFilter(value, 'department', category))
        }
      />
      <Button onClick={() => setValue(defaultDashboard)}>清空联动</Button>
    </>
  );
}
