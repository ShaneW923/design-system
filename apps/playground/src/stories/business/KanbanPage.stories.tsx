import type { Meta, StoryObj } from '@storybook/react-vite';
import { KanbanPage, ProjectBoardPage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';
export default { title: '业务组件/表格/看板视图' } satisfies Meta;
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
export const Page: StoryObj = {
  name: '看板视图',
  render: () => (
    <DocPage
      title="看板视图"
      desc="按任务状态组织记录，关注各阶段数量与任务流转。"
      usage={[
        '列头只加状态点、不用整条底色；卡片无边框，展示优先级、进度与成员。',
        '拖动到其他列改变状态，在同一列拖动调整顺序；完成后显示消息。',
        '键盘可从任务更多菜单进入移动到，选择目标列；上移 / 下移调整顺序。',
        '窄屏在看板容器内横向滚动，列宽保持不变。',
      ]}
    >
      <Demo
        id="simple"
        title="任务看板"
        frame
        extra={<FullscreenLink id="业务组件-表格-看板视图--simple" />}
      >
        <KanbanPage />
      </Demo>
      <Demo
        id="project"
        title="项目看板与列表"
        frame
        extra={<FullscreenLink id="业务组件-表格-看板视图--project" />}
      >
        <ProjectBoardPage />
      </Demo>
      <Demo
        id="empty-column"
        title="空列与添加任务"
        frame
        extra={<FullscreenLink id="业务组件-表格-看板视图--empty-column" />}
      >
        <KanbanPage emptyLastColumn />
      </Demo>
      <Demo
        id="empty"
        title="还没有任务"
        frame
        extra={<FullscreenLink id="业务组件-表格-看板视图--empty" />}
      >
        <KanbanPage empty />
      </Demo>
    </DocPage>
  ),
};
export const Simple: StoryObj = { ...fullscreen, tags: ['!dev'], render: () => <KanbanPage /> };
export const Project: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <ProjectBoardPage />,
};
export const EmptyColumn: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <KanbanPage emptyLastColumn />,
};
export const Empty: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <KanbanPage empty />,
};
