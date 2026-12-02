import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ds/react-arco';
import { DetailDrawer, DetailPage, makeCustomers } from '@ds/business';


const meta: Meta = {
  title: '业务组件/详情查看',
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div style={{ position: 'fixed', inset: 0, overflow: 'auto', display: 'flex', flexDirection: 'column' }}><Story /></div>],
};
export default meta;

export const Page: StoryObj = { name: '详情页', render: () => <DetailPage /> };

function DrawerTry() {
  const list = makeCustomers(5);
  const [i, setI] = useState<number | null>(0);
  return (
    <div style={{ padding: 24 }}>
      <Button onClick={() => setI(0)}>打开抽屉详情</Button>
      <DetailDrawer
        visible={i !== null}
        customer={i !== null ? list[i] : undefined}
        onClose={() => setI(null)}
        onPrev={i ? () => setI(i - 1) : undefined}
        onNext={i !== null && i < list.length - 1 ? () => setI(i + 1) : undefined}
      />
    </div>
  );
}

export const Drawer: StoryObj = { name: '抽屉详情', render: () => <DrawerTry /> };
