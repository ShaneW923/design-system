import type { Meta, StoryObj } from '@storybook/react-vite';
import { BasicFormPage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';

export default { title: '业务组件/表单录入/基础表单' } satisfies Meta;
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
  name: '基础表单',
  render: () => (
    <DocPage
      title="基础表单"
      usage={[
        '标签在上，单列最宽 560；短表单也使用吸底操作栏。',
        '保存前校验，离开有修改的表单先确认。',
      ]}
    >
      <Demo
        id="default"
        title="默认"
        frame
        extra={<FullscreenLink id="业务组件-表单录入-基础表单--default" />}
      >
        <BasicFormPage />
      </Demo>
      <Demo
        id="edit"
        title="编辑"
        frame
        extra={<FullscreenLink id="业务组件-表单录入-基础表单--edit" />}
      >
        <BasicFormPage editing />
      </Demo>
      <Demo
        id="error"
        title="校验出错"
        frame
        extra={<FullscreenLink id="业务组件-表单录入-基础表单--error" />}
      >
        <BasicFormPage showErrors />
      </Demo>
    </DocPage>
  ),
};
export const Default: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  name: '默认',
  render: () => <BasicFormPage />,
};
export const Edit: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  name: '编辑',
  render: () => <BasicFormPage editing />,
};
export const Error: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  name: '校验出错',
  render: () => <BasicFormPage showErrors />,
};
