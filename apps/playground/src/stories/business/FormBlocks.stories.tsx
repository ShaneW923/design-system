import type { Meta, StoryObj } from '@storybook/react-vite';
import { Demo, DocPage } from '../../components/DocPage';
import {
  SectionExample,
  AnchorExample,
  FooterExample,
  LabelExample,
  ListExample,
  RepeatExample,
  EditableExample,
} from './FormExamples';
export default { title: '业务组件/表单录入/区块' } satisfies Meta;
export const Page: StoryObj = {
  name: '区块',
  render: () => (
    <DocPage
      title="区块"
      usage={[
        '按任务组合区块，复用基础组件与已定规则。',
        '行编辑同时只允许一行，先保存或取消后再切换。',
      ]}
    >
      <Demo title="表单分组">
        <SectionExample />
      </Demo>
      <Demo title="锚点布局">
        <AnchorExample />
      </Demo>
      <Demo title="吸底操作栏">
        <FooterExample />
      </Demo>
      <Demo title="字段注释">
        <LabelExample />
      </Demo>
      <Demo title="动态增减">
        <ListExample />
      </Demo>
      <Demo title="整表编辑">
        <EditableExample />
      </Demo>
      <Demo title="整行编辑">
        <EditableExample mode="row" />
      </Demo>
      <Demo title="重复分组">
        <RepeatExample />
      </Demo>
    </DocPage>
  ),
};
