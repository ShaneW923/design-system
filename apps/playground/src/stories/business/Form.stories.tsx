import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Space } from '@ds/react-arco';
import { FormPage, makeCustomers, ModalForm, StepFormPage } from '@ds/business';


const meta: Meta = {
  title: '业务组件/表单录入',
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div style={{ position: 'fixed', inset: 0, overflow: 'auto', display: 'flex', flexDirection: 'column' }}><Story /></div>],
};
export default meta;

export const Page: StoryObj = { name: '表单页（分组）', render: () => <FormPage /> };
export const PageEdit: StoryObj = {
  name: '表单页（编辑）',
  render: () => <FormPage initial={{ name: '星河科技有限公司', type: '企业客户', owner: '张三', amount: 120000, contacts: [{ name: '陈经理', phone: '13800000001', role: '采购负责人' }] }} />,
};
export const Steps: StoryObj = { name: '分步表单', render: () => <StepFormPage /> };

function ModalTry({ drawer }: { drawer?: boolean }) {
  const [state, setState] = useState<{ visible: boolean; edit?: boolean }>({ visible: false });
  const sample = makeCustomers(1)[0];
  return (
    <div style={{ padding: 24 }}>
      <p className="pg-lead" style={{ marginBottom: 16 }}>
        试试：不填直接点「保存」看校验；客户名称填「星河科技有限公司」后点别处，看失焦校验「已存在」；名称里带「超时」模拟保存失败；编辑时没改动「保存」是禁用的；改过再关闭会先确认。
      </p>
      <Space>
        <Button type="primary" onClick={() => setState({ visible: true })}>新建客户</Button>
        <Button onClick={() => setState({ visible: true, edit: true })}>编辑客户</Button>
      </Space>
      <ModalForm drawer={drawer} visible={state.visible} initial={state.edit ? sample : undefined} onClose={() => setState({ visible: false })} />
    </div>
  );
}

export const Modal: StoryObj = { name: '弹窗表单', render: () => <ModalTry /> };
export const Drawer: StoryObj = { name: '抽屉表单', render: () => <ModalTry drawer /> };
