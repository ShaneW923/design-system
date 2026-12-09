import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArticleListPage, CompositeListPage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';
import {
  ArticleExample,
  BarExamples,
  CardExamples,
  CompositeExample,
  ExistingGridExample,
  ListItemMatrix,
  ListStateExample,
} from './ListItemExamples';
export default { title: '业务组件/列表' } satisfies Meta;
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
      title="列表区块"
      desc="用于逐条浏览和处理的信息组合，支持图片、标签、首尾行与多列内容。"
      usage={[
        '需要横向比较统一字段时用表格；逐条阅读图文或分组信息时用列表。',
        '普通列表在同一张卡片中用分隔线；有首尾行的组合列表每项独立成块。',
        '标题可聚焦并用 Enter 打开，操作按钮独立响应，避免重复触发。',
        '媒体可由内容插槽或图片来源提供；未传图片时不占位，缺少来源时显示占位块。',
      ]}
    >
      <Demo id="matrix" title="列表项组合矩阵" desc="小图 / 大图、标签位置与五种内容形式。">
        <ListItemMatrix />
      </Demo>
      <Demo id="item-states" title="选择、禁用与列表状态">
        <ListStateExample />
      </Demo>
      <Demo id="bars" title="首行、尾行与阶段式首行">
        <BarExamples />
      </Demo>
      <Demo id="composite" title="带列标题的组合列表项">
        <CompositeExample />
      </Demo>
      <Demo id="composite-simple" title="不带列标题的组合列表项">
        <CompositeExample titles={false} />
      </Demo>
      <Demo id="cards" title="卡片、指标与内嵌表格">
        <CardExamples />
      </Demo>
      <Demo id="articles" title="文章式列表项">
        <ArticleExample />
        <ArticleExample image={false} />
      </Demo>
      <Demo id="existing-grid" title="与已有卡片网格配合">
        <ExistingGridExample />
      </Demo>
    </DocPage>
  ),
};
export const Contracts: StoryObj = {
  name: '组合列表',
  render: () => (
    <DocPage
      title="组合列表"
      desc="合同信息按首行、关键内容和备注分组，适合逐条查看与处理。"
      usage={[
        '勾选可跨页保留，筛选和搜索变化时清空选择并回到第一页。',
        '编号支持复制，备注支持 Enter 保存和 Esc 取消，标记可切换。',
        '合同名称和查看按钮打开详情；新建与编辑使用同一表单。',
        '每页暂按 10 条，窄屏将各列改为带标签的上下排列。',
      ]}
    >
      <Demo
        id="contracts"
        title="合同管理"
        frame
        extra={<FullscreenLink id="业务组件-列表--contract-page" />}
      >
        <CompositeListPage syncUrl={false} />
      </Demo>
      <Demo
        id="empty"
        title="还没有合同"
        frame
        extra={<FullscreenLink id="业务组件-列表--contracts-empty" />}
      >
        <CompositeListPage empty syncUrl={false} />
      </Demo>
      <Demo
        id="error"
        title="加载失败与重试"
        frame
        extra={<FullscreenLink id="业务组件-列表--contracts-error" />}
      >
        <CompositeListPage failFirstLoad syncUrl={false} />
      </Demo>
    </DocPage>
  ),
};
export const Articles: StoryObj = {
  name: '文章列表',
  render: () => (
    <DocPage
      title="文章列表"
      desc="以阅读为主的公告与知识，辅助显示作者、时间和互动数据。"
      usage={[
        '标题打开正文，配图位于摘要右侧；无图时文字使用完整宽度。',
        '点赞和收藏可切换，数量与我的收藏同步更新。',
        '右侧提供热门文档与个人收藏，窄屏排列在主列表下方。',
        '搜索和分类变化回到第一页，清空搜索恢复内容。',
      ]}
    >
      <Demo
        id="articles"
        title="公告与知识"
        frame
        extra={<FullscreenLink id="业务组件-列表--article-page" />}
      >
        <ArticleListPage syncUrl={false} />
      </Demo>
      <Demo
        id="empty"
        title="还没有文档"
        frame
        extra={<FullscreenLink id="业务组件-列表--articles-empty" />}
      >
        <ArticleListPage empty syncUrl={false} />
      </Demo>
      <Demo
        id="loading"
        title="加载中"
        frame
        extra={<FullscreenLink id="业务组件-列表--articles-loading" />}
      >
        <ArticleListPage loading syncUrl={false} />
      </Demo>
      <Demo
        id="error"
        title="加载失败与重试"
        frame
        extra={<FullscreenLink id="业务组件-列表--articles-error" />}
      >
        <ArticleListPage failFirstLoad syncUrl={false} />
      </Demo>
    </DocPage>
  ),
};
export const ContractPage: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <CompositeListPage />,
};
export const ArticlePage: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <ArticleListPage />,
};
export const ContractsEmpty: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <CompositeListPage empty />,
};
export const ContractsLoading: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <CompositeListPage loading />,
};
export const ContractsError: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <CompositeListPage failFirstLoad />,
};
export const ArticlesEmpty: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <ArticleListPage empty />,
};
export const ArticlesLoading: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <ArticleListPage loading />,
};
export const ArticlesError: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <ArticleListPage failFirstLoad />,
};
