import type { Meta, StoryObj } from '@storybook/react-vite';
import { ApprovalDetailPage, DetailPage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';
import {
  ActionsExample,
  ActivityExample,
  ApprovalExample,
  CommentExample,
  DrawerTry,
  HeaderExamples,
  InfoExamples,
  DetailStatesExample,
} from './DetailExamples';

export default { title: '业务组件/详情查看' } satisfies Meta;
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
export const Overview: StoryObj = {
  name: '区块',
  render: () => (
    <DocPage
      title="详情区块"
      desc="把详情内容拆成可重复使用的头部、信息、动态与操作区块。"
      usage={[
        '标题、编号、状态与操作集中在头部，主要操作固定在按钮组最右。',
        '单列信息标签在左，多列信息标签在上；长内容换行，空值统一显示短横线。',
        '评论保留换行，危险操作二次确认，输入未发布内容时取消先确认。',
        '动态按日期分组，可按全部、评论、变更筛选。',
      ]}
    >
      <Demo id="header" title="头部与阶段条">
        <HeaderExamples />
      </Demo>
      <Demo id="info" title="信息分组与排列">
        <InfoExamples />
      </Demo>
      <Demo id="activity" title="动态与日志">
        <ActivityExample />
      </Demo>
      <Demo id="flow" title="审批流程">
        <ApprovalExample />
      </Demo>
      <Demo id="comment" title="评论与评论输入">
        <CommentExample />
      </Demo>
      <Demo id="actions" title="底部操作栏">
        <ActionsExample />
      </Demo>
    </DocPage>
  ),
};
export const Details: StoryObj = {
  name: '详情页',
  render: () => (
    <DocPage
      title="详情页"
      desc="完整呈现项目信息、相关内容与动态，适合需要深入操作的详情。"
      usage={[
        '页头汇总关键信息，左侧按标签页分区，右侧动态固定阅读宽度。',
        '处理进度页展示每个阶段时间和当前处理状态。',
        '成员和费用使用紧凑表格，附件提供下载入口。',
      ]}
    >
      <Demo
        id="page"
        title="项目详情"
        frame
        extra={<FullscreenLink id="业务组件-详情查看--page" />}
      >
        <DetailPage />
      </Demo>
      <Demo
        id="progress"
        title="处理进度"
        frame
        extra={<FullscreenLink id="业务组件-详情查看--progress" />}
      >
        <DetailPage variant="progress" />
      </Demo>
      <Demo id="states" title="加载、空与错误">
        <DetailStatesExample />
      </Demo>
    </DocPage>
  ),
};
export const Drawers: StoryObj = {
  name: '抽屉详情',
  render: () => (
    <DocPage
      title="抽屉详情"
      desc="在原列表上查看记录，保留上下文并支持连续浏览。"
      usage={[
        '单栏适合快速查看；双栏并列显示信息和动态；属性栏适合含明细表格与评论的内容。',
        '单栏宽 560，双栏与属性栏暂按 960，窄屏自动退为全宽单栏。',
        '上一条、下一条在记录边界禁用，按 Esc 关闭抽屉。',
      ]}
    >
      <Demo id="single" title="单栏" extra={<FullscreenLink id="业务组件-详情查看--drawer" />}>
        <DrawerTry inDoc />
      </Demo>
      <Demo
        id="split"
        title="双栏：信息与动态"
        extra={<FullscreenLink id="业务组件-详情查看--drawer-split" />}
      >
        <DrawerTry layout="split" inDoc />
      </Demo>
      <Demo
        id="aside"
        title="主区与属性栏"
        extra={<FullscreenLink id="业务组件-详情查看--drawer-aside" />}
      >
        <DrawerTry layout="aside" inDoc />
      </Demo>
    </DocPage>
  ),
};
export const Approvals: StoryObj = {
  name: '审批详情',
  render: () => (
    <DocPage
      title="审批详情"
      desc="从左侧列表连续处理请假、出差与报销申请。"
      usage={[
        '先按待我审批、我已审批筛选，再搜索申请标题或申请人。',
        '驳回必须填写意见，同意或驳回后同步列表状态并选中下一条待审批。',
        '审批详情、审批记录与评论分区展示，底部保留同意和驳回。',
      ]}
    >
      <Demo
        id="approval"
        title="左列表右详情"
        frame
        extra={<FullscreenLink id="业务组件-详情查看--approval" />}
      >
        <ApprovalDetailPage />
      </Demo>
    </DocPage>
  ),
};
export const Page: StoryObj = { ...fullscreen, tags: ['!dev'], render: () => <DetailPage /> };
export const Progress: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <DetailPage variant="progress" />,
};
export const Drawer: StoryObj = { ...fullscreen, tags: ['!dev'], render: () => <DrawerTry /> };
export const DrawerSplit: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <DrawerTry layout="split" />,
};
export const DrawerAside: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <DrawerTry layout="aside" />,
};
export const Approval: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <ApprovalDetailPage />,
};
