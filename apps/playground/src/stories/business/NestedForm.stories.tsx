import type { Meta, StoryObj } from '@storybook/react-vite';
import { NestedFormPage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';

export default { title: '业务组件/表单录入/嵌套表单' } satisfies Meta;
const fullscreen: Partial<StoryObj> = {
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div style={{ position: 'fixed', inset: 0, overflow: 'auto', display: 'flex' }}>
        <Story />
      </div>
    ),
  ],
};
export const Page: StoryObj = {
  name: '嵌套表单',
  render: () => (
    <DocPage
      title="嵌套表单"
      usage={[
        '重复分组内可再增减条目；添加使用最后的通栏虚线按钮。',
        '删除已填写分组先确认，焦点在取消。',
      ]}
    >
      <Demo
        id="default"
        title="重复分组"
        frame
        extra={<FullscreenLink id="业务组件-表单录入-嵌套表单--default" />}
      >
        <NestedFormPage />
      </Demo>
    </DocPage>
  ),
};
export const Default: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  name: '重复分组',
  render: () => <NestedFormPage />,
};
