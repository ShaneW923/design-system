import type { Meta, StoryObj } from '@storybook/react-vite';
import { useGlobals } from 'storybook/preview-api';
import { AppShellDemo, DashboardDemo } from '@ds/business';
import { DocPage, Demo, FullscreenLink } from '../../components/DocPage';
import { ShellThemeBridge } from './ShellThemeBridge';
import {
  FilterExample,
  MetricExample,
  NewChartExamples,
  DataTableExample,
  CardStateExamples,
  LinkedExample,
} from './DashboardExamples';
export default { title: '业务组件/数据概览' } satisfies Meta;
export const Blocks: StoryObj = {
  name: '区块',
  render: () => (
    <DocPage
      title="数据概览区块"
      desc="按时间与维度查看指标、构成和变化，并从图表进入明细。"
      usage={[
        '工作台侧重每天要处理的事；数据概览用于按时间和维度看整体。',
        '分类用既有分类色，强度用新增顺序色；始终提供数值和查看数据。',
        '已定：筛选同步地址、指标切趋势、图表联动、单卡加载与重试。',
        '统计口径从标题旁的问号查看，图表也能用表格完成筛选。',
      ]}
    >
      <Demo id="filter" title="时间与维度筛选">
        <FilterExample />
      </Demo>
      <Demo id="metrics" title="指标目标与选中">
        <MetricExample />
      </Demo>
      <Demo id="charts" title="流程、强度、目标与构成图表">
        <NewChartExamples />
      </Demo>
      <Demo id="details" title="明细表、占比与趋势">
        <DataTableExample />
      </Demo>
      <Demo id="states" title="卡片加载、空与失败">
        <CardStateExamples />
      </Demo>
      <Demo id="linked" title="图表与筛选联动">
        <LinkedExample />
      </Demo>
    </DocPage>
  ),
};
export const Overview: StoryObj = {
  name: '数据概览',
  render: () => (
    <DocPage
      title="数据概览"
      desc="从整体指标进入趋势、构成和任务明细。"
      usage={[
        '选择时间、部门或项目后，各卡片独立更新。',
        '点击指标切换趋势；虚线表示对比期，数值按相同筛选确定。',
        '点击环图或柱图可增加筛选；查看数据提供同样的键盘入口。',
        '全屏查看支持地址保留、分析往返和 CSV 导出。',
      ]}
    >
      <Demo
        id="page"
        title="整体页面"
        frame
        extra={<FullscreenLink id="业务组件-数据概览--overview-page" />}
      >
        <DashboardDemo syncHash={false} />
      </Demo>
    </DocPage>
  ),
};
export const Analysis: StoryObj = {
  name: '指标分析',
  render: () => (
    <DocPage
      title="指标分析"
      desc="比较单个指标的变化，拆分项目维度，并保留任务明细作为辅助。"
      usage={[
        '从数据概览进入时保留当前指标和筛选。',
        '本期实线、对比期虚线，切换指标更新趋势与项目维度。',
        '任务明细和项目排行使用完成任务口径；返回数据概览保留当前筛选。',
      ]}
    >
      <Demo
        id="page"
        title="单指标分析"
        frame
        extra={<FullscreenLink id="业务组件-数据概览--analysis-page" />}
      >
        <DashboardDemo initialPage="analysis" syncHash={false} />
      </Demo>
    </DocPage>
  ),
};
const fullscreen: StoryObj = {
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Story />
      </div>
    ),
  ],
};
export const OverviewPage: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <DashboardDemo />,
};
export const AnalysisPage: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <DashboardDemo initialPage="analysis" />,
};
export const CardFailure: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <DashboardDemo failFirstCard="departments" />,
};
function ShellRender() {
  const [globals, update] = useGlobals();
  return (
    <ShellThemeBridge globals={globals} update={update}>
      {(theme, change) => (
        <AppShellDemo
          initialKey="/data/overview"
          themePreference={theme}
          onThemeChange={change}
        />
      )}
    </ShellThemeBridge>
  );
}
export const InShell: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => ShellRender(),
};
