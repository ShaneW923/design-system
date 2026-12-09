import type { Meta, StoryObj } from '@storybook/react-vite';
import { CardListPage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';
export default { title: '业务组件/表格/卡片视图' } satisfies Meta;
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
  name: '卡片视图',
  render: () => (
    <DocPage
      title="卡片视图"
      desc="浏览单条记录的关键信息，在卡片与列表间切换并保留查询条件。"
      usage={[
        '以浏览和单条处理为主、关键信息不多时用卡片；需要横向比较时切到列表。',
        '搜索和筛选变化回第一页，切换列表 / 卡片时保留条件与页码。',
        '卡片可用 Tab 聚焦、Enter 打开详情。',
        '分组总览每类先展示四条，查看全部进入该类型。',
      ]}
    >
      <Demo
        id="default"
        title="卡片与列表"
        frame
        extra={<FullscreenLink id="业务组件-表格-卡片视图--default" />}
      >
        <CardListPage />
      </Demo>
      <Demo
        id="grouped"
        title="按类型分组"
        frame
        extra={<FullscreenLink id="业务组件-表格-卡片视图--grouped" />}
      >
        <CardListPage grouped />
      </Demo>
      <Demo
        id="loading"
        title="加载中"
        frame
        extra={<FullscreenLink id="业务组件-表格-卡片视图--loading" />}
      >
        <CardListPage loading />
      </Demo>
      <Demo
        id="empty"
        title="还没有记录"
        frame
        extra={<FullscreenLink id="业务组件-表格-卡片视图--empty" />}
      >
        <CardListPage empty />
      </Demo>
      <Demo
        id="error"
        title="加载失败与重试"
        frame
        extra={<FullscreenLink id="业务组件-表格-卡片视图--error" />}
      >
        <CardListPage failFirstLoad />
      </Demo>
    </DocPage>
  ),
};
export const Default: StoryObj = { ...fullscreen, tags: ['!dev'], render: () => <CardListPage /> };
export const Grouped: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <CardListPage grouped />,
};
export const Loading: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <CardListPage loading />,
};
export const Empty: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <CardListPage empty />,
};
export const Error: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <CardListPage failFirstLoad />,
};
