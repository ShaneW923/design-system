import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Divider, Grid, Layout, Menu, Space } from '@ds/react-arco';
import { IconHome, IconSettings, IconUser } from '@ds/react-arco/icon';
import { DemoPage, Example } from '../../../components/DemoPage';

const meta: Meta = { title: '基础组件/布局' };
export default meta;

const Block = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--ds-color-fill-secondary)', borderRadius: 4, padding: '12px 0', textAlign: 'center' }}>{children}</div>
);

export const DividerDemo: StoryObj = {
  name: '分割线 Divider',
  render: () => (
    <DemoPage title="分割线 Divider" follow="">
      <Example title="水平 / 带文字 / 竖直">
        <p>上方内容</p>
        <Divider />
        <Divider orientation="left">分组标题</Divider>
        <Space split={<Divider type="vertical" />}>
          <span>选项一</span>
          <span>选项二</span>
          <span>选项三</span>
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const GridDemo: StoryObj = {
  name: '栅格 Grid',
  render: () => (
    <DemoPage title="栅格 Grid" desc="24 栏；栅格列间隔 24（间距规范 · 页面布局）。" follow="">
      <Example title="基本栅格">
        <Grid.Row gutter={24} style={{ marginBottom: 16 }}>
          {[1, 2, 3].map((i) => (
            <Grid.Col key={i} span={8}><Block>span 8</Block></Grid.Col>
          ))}
        </Grid.Row>
        <Grid.Row gutter={24}>
          <Grid.Col span={6}><Block>span 6</Block></Grid.Col>
          <Grid.Col span={18}><Block>span 18</Block></Grid.Col>
        </Grid.Row>
      </Example>
    </DemoPage>
  ),
};

export const LayoutDemo: StoryObj = {
  name: '布局 Layout',
  render: () => (
    <DemoPage title="布局 Layout" desc="页面骨架：顶栏 + 侧边栏 + 内容区。侧边栏、顶栏用 background.primary，内容区用 background.secondary。" follow="">
      <Example title="侧边栏布局">
        <Layout style={{ height: 320, border: '1px solid var(--ds-color-border-weak)', borderRadius: 8, overflow: 'hidden' }}>
          <Layout.Header style={{ height: 48, display: 'flex', alignItems: 'center', padding: '0 16px', background: 'var(--ds-color-background-primary)', borderBottom: '1px solid var(--ds-color-border-weak)' }}>
            <b>产品名称</b>
          </Layout.Header>
          <Layout>
            <Layout.Sider collapsible width={200} style={{ background: 'var(--ds-color-background-primary)' }}>
              <Menu defaultSelectedKeys={['1']}>
                <Menu.Item key="0"><IconHome />工作台</Menu.Item>
                <Menu.Item key="1"><IconUser />客户管理</Menu.Item>
                <Menu.Item key="2"><IconSettings />设置</Menu.Item>
              </Menu>
            </Layout.Sider>
            <Layout.Content style={{ background: 'var(--ds-color-background-secondary)', padding: 24 }}>内容区</Layout.Content>
          </Layout>
        </Layout>
      </Example>
    </DemoPage>
  ),
};

export const SpaceDemo: StoryObj = {
  name: '间距 Space',
  render: () => (
    <DemoPage title="间距 Space" desc="按钮组、标签组用 8；工具栏分组用 12（间距规范 · 组件之间）。" follow="">
      <Example title="水平 / 竖直">
        <Space size={8}>
          <Button type="primary">主要</Button>
          <Button>次要</Button>
          <Button type="text">文字</Button>
        </Space>
        <Space direction="vertical" size={8} style={{ marginTop: 16, display: 'flex' }}>
          <Block>一</Block>
          <Block>二</Block>
        </Space>
      </Example>
    </DemoPage>
  ),
};
