import { useState } from 'react';
import { Progress, Radio, Table } from '@ds/react-arco';
import {
  IconFolder,
  IconCheckCircle,
  IconClockCircle,
  IconUserGroup,
} from '@ds/react-arco/icon';
import { PageContainer } from '../blocks/PageContainer';
import { Person } from '../blocks/cells/Person';
import { StatusDot } from '../blocks/cells/StatusDot';
import { DetailDrawer } from '../detail/DetailDrawer';
import { BarChart } from '../charts/BarChart';
import { DonutChart } from '../charts/DonutChart';
import { MetricCard } from './blocks/MetricCard';
import { RankList } from './blocks/RankList';
import { WorkbenchCard } from './blocks/WorkbenchCard';
import { WorkbenchGrid, type WorkbenchGridItem } from './blocks/WorkbenchGrid';
import type { WorkbenchPageProps } from './PersonalWorkbenchPage';
import { projectBars, statusData, rankData, projects } from './data';
export function TeamWorkbenchPage({
  empty,
  loading,
  failFirstLoad,
  className,
  style,
}: WorkbenchPageProps) {
  const [range, setRange] = useState(7);
  const [error, setError] = useState(failFirstLoad);
  const [opened, setOpened] = useState<(typeof projects)[number]>();
  // 迷你趋势的末值与卡片数值一致，走向与涨跌一致。
  const metricItems = [
    {
      label: '进行中项目',
      value: 12,
      trend: 8,
      icon: <IconFolder />,
      values: [9, 10, 10, 11, 11, 11, 12],
    },
    {
      label: '本月完成任务',
      value: range === 7 ? 186 : 428,
      trend: 16,
      icon: <IconCheckCircle />,
      values:
        range === 7
          ? [120, 135, 142, 150, 163, 171, 186]
          : [280, 305, 331, 352, 376, 401, 428],
    },
    {
      label: '逾期任务',
      value: 7,
      trend: -12,
      positive: 'down' as const,
      icon: <IconClockCircle />,
      values: [11, 10, 10, 9, 8, 8, 7],
    },
    {
      label: '成员数',
      value: 24,
      trend: 4,
      icon: <IconUserGroup />,
      values: [22, 22, 23, 23, 23, 24, 24],
    },
  ];
  const state = loading ? 'loading' : 'ready';
  const grid: WorkbenchGridItem[] = metricItems.map((item) => ({
    key: item.label,
    span: 3,
    content: (
      <MetricCard
        {...item}
        value={empty ? 0 : item.value}
        state={state}
        comparison={empty ? undefined : '较上期'}
        trend={empty ? undefined : item.trend}
        tooltip={`${item.label}，按当前团队范围统计`}
        values={empty ? undefined : item.values}
      />
    ),
  }));
  grid.push(
    {
      key: 'bar',
      span: 8,
      content: (
        <BarChart
          title="各项目任务完成情况"
          data={empty ? [] : projectBars(range)}
          state={loading ? 'loading' : error ? 'error' : 'ready'}
          onRetry={() => setError(false)}
        />
      ),
    },
    {
      key: 'donut',
      span: 4,
      content: (
        <DonutChart
          title="任务状态占比"
          data={empty ? [] : statusData(range)}
          state={state}
        />
      ),
    },
    {
      key: 'rank',
      span: 4,
      content: (
        <WorkbenchCard title="成员本月完成任务 TOP5" state={state}>
          <RankList items={empty ? [] : rankData} />
        </WorkbenchCard>
      ),
    },
    {
      key: 'projects',
      span: 8,
      content: (
        <WorkbenchCard title="项目进度" state={state}>
          <div className="ds-wb-project-table">
            <Table
              density="compact"
              pagination={false}
              rowKey="id"
              data={empty ? [] : projects}
              columns={[
                {
                  title: '项目',
                  dataIndex: 'name',
                  render: (_: string, row: (typeof projects)[number]) => (
                    <button
                      className="ds-wb-link"
                      onClick={() => setOpened(row)}
                    >
                      {row.name}
                    </button>
                  ),
                },
                {
                  title: '负责人',
                  dataIndex: 'owner',
                  render: (name: string) => <Person name={name} />,
                },
                {
                  title: '状态',
                  dataIndex: 'status',
                  render: (text: string) => (
                    <StatusDot
                      text={text}
                      status={text === '已完成' ? 'success' : 'processing'}
                    />
                  ),
                },
                {
                  title: '进度',
                  dataIndex: 'progress',
                  render: (percent: number) => (
                    <Progress
                      percent={percent}
                      color="var(--ds-color-chart-categorical-1)"
                    />
                  ),
                },
              ]}
            />
          </div>
        </WorkbenchCard>
      ),
    },
  );
  return (
    <PageContainer
      title="团队概览"
      className={`ds-wb-page ${className ?? ''}`}
      style={{ flex: '1 0 auto', ...style }}
      actions={
        <Radio.Group
          type="button"
          size="small"
          value={range}
          onChange={setRange}
          options={[
            { label: '近 7 天', value: 7 },
            { label: '近 30 天', value: 30 },
          ]}
        />
      }
    >
      <WorkbenchGrid items={grid} />
      <DetailDrawer
        visible={Boolean(opened)}
        onClose={() => setOpened(undefined)}
        record={
          opened
            ? {
                id: opened.id,
                title: opened.name,
                fields: [
                  { label: '负责人', value: <Person name={opened.owner} /> },
                  { label: '状态', value: opened.status },
                  { label: '进度', value: `${opened.progress}%` },
                  {
                    label: '说明',
                    value:
                      '项目成员按当前计划推进任务，并在阶段评审前同步进度。',
                  },
                ],
              }
            : undefined
        }
      />
    </PageContainer>
  );
}
