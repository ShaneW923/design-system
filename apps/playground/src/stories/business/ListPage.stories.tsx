import type { Meta, StoryObj } from '@storybook/react-vite';
import { ListPage } from '@ds/business';

const meta: Meta = {
  title: '业务组件/查询列表',
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div style={{ position: 'fixed', inset: 0, overflow: 'auto', display: 'flex', flexDirection: 'column' }}><Story /></div>],
};
export default meta;

export const Default: StoryObj = { name: '默认', render: () => <ListPage /> };
export const Empty: StoryObj = { name: '从没有过数据', render: () => <ListPage total={0} syncUrl={false} /> };
export const LoadError: StoryObj = { name: '加载失败', render: () => <ListPage failFirstLoad syncUrl={false} /> };
