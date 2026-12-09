import type { Meta, StoryObj } from '@storybook/react-vite';
import { StepFormPage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';

export default { title: '业务组件/表单录入/分步表单' } satisfies Meta;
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
  name: '分步表单',
  render: () => (
    <DocPage
      title="分步表单"
      usage={[
        '下一步只校验当前步骤，最终提交后显示结果。',
        '主要操作放最右，返回与取消共用离开确认。',
      ]}
    >
      <Demo
        id="default"
        title="逐步填写"
        frame
        extra={<FullscreenLink id="业务组件-表单录入-分步表单--default" />}
      >
        <StepFormPage />
      </Demo>
    </DocPage>
  ),
};
export const Default: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  name: '逐步填写',
  render: () => <StepFormPage />,
};
