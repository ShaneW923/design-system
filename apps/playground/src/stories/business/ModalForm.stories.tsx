import type { Meta, StoryObj } from '@storybook/react-vite';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';
import { ModalFormTry } from './FormExamples';
export default { title: '业务组件/表单录入/弹窗与抽屉' } satisfies Meta;
export const Page: StoryObj = {
  name: '弹窗与抽屉',
  render: () => (
    <DocPage
      title="弹窗与抽屉"
      usage={[
        '少量字段用弹窗；需对照列表用 480 抽屉；含表格的复杂表单用 720 抽屉。',
        '标签在上、单列，主要按钮在最右；关闭未保存内容前先确认。',
      ]}
    >
      <Demo title="弹窗" extra={<FullscreenLink id="业务组件-表单录入-弹窗与抽屉--modal" />}>
        <ModalFormTry />
      </Demo>
      <Demo title="抽屉 480" extra={<FullscreenLink id="业务组件-表单录入-弹窗与抽屉--drawer" />}>
        <ModalFormTry drawer />
      </Demo>
      <Demo title="宽抽屉 720" extra={<FullscreenLink id="业务组件-表单录入-弹窗与抽屉--wide" />}>
        <ModalFormTry drawer wide />
      </Demo>
    </DocPage>
  ),
};
export const Modal: StoryObj = { tags: ['!dev'], render: () => <ModalFormTry /> };
export const Drawer: StoryObj = { tags: ['!dev'], render: () => <ModalFormTry drawer /> };
export const Wide: StoryObj = { tags: ['!dev'], render: () => <ModalFormTry drawer wide /> };
