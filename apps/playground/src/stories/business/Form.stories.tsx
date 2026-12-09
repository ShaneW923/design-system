import type { Meta, StoryObj } from '@storybook/react-vite';
import { GroupedFormPage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';
import { FormPage } from '@ds/business';
export default { title: '业务组件/表单录入/分组表单' } satisfies Meta;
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
  name: '分组表单',
  render: () => (
    <DocPage
      title="分组表单"
      usage={[
        '4 组以上使用锚点，2～3 组使用区块，各组独立时使用标签页。',
        '标签页提交时校验全部内容，并标记和打开第一个有错的标签页。',
      ]}
    >
      <Demo
        id="anchor"
        title="锚点分组"
        frame
        extra={<FullscreenLink id="业务组件-表单录入-分组表单--anchor" />}
      >
        <GroupedFormPage grouping="anchor" />
      </Demo>
      <Demo
        id="sections"
        title="区块分组"
        frame
        extra={<FullscreenLink id="业务组件-表单录入-分组表单--sections" />}
      >
        <GroupedFormPage grouping="sections" />
      </Demo>
      <Demo
        id="tabs"
        title="标签页分组"
        frame
        extra={<FullscreenLink id="业务组件-表单录入-分组表单--tabs" />}
      >
        <GroupedFormPage grouping="tabs" />
      </Demo>
    </DocPage>
  ),
};
export const Anchor: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  name: '锚点分组',
  render: () => <GroupedFormPage grouping="anchor" />,
};
export const Sections: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  name: '区块分组',
  render: () => <GroupedFormPage grouping="sections" />,
};
export const Tabs: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  name: '标签页分组',
  render: () => <GroupedFormPage grouping="tabs" />,
};
export const Legacy: StoryObj = { ...fullscreen, tags: ['!dev'], render: () => <FormPage /> };
export const LegacyEdit: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => (
    <FormPage initial={{ name: '星河科技有限公司', type: '企业客户', owner: '张三' }} />
  ),
};
