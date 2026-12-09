import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumb, Button, Dropdown, Menu, Message, PageHeader, Space, Steps } from '@ds/react-arco';
import { IconDown, IconHome, IconSettings, IconUser } from '@ds/react-arco/icon';
import { useState } from 'react';
import { DemoPage, Example } from '../../../components/DemoPage';
import { PaginationDoc } from '../../../components/SpecDocs';

const meta: Meta = { title: '基础组件/导航' };
export default meta;

export const PaginationPage: StoryObj = { name: '分页 Pagination', render: () => <PaginationDoc /> };

export const BreadcrumbDemo: StoryObj = {
  name: '面包屑 Breadcrumb',
  render: () => (
    <DemoPage title="面包屑 Breadcrumb" follow="">
      <Example title="基本用法">
        <Breadcrumb>
          <Breadcrumb.Item href="#">首页</Breadcrumb.Item>
          <Breadcrumb.Item href="#">客户管理</Breadcrumb.Item>
          <Breadcrumb.Item>客户详情</Breadcrumb.Item>
        </Breadcrumb>
      </Example>
    </DemoPage>
  ),
};

export const DropdownDemo: StoryObj = {
  name: '下拉菜单 Dropdown',
  render: () => (
    <DemoPage title="下拉菜单 Dropdown" desc="表格操作列的「更多」、按钮组里收起的操作。" follow="">
      <Example title="悬停 / 点击 / 按钮组">
        <Space size={16}>
          <Dropdown droplist={<Menu onClickMenuItem={(k) => Message.info(k)}><Menu.Item key="编辑">编辑</Menu.Item><Menu.Item key="复制">复制</Menu.Item><Menu.Item key="删除">删除</Menu.Item></Menu>}>
            <Button type="text">更多 <IconDown /></Button>
          </Dropdown>
          <Dropdown trigger="click" droplist={<Menu><Menu.Item key="1">导出所选</Menu.Item><Menu.Item key="2">导出全部</Menu.Item></Menu>}>
            <Button>导出 <IconDown /></Button>
          </Dropdown>
          <Dropdown.Button type="primary" droplist={<Menu><Menu.Item key="1">保存为草稿</Menu.Item></Menu>}>提交</Dropdown.Button>
        </Space>
      </Example>
    </DemoPage>
  ),
};

function MenuTry() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
      <div>
        <Button size="mini" onClick={() => setCollapsed((c) => !c)} style={{ marginBottom: 8 }}>{collapsed ? '展开' : '收起'}</Button>
        <Menu style={{ width: collapsed ? 48 : 220 }} collapse={collapsed} defaultSelectedKeys={['1']} defaultOpenKeys={['s']}>
          <Menu.Item key="0"><IconHome />工作台</Menu.Item>
          <Menu.SubMenu key="s" title={<><IconUser />客户管理</>}>
            <Menu.Item key="1">客户列表</Menu.Item>
            <Menu.Item key="2">客户分组</Menu.Item>
          </Menu.SubMenu>
          <Menu.Item key="3"><IconSettings />设置</Menu.Item>
        </Menu>
      </div>
      <Menu mode="horizontal" defaultSelectedKeys={['1']} style={{ flex: 1 }}>
        <Menu.Item key="1">菜单一</Menu.Item>
        <Menu.Item key="2">菜单二</Menu.Item>
        <Menu.Item key="3">菜单三</Menu.Item>
      </Menu>
    </div>
  );
}

export const MenuDemo: StoryObj = {
  name: '菜单 Menu',
  render: () => (
    <DemoPage title="菜单 Menu" follow="menu">
      <Example title="侧边导航（可收起）/ 顶部导航"><MenuTry /></Example>
    </DemoPage>
  ),
};

export const PageHeaderDemo: StoryObj = {
  name: '页头 PageHeader',
  render: () => (
    <DemoPage title="页头 PageHeader" follow="page-header">
      <Example title="带返回与操作">
        <PageHeader title="客户详情" subTitle="C10001" backIcon onBack={() => Message.info('返回')} extra={<Space><Button>编辑</Button><Button type="primary">提交审批</Button></Space>} />
      </Example>
    </DemoPage>
  ),
};

function StepsTry() {
  const [cur, setCur] = useState(2);
  return (
    <>
      <Steps current={cur} style={{ maxWidth: 720 }}>
        <Steps.Step title="填写信息" description="基本资料" />
        <Steps.Step title="上传材料" description="营业执照" />
        <Steps.Step title="提交审核" />
      </Steps>
      <Space style={{ marginTop: 16 }}>
        <Button size="small" disabled={cur <= 1} onClick={() => setCur((c) => c - 1)}>上一步</Button>
        <Button size="small" type="primary" disabled={cur >= 3} onClick={() => setCur((c) => c + 1)}>下一步</Button>
      </Space>
    </>
  );
}

export const StepsDemo: StoryObj = {
  name: '步骤条 Steps',
  render: () => (
    <DemoPage title="步骤条 Steps" follow="steps">
      <Example title="分步表单（默认）" desc="点「上一步 / 下一步」试试。"><StepsTry /></Example>
      <Example title="进度（点状）">
        <Steps type="dot" current={2} style={{ maxWidth: 720 }}>
          <Steps.Step title="已提交" description="2026-11-27" />
          <Steps.Step title="审批中" description="2026-11-28" />
          <Steps.Step title="已完成" />
        </Steps>
      </Example>
      <Example title="进度（竖直）">
        <Steps direction="vertical" current={2} style={{ maxWidth: 320 }}>
          <Steps.Step title="已发货" description="2026-11-27 10:00" />
          <Steps.Step title="运输中" description="2026-11-28 08:30" />
          <Steps.Step title="待签收" />
        </Steps>
      </Example>
      <Example title="阶段条（箭头式）" desc="详情页头部。">
        <Steps type="arrow" current={2}>
          <Steps.Step title="初步接触" />
          <Steps.Step title="需求确认" />
          <Steps.Step title="方案报价" />
          <Steps.Step title="签约" />
        </Steps>
      </Example>
    </DemoPage>
  ),
};
