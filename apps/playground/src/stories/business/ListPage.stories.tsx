import type { Meta, StoryObj } from '@storybook/react-vite';
import { ListPage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';

const meta: Meta = { title: '业务组件/查询列表' };
export default meta;

/** 整页单独全屏查看用；每个 story 另写 tags: ['!dev'] 在侧边栏隐藏（Storybook 只静态读取字面量），由说明页的「全屏查看」打开。 */
const fullscreen: Partial<StoryObj> = {
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div style={{ position: 'fixed', inset: 0, overflow: 'auto', display: 'flex', flexDirection: 'column' }}><Story /></div>],
};

export const Page: StoryObj = {
  name: '查询列表',
  render: () => (
    <DocPage
      title="查询列表"
      desc="管理同一类对象的集合：查询、浏览，对单条或多条执行操作。只有几条、不需要筛选的数据直接用卡片或描述列表。"
      usage={[
        '页面标题右侧只放一个主要按钮（新建{对象}）；筛选、表格、分页放在同一张白色卡片里。',
        '状态筛选用胶囊式标签页，改了就查；常用筛选条件 2～4 个，其余收进「展开」。',
        '筛选条件变化时清空已选、回到第 1 页；勾选可以跨页保留。',
        '删除等危险操作先确认，确认框默认焦点在「取消」。',
        '从没有过数据、筛选无结果、加载失败分别给出不同的空状态和下一步操作。',
      ]}
    >
      <Demo id="default" title="默认" desc="可以直接筛选、排序、勾选、翻页，点名称打开抽屉详情，点「新建」打开弹窗表单。" frame extra={<FullscreenLink id="业务组件-查询列表--default" />}>
        <ListPage syncUrl={false} />
      </Demo>
      <Demo id="empty" title="从没有过数据" desc="引导创建第一条，而不是显示空表格。" frame extra={<FullscreenLink id="业务组件-查询列表--empty" />}>
        <ListPage total={0} syncUrl={false} />
      </Demo>
      <Demo id="error" title="加载失败" desc="说明原因并提供重试；点「重试」后正常加载。" frame extra={<FullscreenLink id="业务组件-查询列表--load-error" />}>
        <ListPage failFirstLoad syncUrl={false} />
      </Demo>
    </DocPage>
  ),
};

export const Default: StoryObj = { ...fullscreen, tags: ['!dev'], name: '默认', render: () => <ListPage /> };
export const Empty: StoryObj = { ...fullscreen, tags: ['!dev'], name: '从没有过数据', render: () => <ListPage total={0} syncUrl={false} /> };
export const LoadError: StoryObj = { ...fullscreen, tags: ['!dev'], name: '加载失败', render: () => <ListPage failFirstLoad syncUrl={false} /> };
