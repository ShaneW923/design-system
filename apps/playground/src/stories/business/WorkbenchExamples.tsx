import { useState } from 'react';
import { Button, Message, Radio, Space } from '@ds/react-arco';
import { IconRefresh, IconSettings, IconFolder } from '@ds/react-arco/icon';
import {
  BarChart,
  DonutChart,
  MetricCard,
  MetricGroup,
  NoticeCard,
  RankList,
  ScheduleCard,
  ShortcutGrid,
  Sparkline,
  TodoList,
  TrendChart,
  UserCard,
  WelcomeBar,
  WorkbenchCard,
  WorkbenchGrid,
  DetailDrawer,
  IconAction,
  ActivityLog,
} from '@ds/business';
import {
  demoToday,
  makeNotices,
  makeSchedules,
  makeTodos,
  projectBars,
  rankData,
  shortcutNames,
  statusData,
  trendData,
} from '../../../../../packages/business/src/workbench/data';
export function CardShellExamples() {
  const [error, setError] = useState(true);
  const [count, setCount] = useState(0);
  return (
    <WorkbenchGrid
      items={[
        {
          key: 'ready',
          span: 6,
          content: (
            <WorkbenchCard
              title="项目动态"
              subtitle={`刚刚更新 · ${count} 次刷新`}
              more={{ onClick: () => Message.info('演示：查看全部项目动态') }}
              extra={
                <>
                  <IconAction
                    label="刷新项目动态"
                    icon={<IconRefresh />}
                    onClick={() => setCount((n) => n + 1)}
                  />
                  <IconAction
                    label="设置项目动态"
                    icon={<IconSettings />}
                    onClick={() => Message.info('演示：项目动态设置')}
                  />
                </>
              }
            >
              <ActivityLog
                items={[
                  {
                    id: '1',
                    time: '2026-12-09 09:30',
                    person: '林一',
                    content: '更新了项目里程碑',
                    type: 'change',
                  },
                  {
                    id: '2',
                    time: '2026-12-09 09:00',
                    person: '周宁',
                    content: '补充了阶段评审说明',
                    type: 'comment',
                  },
                ]}
              />
            </WorkbenchCard>
          ),
        },
        {
          key: 'loading',
          span: 6,
          content: <WorkbenchCard title="加载中" state="loading" />,
        },
        {
          key: 'empty',
          span: 6,
          content: (
            <WorkbenchCard
              title="空内容"
              state="empty"
              emptyText="还没有项目动态"
            />
          ),
        },
        {
          key: 'error',
          span: 6,
          content: (
            <WorkbenchCard
              title="可重试的错误"
              state={error ? 'error' : 'ready'}
              onRetry={() => setError(false)}
            >
              已重新加载，其他卡片不受影响。
            </WorkbenchCard>
          ),
        },
      ]}
    />
  );
}
export function MetricExamples() {
  return (
    <Space direction="vertical" style={{ width: '100%' }} size={16}>
      <WorkbenchGrid
        items={[
          {
            key: 'simple',
            span: 4,
            content: (
              <MetricCard
                label="待办任务"
                value={23}
                unit="项"
                tooltip="分配给我的未完成任务"
                icon={<IconFolder />}
                comparison="较昨日"
                trend={8}
                link={{ onClick: () => Message.info('演示：打开任务中心') }}
              />
            ),
          },
          {
            key: 'spark',
            span: 4,
            content: (
              <MetricCard
                label="本周完成"
                value={128}
                unit="项"
                trend={16}
                comparison="较上周"
                values={[12, 18, 16, 24, 20, 28, 30]}
              />
            ),
          },
          {
            key: 'fall',
            span: 4,
            content: (
              <MetricCard
                label="逾期任务"
                value={7}
                unit="项"
                trend={-12}
                comparison="较上周"
              />
            ),
          },
        ]}
      />
      <MetricGroup
        items={[
          { label: '进行中项目', value: 12 },
          { label: '已完成项目', value: 8 },
          { label: '成员数', value: 24 },
          { label: '完成率', value: 86, unit: '%' },
        ]}
      />
    </Space>
  );
}
export function TodoExample() {
  const [items, setItems] = useState(makeTodos);
  const [opened, setOpened] = useState<string>();
  return (
    <WorkbenchCard title="我的待办">
      <TodoList
        items={items}
        onChange={setItems}
        onOpen={(item) => setOpened(item.title)}
        onMore={() => setOpened('全部待办')}
      />
      <DetailDrawer
        visible={Boolean(opened)}
        onClose={() => setOpened(undefined)}
        record={
          opened
            ? {
                id: 'DEMO-TODO',
                title: opened,
                fields: [
                  {
                    label: '说明',
                    value: '在这里查看事项内容，实际业务接入对应处理页面。',
                  },
                ],
              }
            : undefined
        }
      />
    </WorkbenchCard>
  );
}
export function ScheduleExample() {
  const [items, setItems] = useState(makeSchedules);
  return (
    <ScheduleCard
      items={items}
      today={demoToday}
      onAdd={(item) => setItems((all) => [...all, item])}
    />
  );
}
export function EntryExamples() {
  const [selected, setSelected] = useState(['0', '1', '2', '3', '4', '5']);
  const [editing, setEditing] = useState(false);
  const [notices, setNotices] = useState(makeNotices);
  return (
    <Space direction="vertical" style={{ width: '100%' }} size={16}>
      <WelcomeBar
        name="林一"
        now={demoToday}
        hint="今天有 3 项待办、2 个会议"
        actions={
          <>
            <Button onClick={() => Message.info('已刷新')}>刷新</Button>
            <Button
              type="primary"
              onClick={() => Message.info('演示：新建任务')}
            >
              新建任务
            </Button>
          </>
        }
      />
      <WorkbenchGrid
        items={[
          {
            key: 'shortcuts',
            span: 6,
            content: (
              <WorkbenchCard
                title="常用入口"
                extra={
                  <Button type="text" size="small" onClick={() => setEditing(true)}>
                    编辑入口
                  </Button>
                }
              >
                <ShortcutGrid
                  editing={editing}
                  onEditingChange={setEditing}
                  items={shortcutNames.map((name, index) => ({
                    id: String(index),
                    name,
                    onClick: () => Message.info(`演示：打开${name}`),
                  }))}
                  selected={selected}
                  onChange={setSelected}
                />
              </WorkbenchCard>
            ),
          },
          {
            key: 'notices',
            span: 6,
            content: (
              <NoticeCard
                items={notices}
                onRead={(id) =>
                  setNotices((all) =>
                    all.map((item) =>
                      item.id === id ? { ...item, read: true } : item,
                    ),
                  )
                }
              />
            ),
          },
          {
            key: 'user',
            span: 6,
            content: (
              <UserCard
                name="林一"
                department="协作团队"
                role="项目负责人"
                metrics={[
                  { label: '待办', value: 3 },
                  { label: '参与项目', value: 5 },
                  { label: '本周完成', value: 28 },
                ]}
                onSettings={() => Message.info('演示：打开个人设置')}
              />
            ),
          },
          {
            key: 'ranks',
            span: 6,
            content: (
              <WorkbenchCard title="成员完成任务 TOP5">
                <RankList items={rankData} />
              </WorkbenchCard>
            ),
          },
        ]}
      />
    </Space>
  );
}
export function ChartExamples() {
  const [range, setRange] = useState(7);
  const [reverse, setReverse] = useState(false);
  const [empty, setEmpty] = useState(false);
  const controls = (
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
  );
  const line = empty ? [] : trendData(range);
  const bars = empty ? [] : projectBars(range);
  const sortedBars = reverse ? [...bars].reverse() : bars;
  return (
    <Space direction="vertical" style={{ width: '100%' }} size={16}>
      <Button onClick={() => setEmpty((value) => !value)}>
        {empty ? '恢复图表数据' : '清空图表数据'}
      </Button>
      <Button onClick={() => setReverse((value) => !value)}>切换类别顺序</Button>
      <WorkbenchGrid
        items={[
          {
            key: 'line',
            span: 6,
            content: (
              <TrendChart
                title="任务完成趋势"
                data={line}
                controls={controls}
              />
            ),
          },
          {
            key: 'area',
            span: 6,
            content: <TrendChart title="累计协作趋势" data={line} area />,
          },
          {
            key: 'bar',
            span: 6,
            content: (
              <BarChart
                title="项目任务对比"
                data={sortedBars}
              />
            ),
          },
          {
            key: 'horizontal',
            span: 6,
            content: (
              <BarChart
                title="项目任务横向对比"
                horizontal
                data={
                  empty
                    ? []
                    : projectBars(range).filter(
                        (row) => row.series === '已完成',
                      )
                }
              />
            ),
          },
          {
            key: 'donut',
            span: 6,
            content: (
              <DonutChart
                title="任务状态占比"
                data={empty ? [] : statusData(range)}
              />
            ),
          },
          {
            key: 'sparkline',
            span: 6,
            content: (
              <WorkbenchCard title="迷你趋势">
                <Sparkline
                  label="每日完成任务"
                  values={empty ? [] : [12, 18, 16, 24, 20, 28, 30]}
                />
              </WorkbenchCard>
            ),
          },
        ]}
      />
    </Space>
  );
}
