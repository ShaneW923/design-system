import type { Meta, StoryObj } from '@storybook/react-vite';
import { Affix, Anchor, BackTop, Button, ResizeBox, Trigger } from '@ds/react-arco';
import { useRef } from 'react';
import { DemoPage, Example } from '../../../components/DemoPage';

const meta: Meta = { title: '基础组件/其他' };
export default meta;

export const AffixDemo: StoryObj = {
  name: '固钉 Affix',
  render: () => (
    <DemoPage title="固钉 Affix" desc="页面滚动时固定在顶部，例如吸顶的操作栏（阴影 1 档）。" follow="">
      <Example title="向下滚动页面查看"><Affix offsetTop={16}><Button type="primary">固定在顶部的按钮</Button></Affix></Example>
      <div style={{ height: 800 }} />
    </DemoPage>
  ),
};

export const AnchorDemo: StoryObj = {
  name: '锚点 Anchor',
  render: () => (
    <DemoPage title="锚点 Anchor" desc="长表单、长详情页的左侧导航（分组表单 · 锚点导航）。" follow="">
      <Example title="基本用法">
        <Anchor affix={false} lineless={false}>
          <Anchor.Link href="#a" title="基本信息" />
          <Anchor.Link href="#b" title="联系人" />
          <Anchor.Link href="#c" title="附件" />
        </Anchor>
      </Example>
    </DemoPage>
  ),
};

function BackTopTry() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} style={{ height: 240, overflow: 'auto', position: 'relative', border: '1px solid var(--ds-color-border-weak)', borderRadius: 8 }}>
      <div style={{ height: 1200, padding: 16 }}>在这个区域里向下滚动，右下角会出现「返回顶部」。</div>
      <BackTop target={() => ref.current!} visibleHeight={100} style={{ position: 'absolute', right: 24, bottom: 24 }} />
    </div>
  );
}

export const BackTopDemo: StoryObj = {
  name: '返回顶部 BackTop',
  render: () => (
    <DemoPage title="返回顶部 BackTop" follow="">
      <Example title="滚动区域内"><BackTopTry /></Example>
    </DemoPage>
  ),
};

export const ResizeBoxDemo: StoryObj = {
  name: '伸缩框 ResizeBox',
  render: () => (
    <DemoPage title="伸缩框 ResizeBox" follow="resizebox">
      <Example title="左右分栏，拖动中间分隔条">
        <ResizeBox.Split style={{ height: 200, border: '1px solid var(--ds-color-border-medium)', borderRadius: 8 }} panes={[<div key="l" style={{ padding: 16 }}>左侧列表</div>, <div key="r" style={{ padding: 16 }}>右侧详情</div>]} />
      </Example>
    </DemoPage>
  ),
};

export const TriggerDemo: StoryObj = {
  name: '触发器 Trigger',
  render: () => (
    <DemoPage title="触发器 Trigger" desc="下拉、气泡等浮层的底层组件；业务里一般直接用 Dropdown / Popover。" follow="">
      <Example title="点击弹出自定义浮层">
        <Trigger trigger="click" popup={() => <div style={{ padding: 12, background: 'var(--ds-color-background-elevated)', boxShadow: 'var(--ds-shadow-2)', borderRadius: 12 }}>自定义浮层内容</div>}>
          <Button>点击</Button>
        </Trigger>
      </Example>
    </DemoPage>
  ),
};
