import type { Meta, StoryObj } from '@storybook/react-vite';
import { PersonalWorkbenchPage, TeamWorkbenchPage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';
import {
  CardShellExamples,
  MetricExamples,
  TodoExample,
  ScheduleExample,
  EntryExamples,
  ChartExamples,
} from './WorkbenchExamples';
export default { title: '业务组件/工作台' } satisfies Meta;
const fullscreen: Partial<StoryObj> = {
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
export const Blocks: StoryObj = {
  name: '区块',
  render: () => (
    <DocPage
      title="工作台区块"
      desc="汇集指标、待办、日程和常用入口，帮助成员开始当天的工作。"
      usage={[
        '卡片使用中性白底；标题、辅助信息和操作分开，整张卡不作为点击入口。',
        '桌面采用十二列网格；手机改为单列，重要事项优先出现。',
        '指标保留比较口径，涨跌同时用颜色、箭头和文字表达。',
        '图表可查看数据；用顶部主题工具切换亮暗，图表会即时重绘。',
      ]}
    >
      <Demo id="shell" title="卡片外壳与三态">
        <CardShellExamples />
      </Demo>
      <Demo id="metrics" title="指标卡与指标组">
        <MetricExamples />
      </Demo>
      <Demo
        id="todos"
        title="待办与审批"
        desc="勾选后划线，2 秒后移出，可在消息中撤销。"
      >
        <TodoExample />
      </Demo>
      <Demo
        id="schedule"
        title="周日程"
        desc="日期条支持方向键、Home 与 End；可添加当天日程。"
      >
        <ScheduleExample />
      </Demo>
      <Demo id="entries" title="欢迎、入口、公告、用户与排行">
        <EntryExamples />
      </Demo>
      <Demo
        id="charts"
        title="图表"
        desc="趋势、面积、柱状、环形和迷你趋势；时间范围与查看数据均可操作。"
      >
        <ChartExamples />
      </Demo>
    </DocPage>
  ),
};
export const Personal: StoryObj = {
  name: '个人工作台',
  render: () => (
    <DocPage
      title="个人工作台"
      desc="优先处理个人待办，再查看当天日程与项目动态。"
      usage={[
        '首屏优先放关键指标和待办；辅助入口与公告放在次要区域。',
        '单卡出错时只替换该卡内容，其他卡片保持可用。',
        '当前为本地示例，修改和互动在刷新后恢复。',
      ]}
    >
      <Demo
        id="ready"
        title="完整工作台"
        frame
        extra={<FullscreenLink id="业务组件-工作台--personal-page" />}
      >
        <PersonalWorkbenchPage />
      </Demo>
      <Demo id="empty" title="还没有数据" frame>
        <PersonalWorkbenchPage empty />
      </Demo>
      <Demo id="loading" title="整页加载" frame>
        <PersonalWorkbenchPage loading />
      </Demo>
      <Demo id="error" title="单卡错误" frame>
        <PersonalWorkbenchPage failFirstLoad />
      </Demo>
    </DocPage>
  ),
};
export const PersonalPage: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <PersonalWorkbenchPage />,
};
export const PersonalEmpty: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <PersonalWorkbenchPage empty />,
};
export const PersonalLoading: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <PersonalWorkbenchPage loading />,
};
export const PersonalError: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <PersonalWorkbenchPage failFirstLoad />,
};
export const Team: StoryObj = {
  name: '团队工作台',
  render: () => (
    <DocPage
      title="团队工作台"
      desc="从团队指标、项目对比与进度了解当前协作情况。"
      usage={[
        '首屏优先放关键指标和待办；辅助入口与公告放在次要区域。',
        '单卡出错时只替换该卡内容，其他卡片保持可用。',
        '当前为本地示例，修改和互动在刷新后恢复。',
      ]}
    >
      <Demo
        id="ready"
        title="完整工作台"
        frame
        extra={<FullscreenLink id="业务组件-工作台--team-page" />}
      >
        <TeamWorkbenchPage />
      </Demo>
      <Demo id="empty" title="还没有数据" frame>
        <TeamWorkbenchPage empty />
      </Demo>
      <Demo id="loading" title="整页加载" frame>
        <TeamWorkbenchPage loading />
      </Demo>
      <Demo id="error" title="单卡错误" frame>
        <TeamWorkbenchPage failFirstLoad />
      </Demo>
    </DocPage>
  ),
};
export const TeamPage: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <TeamWorkbenchPage />,
};
export const TeamEmpty: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <TeamWorkbenchPage empty />,
};
export const TeamLoading: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <TeamWorkbenchPage loading />,
};
export const TeamError: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <TeamWorkbenchPage failFirstLoad />,
};
