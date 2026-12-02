import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Avatar, Badge, Button, Calendar, Card, Carousel, Collapse, Comment, Descriptions, Empty, Image, Link, List, Popover, Space, Statistic, Tabs, Timeline, Tooltip, Tree,
} from '@ds/react-arco';
import { DemoPage, Example } from '../../../components/DemoPage';
import { TagDoc } from '../Tag.stories';
import { TableDoc } from '../Table.stories';

const meta: Meta = { title: '基础组件/数据展示' };
export default meta;

export const TablePage: StoryObj = { name: '表格 Table', render: () => <TableDoc /> };
export const TagPage: StoryObj = { name: '标签 Tag', render: () => <TagDoc /> };

const tabs = ['标签一', '标签二', '标签三'];
const desc = [
  { label: '名称', value: '{对象}名称' },
  { label: '负责人', value: '张三' },
  { label: '创建时间', value: '2026-11-27 14:30' },
  { label: '状态', value: '进行中' },
  { label: '金额', value: '¥12,345.00' },
  { label: '备注', value: '-' },
];
const img = (c: string) => `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='200'><rect width='320' height='200' fill='${encodeURIComponent(c)}'/></svg>`;

export const AvatarDemo: StoryObj = {
  name: '头像 Avatar',
  render: () => (
    <DemoPage title="头像 Avatar" follow="avatar">
      <Example title="尺寸与形状">
        <Space size={16} align="center">
          <Avatar size={20}>张</Avatar>
          <Avatar size={24}>李</Avatar>
          <Avatar size={32}>王</Avatar>
          <Avatar size={40} shape="square">赵</Avatar>
          <Avatar.Group size={28} maxCount={3}>
            {['张', '李', '王', '赵', '钱'].map((x) => <Avatar key={x}>{x}</Avatar>)}
          </Avatar.Group>
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const BadgeDemo: StoryObj = {
  name: '徽标 Badge',
  render: () => (
    <DemoPage title="徽标 Badge" follow="">
      <Example title="数字、红点、状态点">
        <Space size={32} align="center">
          <Badge count={8}><Avatar shape="square">消</Avatar></Badge>
          <Badge count={120} maxCount={99}><Avatar shape="square">息</Avatar></Badge>
          <Badge dot><Avatar shape="square">点</Avatar></Badge>
          <Space direction="vertical">
            <Badge status="processing" text="进行中" />
            <Badge status="success" text="已完成" />
            <Badge status="warning" text="待处理" />
            <Badge status="error" text="异常" />
            <Badge status="default" text="未开始" />
          </Space>
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const CalendarDemo: StoryObj = {
  name: '日历 Calendar',
  render: () => (
    <DemoPage title="日历 Calendar" follow="calendar">
      <Example title="卡片日历"><div style={{ width: 320 }}><Calendar panel defaultValue="2026-11-27" /></div></Example>
      <Example title="完整日历"><Calendar defaultValue="2026-11-27" /></Example>
    </DemoPage>
  ),
};

export const CardDemo: StoryObj = {
  name: '卡片 Card',
  render: () => (
    <DemoPage title="卡片 Card" desc="页面里承载内容的容器：圆角 8，静止时不加阴影、用边框；卡片标题用 title-xsmall。" follow="">
      <Example title="基本卡片 / 悬停浮起">
        <Space size={24} align="start">
          <Card title="卡片标题" extra={<Link>更多</Link>} style={{ width: 300 }}>卡片内容</Card>
          <Card hoverable title="可点击卡片" style={{ width: 300 }}>悬停时浮起（阴影 1 档）</Card>
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const CarouselDemo: StoryObj = {
  name: '图片轮播 Carousel',
  render: () => (
    <DemoPage title="图片轮播 Carousel" follow="">
      <Example title="自动播放">
        <Carousel autoPlay style={{ width: 480, height: 200 }} indicatorType="line">
          {['#94BFFF', '#B5E3BC', '#FFD8A8'].map((c) => <img key={c} src={img(c)} style={{ width: '100%' }} />)}
        </Carousel>
      </Example>
    </DemoPage>
  ),
};

export const CollapseDemo: StoryObj = {
  name: '折叠面板 Collapse',
  render: () => (
    <DemoPage title="折叠面板 Collapse" follow="">
      <Example title="手风琴">
        <Collapse accordion defaultActiveKey={['1']} style={{ maxWidth: 560 }}>
          <Collapse.Item header="面板标题一" name="1">面板内容一</Collapse.Item>
          <Collapse.Item header="面板标题二" name="2">面板内容二</Collapse.Item>
          <Collapse.Item header="面板标题三" name="3" disabled>禁用</Collapse.Item>
        </Collapse>
      </Example>
    </DemoPage>
  ),
};

export const CommentDemo: StoryObj = {
  name: '评论 Comment',
  render: () => (
    <DemoPage title="评论 Comment" follow="">
      <Example title="评论与回复">
        <Comment author="张三" avatar={<Avatar size={32}>张</Avatar>} content="这是一条评论内容。" datetime="1 小时前" actions={[<Link key="r">回复</Link>]}>
          <Comment author="李四" avatar={<Avatar size={32}>李</Avatar>} content="这是一条回复。" datetime="30 分钟前" />
        </Comment>
      </Example>
    </DemoPage>
  ),
};

export const DescriptionsDemo: StoryObj = {
  name: '描述列表 Descriptions',
  render: () => (
    <DemoPage title="描述列表 Descriptions" follow="descriptions">
      <Example title="无边框（默认）"><Descriptions column={3} title="基本信息" data={desc} /></Example>
      <Example title="带边框"><Descriptions column={3} border title="基本信息" data={desc} /></Example>
      <Example title="单列、标签在上"><Descriptions column={1} layout="vertical" data={desc.slice(0, 3)} /></Example>
    </DemoPage>
  ),
};

export const EmptyDemo: StoryObj = {
  name: '空状态 Empty',
  render: () => (
    <DemoPage title="空状态 Empty" follow="empty">
      <Example title="三种空状态">
        <Space size={64} align="start">
          <Empty description={<div>暂无{'{对象}'}<div style={{ marginTop: 12 }}><Button size="small">新建{'{对象}'}</Button></div></div>} />
          <Empty description={<div>没有符合条件的结果<div style={{ marginTop: 12 }}><Button size="small">清除筛选</Button></div></div>} />
          <Empty description="暂无权限查看，请联系管理员" />
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const ImageDemo: StoryObj = {
  name: '图片 Image',
  render: () => (
    <DemoPage title="图片 Image" follow="">
      <Example title="可预览 / 加载失败" desc="点击第一张图片可预览。">
        <Space size={16}>
          <Image width={200} height={125} src={img('#94BFFF')} description="图片说明" />
          <Image width={200} height={125} src="broken.png" />
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const ListDemo: StoryObj = {
  name: '列表 List',
  render: () => (
    <DemoPage title="列表 List" follow="">
      <Example title="带头像和操作">
        <List
          bordered
          header="列表标题"
          dataSource={[1, 2, 3]}
          render={(i) => (
            <List.Item key={i} actions={[<Link key="e">编辑</Link>, <Link key="d" status="error">删除</Link>]}>
              <List.Item.Meta avatar={<Avatar>张</Avatar>} title={`列表标题 ${i}`} description="这里是列表内容的描述文字" />
            </List.Item>
          )}
        />
      </Example>
    </DemoPage>
  ),
};

export const PopoverDemo: StoryObj = {
  name: '气泡卡片 Popover',
  render: () => (
    <DemoPage title="气泡卡片 Popover" follow="">
      <Example title="悬停 / 点击">
        <Space size={16}>
          <Popover title="气泡标题" content="悬停时出现的内容"><Button>悬停</Button></Popover>
          <Popover trigger="click" title="气泡标题" content={<div>点击时出现，可以放操作<div style={{ marginTop: 8 }}><Link>查看详情</Link></div></div>}><Button>点击</Button></Popover>
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const StatisticDemo: StoryObj = {
  name: '数值显示 Statistic',
  render: () => (
    <DemoPage title="数值显示 Statistic" desc="大数字用数字字体栈、字重 500、数字等宽（字体规范 · 展示）。" follow="">
      <Example title="指标">
        <Space size={64}>
          <Statistic title="本月新增" value={12345} groupSeparator suffix="个" />
          <Statistic title="成交金额" value={1234567.89} precision={2} groupSeparator prefix="¥" />
          <Statistic title="转化率" value={12.5} suffix="%" />
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const TabsDemo: StoryObj = {
  name: '标签页 Tabs',
  render: () => (
    <DemoPage title="标签页 Tabs" follow="tabs">
      <Example title="线条式" desc="页面内容分区。">
        <Tabs defaultActiveTab="0">{tabs.map((x, i) => <Tabs.TabPane key={String(i)} title={x}>{x}的内容</Tabs.TabPane>)}</Tabs>
      </Example>
      <Example title="胶囊式" desc="表格上方的状态筛选、视图切换。">
        <Tabs type="capsule" defaultActiveTab="0">{['全部', '进行中', '已完成'].map((x, i) => <Tabs.TabPane key={String(i)} title={x} />)}</Tabs>
      </Example>
      <Example title="卡片式" desc="工作台多开页签，可关闭。">
        <Tabs type="card" editable defaultActiveTab="0">{tabs.map((x, i) => <Tabs.TabPane key={String(i)} title={x}>{x}的内容</Tabs.TabPane>)}</Tabs>
      </Example>
    </DemoPage>
  ),
};

export const TimelineDemo: StoryObj = {
  name: '时间轴 Timeline',
  render: () => (
    <DemoPage title="时间轴 Timeline" follow="">
      <Example title="操作记录">
        <Timeline>
          <Timeline.Item label="2026-11-27 14:30">张三 创建了记录</Timeline.Item>
          <Timeline.Item label="2026-11-27 15:00" dotColor="var(--ds-color-icon-success)">李四 审批通过</Timeline.Item>
          <Timeline.Item label="2026-11-28 09:12">王五 修改了负责人</Timeline.Item>
        </Timeline>
      </Example>
    </DemoPage>
  ),
};

export const TooltipDemo: StoryObj = {
  name: '文字气泡 Tooltip',
  render: () => (
    <DemoPage title="文字气泡 Tooltip" follow="tooltip">
      <Example title="四个方向" desc="悬停按钮查看。切到暗色主题，提示仍是深底浅字。">
        <Space size={16}>
          {(['top', 'bottom', 'left', 'right'] as const).map((p) => (
            <Tooltip key={p} position={p} content="一句补充说明"><Button>{p}</Button></Tooltip>
          ))}
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const TreeDemo: StoryObj = {
  name: '树 Tree',
  render: () => (
    <DemoPage title="树 Tree" follow="">
      <Example title="可勾选、可展开">
        <Tree
          checkable
          defaultExpandedKeys={['0', '0-0']}
          treeData={[{ key: '0', title: '总部', children: [{ key: '0-0', title: '产品部', children: [{ key: '0-0-0', title: '设计组' }, { key: '0-0-1', title: '研发组' }] }, { key: '0-1', title: '销售部' }] }]}
        />
      </Example>
    </DemoPage>
  ),
};
