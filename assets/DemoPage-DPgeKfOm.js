import{j as n,r as m}from"./Story-0KeztqQK.js";import{S as x,D as f,d as v,a as u}from"./DocPage-DJNgJnzv.js";import{b as w}from"./button-DpUISKbH.js";import{f as y}from"./follow-CnpPpc0A.js";import{u as I,s as B}from"./catalog-NZ2pC8II.js";import{P as M}from"./Probe-COY9AnFl.js";import{b as P,C as A}from"./Copy-5lj3hepG.js";import{d as D}from"./props-BjgCgTxl.js";import{P as z}from"./Properties-BoZXd1sJ.js";import{G as j}from"./Guide-Duz-LDQy.js";import{G as R}from"./GuideContext-ByBrrezk.js";/* empty css               *//* empty css               */const L={独立尺寸:`import { Pagination, Space, Switch, Tag } from '@ds/react-arco';

<Space wrap size={24}>
  <Tag size="small" color="green">
    小号标签 · 20
  </Tag>
  <Space>
    <Switch size="small" defaultChecked />
    小号开关 · 16
  </Space>
  <Pagination total={60} />
</Space>`},N={标题与段落:`<Typography.Title heading={5} style={{ marginTop: 0 }}>
  区块标题
</Typography.Title>
<Typography.Paragraph>
  正文段落，可以包含 <Typography.Text code>code</Typography.Text>、
  <Typography.Text mark>标记</Typography.Text>、<Typography.Text bold>加粗</Typography.Text>、
  <Typography.Text type="secondary">次要文字</Typography.Text>。
</Typography.Paragraph>`,"可复制、可编辑、省略":`<Typography.Paragraph copyable>可以复制的文字</Typography.Paragraph>
<Typography.Paragraph editable={{}}>点击右侧图标可以编辑</Typography.Paragraph>
<Typography.Paragraph ellipsis={{ rows: 1, showTooltip: true }} style={{ maxWidth: 320 }}>
  这是一段很长很长的文字，超出一行之后会被省略，悬停时显示完整内容。
</Typography.Paragraph>`},O={行选择:`const tableData = [
  { key: '1', name: '客户管理', status: '进行中', owner: '张三', amount: 12345.6 },
  { key: '2', name: '订单中心', status: '已完成', owner: '李四', amount: 980 },
  { key: '3', name: '库存盘点', status: '待处理', owner: '王五', amount: 5600 },
];

const tableColumns = [
  { title: '名称', dataIndex: 'name', width: 180 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 120,
    render: (status: string) => (
      <Tag size="small" color={status === '已完成' ? 'green' : status === '待处理' ? 'orange' : 'arcoblue'}>
        {status}
      </Tag>
    ),
  },
  { title: '负责人', dataIndex: 'owner', width: 120 },
  {
    title: '金额',
    dataIndex: 'amount',
    width: 160,
    align: 'right' as const,
    sorter: (a: (typeof tableData)[number], b: (typeof tableData)[number]) => a.amount - b.amount,
    render: (amount: number) => \`¥\${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}\`,
  },
];

<Table
  columns={tableColumns}
  data={tableData}
  pagination={false}
  rowSelection={{ type: 'checkbox' }}
/>`,斑马纹:`const tableData = [
  { key: '1', name: '客户管理', status: '进行中', owner: '张三', amount: 12345.6 },
  { key: '2', name: '订单中心', status: '已完成', owner: '李四', amount: 980 },
  { key: '3', name: '库存盘点', status: '待处理', owner: '王五', amount: 5600 },
];

const tableColumns = [
  { title: '名称', dataIndex: 'name', width: 180 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 120,
    render: (status: string) => (
      <Tag size="small" color={status === '已完成' ? 'green' : status === '待处理' ? 'orange' : 'arcoblue'}>
        {status}
      </Tag>
    ),
  },
  { title: '负责人', dataIndex: 'owner', width: 120 },
  {
    title: '金额',
    dataIndex: 'amount',
    width: 160,
    align: 'right' as const,
    sorter: (a: (typeof tableData)[number], b: (typeof tableData)[number]) => a.amount - b.amount,
    render: (amount: number) => \`¥\${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}\`,
  },
];

<Table stripe columns={tableColumns} data={tableData} pagination={false} />`,单元格分割线:`const tableData = [
  { key: '1', name: '客户管理', status: '进行中', owner: '张三', amount: 12345.6 },
  { key: '2', name: '订单中心', status: '已完成', owner: '李四', amount: 980 },
  { key: '3', name: '库存盘点', status: '待处理', owner: '王五', amount: 5600 },
];

const tableColumns = [
  { title: '名称', dataIndex: 'name', width: 180 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 120,
    render: (status: string) => (
      <Tag size="small" color={status === '已完成' ? 'green' : status === '待处理' ? 'orange' : 'arcoblue'}>
        {status}
      </Tag>
    ),
  },
  { title: '负责人', dataIndex: 'owner', width: 120 },
  {
    title: '金额',
    dataIndex: 'amount',
    width: 160,
    align: 'right' as const,
    sorter: (a: (typeof tableData)[number], b: (typeof tableData)[number]) => a.amount - b.amount,
    render: (amount: number) => \`¥\${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}\`,
  },
];

<Table border={{ cell: true }} columns={tableColumns} data={tableData} pagination={false} />`,固定列:`import { Button, Table, Tag } from '@ds/react-arco';

const tableData = [
  { key: '1', name: '客户管理', status: '进行中', owner: '张三', amount: 12345.6 },
  { key: '2', name: '订单中心', status: '已完成', owner: '李四', amount: 980 },
  { key: '3', name: '库存盘点', status: '待处理', owner: '王五', amount: 5600 },
];

const tableColumns = [
  { title: '名称', dataIndex: 'name', width: 180 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 120,
    render: (status: string) => (
      <Tag size="small" color={status === '已完成' ? 'green' : status === '待处理' ? 'orange' : 'arcoblue'}>
        {status}
      </Tag>
    ),
  },
  { title: '负责人', dataIndex: 'owner', width: 120 },
  {
    title: '金额',
    dataIndex: 'amount',
    width: 160,
    align: 'right' as const,
    sorter: (a: (typeof tableData)[number], b: (typeof tableData)[number]) => a.amount - b.amount,
    render: (amount: number) => \`¥\${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}\`,
  },
];

<Table
  columns={[
    { ...tableColumns[0], fixed: 'left' },
    ...tableColumns.slice(1),
    { title: '备注', dataIndex: 'note', width: 300 },
    {
      title: '操作',
      fixed: 'right',
      width: 100,
      render: () => (
        <Button type="text" size="mini">
          编辑
        </Button>
      ),
    },
  ]}
  data={tableData}
  scroll={{ x: 1000 }}
  pagination={false}
/>`},V={颜色:`<Tag color="gray">灰</Tag>
<Tag color="blue">蓝</Tag>
<Tag color="green">绿</Tag>
<Tag color="orange">橙</Tag>
<Tag color="red">红</Tag>
<Tag color="gold">黄</Tag>
<Tag color="purple">紫</Tag>
<Tag color="cyan">青</Tag>`,描边:`<Tag bordered>默认</Tag>
<Tag bordered color="gray">灰</Tag>
<Tag bordered color="blue">蓝</Tag>
<Tag bordered color="green">绿</Tag>
<Tag bordered color="orange">橙</Tag>
<Tag bordered color="red">红</Tag>
<Tag bordered color="gold">黄</Tag>
<Tag bordered color="purple">紫</Tag>
<Tag bordered color="cyan">青</Tag>`,可关闭标签:`<Tag closable>已选项一</Tag>
<Tag closable>已选项二</Tag>`},F={内容类型:`import { Avatar } from '@ds/react-arco';
import { IconUser } from '@ds/react-arco/icon';

<Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-blue)' }}>林</Avatar>
<Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-cyan)' }}>
  <IconUser />
</Avatar>
<Avatar>
  <img src="/images/avatar.jpg" alt="陈晨" />
</Avatar>`,头像组:`<Avatar.Group
  size={32}
  maxCount={3}
  maxStyle={{
    backgroundColor: 'var(--ds-color-fill-person-group)',
    color: 'var(--ds-color-text-selected)',
  }}
>
  <Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-blue)' }}>林</Avatar>
  <Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-cyan)' }}>陈</Avatar>
  <Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-purple)' }}>周</Avatar>
  <Avatar style={{ backgroundColor: 'var(--ds-color-fill-avatar-orange)' }}>王</Avatar>
  <Avatar>
    <img src="/images/avatar.jpg" alt="孙悦" />
  </Avatar>
</Avatar.Group>`,更换头像:`import { Avatar, Space } from '@ds/react-arco';
import { IconCamera, IconEdit } from '@ds/react-arco/icon';

<Space size={32}>
  <Avatar size={56} triggerIcon={<IconCamera />} onClick={() => {}}>
    <img src="/images/avatar.jpg" alt="林宁" />
  </Avatar>
  <Avatar size={56} triggerType="mask" triggerIcon={<IconEdit />} onClick={() => {}}>
    <img src="/images/avatar.jpg" alt="林宁" />
  </Avatar>
</Space>`,自动调整字号:`function NameAvatar({ name }: { name: string }) {
  return (
    <Avatar key={name} size={64} autoFixFontSize>
      {name}
    </Avatar>
  );
}

<NameAvatar name="设计组" />`},E={完整日历:'<Calendar defaultValue="2026-11-27" />'},H={边框与悬停:`<Card bordered={false} hoverable title="订单中心">
  今日收到 128 笔订单，已发货 116 笔。
</Card>`,简洁卡片:`import { Avatar, Button, Card, Space } from '@ds/react-arco';

<Card>
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
    <Space>
      <Avatar size={32}>林</Avatar>
      林宁
    </Space>
    <Button type="text" size="small">
      查看分工
    </Button>
  </div>
</Card>`,图文与操作:`import { Avatar, Button, Card } from '@ds/react-arco';

<Card
  cover={<img src="/images/cover.jpg" alt="夕阳下的丘陵与农舍" />}
  actions={[
    <Button key="save" type="text" size="small">
      收藏
    </Button>,
  ]}
>
  <Card.Meta
    title="丘陵上的黄昏"
    description="太阳快落山时，柏树的影子越过小路，一直伸到远处的麦田。"
    avatar={<Avatar size={24}>林</Avatar>}
  />
</Card>`,栅格布局:`<div
  style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(212px, 1fr))',
    gap: 'var(--ds-space-16)',
  }}
>
  <Card title="上海仓">8 笔待发货</Card>
  <Card title="杭州仓">4 笔待发货</Card>
  <Card title="北京仓">已全部发货</Card>
  <Card title="广州仓">已全部发货</Card>
</div>`,加载状态:`import { Card, Skeleton } from '@ds/react-arco';

<Card title="订单中心">
  <Skeleton animation loading text={{ rows: 2 }}>
    今日收到 128 笔订单，已发货 116 笔。
  </Skeleton>
</Card>`,内嵌网格:`<Card title="各仓发货进度">
  <Card.Grid hoverable style={{ width: '50%', padding: 'var(--ds-space-16)' }}>
    上海仓：8 笔待发货
  </Card.Grid>
  <Card.Grid hoverable style={{ width: '50%', padding: 'var(--ds-space-16)' }}>
    杭州仓：4 笔待发货
  </Card.Grid>
</Card>`,嵌套卡片:`<Card title="上海仓">
  <Space direction="vertical" size={12} style={{ width: '100%' }}>
    <Card size="small" title="待打包">
      5 笔订单，16:30 前完成打包。
    </Card>
    <Card size="small" title="待揽收">
      3 笔订单，17:00 交接揽收。
    </Card>
  </Space>
</Card>`,带页签:`import { Card, Tabs } from '@ds/react-arco';

<Card title="发货进度">
  <Tabs defaultActiveTab="pending">
    <Tabs.TabPane key="pending" title="待发货 12">
      上海仓 8 笔，杭州仓 4 笔。
    </Tabs.TabPane>
    <Tabs.TabPane key="shipped" title="已发货 116">
      已签收 92 笔，运输中 24 笔。
    </Tabs.TabPane>
  </Tabs>
</Card>`},K={自动播放:`const slides = [
  <img key="1" src="/images/cover-1.jpg" alt="第一张图片的说明" />,
  <img key="2" src="/images/cover-2.jpg" alt="第二张图片的说明" />,
];

<Carousel
  autoPlay={{ interval: 4000, hoverToPause: true }}
  indicatorType="line"
  style={{ width: 600, height: 375 }}
>
  {slides}
</Carousel>`,淡入淡出:`const slides = [
  <img key="1" src="/images/cover-1.jpg" alt="第一张图片的说明" />,
  <img key="2" src="/images/cover-2.jpg" alt="第二张图片的说明" />,
];

<Carousel animation="fade" showArrow="always" style={{ width: 600, height: 375 }}>
  {slides}
</Carousel>`,纵向切换:`const slides = [
  <img key="1" src="/images/cover-1.jpg" alt="第一张图片的说明" />,
  <img key="2" src="/images/cover-2.jpg" alt="第二张图片的说明" />,
];

<Carousel
  direction="vertical"
  indicatorPosition="right"
  style={{ width: 600, height: 375 }}
>
  {slides}
</Carousel>`},G={手风琴:`<Collapse accordion defaultActiveKey={['1']}>
  <Collapse.Item name="1" header="基本信息">
    客户管理项目由林宁负责，计划于 12 月 28 日交付。
  </Collapse.Item>
  <Collapse.Item name="2" header="交付要求">
    提交验收报告和使用手册。
  </Collapse.Item>
  <Collapse.Item name="3" disabled header="历史记录（暂无）">
    暂无记录
  </Collapse.Item>
</Collapse>`,右侧图标:`<Collapse expandIconPosition="right" defaultActiveKey={['1']}>
  <Collapse.Item name="1" header="基本信息">
    客户管理项目由林宁负责，计划于 12 月 28 日交付。
  </Collapse.Item>
  <Collapse.Item name="2" header="交付要求">
    提交验收报告和使用手册。
  </Collapse.Item>
  <Collapse.Item name="3" disabled header="历史记录（暂无）">
    暂无记录
  </Collapse.Item>
</Collapse>`},W={嵌套回复:`import { Avatar, Comment } from '@ds/react-arco';

<Comment
  avatar={<Avatar size={32}>林</Avatar>}
  author="林宁"
  datetime="昨天 16:20"
  content="上海仓的 8 笔订单几点揽收？"
>
  <Comment
    avatar={<Avatar size={32}>陈</Avatar>}
    author="陈晨"
    datetime="昨天 16:32"
    content="已联系快递员，17:00 到仓。"
  >
    <Comment
      avatar={<Avatar size={32}>周</Avatar>}
      author="周晴"
      datetime="昨天 16:40"
      content="8 笔订单都已打包，等快递员到仓就可以交接。"
    />
  </Comment>
</Comment>`,评论列表:`import { Avatar, Comment, List } from '@ds/react-arco';

const comments = [
  { author: '林宁', datetime: '14:20', content: '已完成整理需求清单。' },
  { author: '陈晨', datetime: '15:30', content: '已完成确认交付范围。' },
  { author: '周晴', datetime: '16:05', content: '已完成更新项目计划。' },
];

<List
  dataSource={comments}
  render={({ author, datetime, content }) => (
    <List.Item key={author}>
      <Comment
        align={{ datetime: 'right' }}
        avatar={<Avatar size={32}>{author[0]}</Avatar>}
        author={author}
        datetime={datetime}
        content={content}
      />
    </List.Item>
  )}
/>`,回复编辑器:`import { useState } from 'react';
import { Avatar, Button, Comment, Input, Space } from '@ds/react-arco';

function ReplyComment() {
  const [draft, setDraft] = useState('');
  const [replies, setReplies] = useState<string[]>([]);
  const send = () => {
    setReplies([...replies, draft.trim()]);
    setDraft('');
  };
  return (
    <Comment
      avatar={<Avatar size={32}>林</Avatar>}
      author="林宁"
      datetime="昨天 16:20"
      content="上海仓的 8 笔订单几点揽收？"
    >
      {replies.map((content, i) => (
        <Comment
          key={i}
          avatar={<Avatar size={32}>我</Avatar>}
          author="我"
          datetime="刚刚"
          content={content}
        />
      ))}
      <Input.TextArea
        value={draft}
        onChange={setDraft}
        placeholder="回复林宁"
        aria-label="回复林宁"
        maxLength={100}
        showWordLimit
      />
      <Space style={{ marginTop: 'var(--ds-space-8)' }}>
        <Button size="small" onClick={() => setDraft('')}>
          取消
        </Button>
        <Button type="primary" size="small" disabled={!draft.trim()} onClick={send}>
          发表回复
        </Button>
      </Space>
    </Comment>
  );
}`},$={"单列、标签在上":`const desc = [
  { label: '名称', value: '客户管理' },
  { label: '负责人', value: '张三' },
  { label: '创建时间', value: '2026-11-27 14:30' },
  { label: '状态', value: '进行中' },
  { label: '金额', value: '¥12,345.00' },
  { label: '备注', value: '-' },
];

<Descriptions column={1} layout="vertical" data={desc.slice(0, 3)} />`,跨列字段:`const desc = [
  { label: '名称', value: '客户管理' },
  { label: '负责人', value: '张三' },
  { label: '创建时间', value: '2026-11-27 14:30' },
  { label: '状态', value: '进行中' },
  { label: '金额', value: '¥12,345.00' },
  { label: '备注', value: '-' },
];

<Descriptions
  border
  column={2}
  data={[
    ...desc.slice(0, 2),
    { label: '备注', value: '合同已签署，请在本周内完成首次交接。', span: 2 },
  ]}
/>`},U={无访问权限:'<Empty description="暂无查看权限，请联系项目管理员开通。" />'},_={成组预览:`import { Image, Space } from '@ds/react-arco';

<Image.PreviewGroup>
  <Space size={12}>
    <Image width={168} src="/images/cover-1.jpg" alt="第一张图片的说明" />
    <Image width={168} src="/images/cover-2.jpg" alt="第二张图片的说明" />
  </Space>
</Image.PreviewGroup>`,加载失败:`<Image
  width={220}
  height={138}
  src="/images/cover.jpg"
  alt="封面不可用"
  error="封面加载失败"
/>`},q={头像与操作:`import { useState } from 'react';
import { Avatar, Button, List } from '@ds/react-arco';

const tasks = [
  { title: '整理需求清单', owner: '林宁', due: '今天 18:00 前完成' },
  { title: '确认交付范围', owner: '陈晨', due: '明天 12:00 前完成' },
  { title: '更新项目计划', owner: '周晴', due: '12-20 前完成' },
];

function TaskList() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <List
      header={\`待办事项 · 已完成 \${done.length}/\${tasks.length}\`}
      dataSource={tasks}
      render={({ title, owner, due }) => {
        const checked = done.includes(title);
        return (
          <List.Item
            key={title}
            actions={[
              <Button
                key="toggle"
                type="text"
                size="small"
                onClick={() => setDone(checked ? done.filter((t) => t !== title) : [...done, title])}
              >
                {checked ? '撤销' : '完成'}
              </Button>,
            ]}
          >
            <List.Item.Meta
              avatar={<Avatar size={32}>{owner[0]}</Avatar>}
              title={title}
              description={\`\${owner} · \${checked ? '已完成' : due}\`}
            />
          </List.Item>
        );
      }}
    />
  );
}`,分页浏览:`const tasks = [
  ['林宁', '整理需求清单', '今天 18:00 前完成'],
  ['陈晨', '确认交付范围', '明天 12:00 前完成'],
  ['周晴', '更新项目计划', '12-20 前完成'],
];

<List
  pagination={{ pageSize: 2 }}
  dataSource={tasks}
  render={([name, task]) => (
    <List.Item key={task} extra={name}>
      {task}
    </List.Item>
  )}
/>`,无边框:`const tasks = [
  ['林宁', '整理需求清单', '今天 18:00 前完成'],
  ['陈晨', '确认交付范围', '明天 12:00 前完成'],
  ['周晴', '更新项目计划', '12-20 前完成'],
];

<List
  bordered={false}
  dataSource={tasks}
  render={([name, task]) => (
    <List.Item key={task} extra={name}>
      {task}
    </List.Item>
  )}
/>`},J={点击与关闭:`import { useState } from 'react';
import { Button, Popover, Space } from '@ds/react-arco';

function Permissions() {
  const [open, setOpen] = useState(false);
  return (
    <Popover
      trigger="click"
      popupVisible={open}
      onVisibleChange={setOpen}
      title="访问范围"
      content={
        <Space direction="vertical">
          仅项目成员可查看附件。
          <Button size="small" onClick={() => setOpen(false)}>
            知道了
          </Button>
        </Space>
      }
    >
      <Button>查看权限</Button>
    </Popover>
  );
}`,弹出方向:`<Popover position="left" title="访问范围" content="仅项目成员可见">
  <Button>左侧</Button>
</Popover>
<Popover position="top" title="访问范围" content="仅项目成员可见">
  <Button>上方</Button>
</Popover>
<Popover position="bottom" title="访问范围" content="仅项目成员可见">
  <Button>下方</Button>
</Popover>
<Popover position="right" title="访问范围" content="仅项目成员可见">
  <Button>右侧</Button>
</Popover>`},Q={数值动画:'<Statistic countUp title="已发货" value={1260} groupSeparator suffix="笔" />',加载占位:`import { Space, Statistic } from '@ds/react-arco';

<Space wrap size={40}>
  <Statistic loading title="加载中" value={1260} />
  <Statistic title="加载完成" value={1260} suffix="笔" groupSeparator />
</Space>`},X={可关闭页签:`import { useState } from 'react';
import { Tabs } from '@ds/react-arco';

function OrderTabs() {
  const [opened, setOpened] = useState(['订单明细', '物流信息', '售后记录']);
  const [active, setActive] = useState(opened[0]);
  const close = (key: string) => {
    const rest = opened.filter((x) => x !== key);
    // 关闭当前页签后，选中相邻的页签
    if (key === active) setActive(rest[opened.indexOf(key)] ?? rest[rest.length - 1]);
    setOpened(rest);
  };
  return (
    <Tabs
      type="card"
      editable
      showAddButton={false}
      activeTab={active}
      onChange={setActive}
      onDeleteTab={close}
    >
      {opened.map((title) => (
        <Tabs.TabPane key={title} title={title}>
          {title}的内容
        </Tabs.TabPane>
      ))}
    </Tabs>
  );
}`,左侧页签:`<Tabs tabPosition="left">
  <Tabs.TabPane key="profile" title="个人资料">
    林宁 · 产品中心
  </Tabs.TabPane>
  <Tabs.TabPane key="notice" title="通知设置">
    接收每周业务摘要
  </Tabs.TabPane>
</Tabs>`},Y={待处理节点:`<Timeline pending="等待签收">
  <Timeline.Item>已出库</Timeline.Item>
  <Timeline.Item>运输中</Timeline.Item>
</Timeline>`,横向进度:`<Timeline direction="horizontal">
  <Timeline.Item>已下单</Timeline.Item>
  <Timeline.Item>已出库</Timeline.Item>
  <Timeline.Item>已揽收</Timeline.Item>
</Timeline>`},Z={四个方向:`<Tooltip position="top" content="一句补充说明">
  <Button>上方</Button>
</Tooltip>
<Tooltip position="bottom" content="一句补充说明">
  <Button>下方</Button>
</Tooltip>
<Tooltip position="left" content="一句补充说明">
  <Button>左侧</Button>
</Tooltip>
<Tooltip position="right" content="一句补充说明">
  <Button>右侧</Button>
</Tooltip>`,点击触发:`<Tooltip trigger="click" content="包含已归档项目">
  <Button>项目总数</Button>
</Tooltip>`},nn={父子联动:`const departments = [
  {
    key: 'dept',
    title: '产品中心',
    children: [
      { key: 'design', title: '体验设计' },
      { key: 'dev', title: '产品研发' },
    ],
  },
  {
    key: 'ops',
    title: '运营中心',
    children: [
      { key: 'sales', title: '市场运营' },
      { key: 'biz', title: '业务运营' },
    ],
  },
];

<Tree
  blockNode
  defaultExpandedKeys={['dept', 'ops']}
  treeData={departments}
  checkable
  defaultCheckedKeys={['design']}
/>`,独立勾选:`const departments = [
  {
    key: 'dept',
    title: '产品中心',
    children: [
      { key: 'design', title: '体验设计' },
      { key: 'dev', title: '产品研发' },
    ],
  },
  {
    key: 'ops',
    title: '运营中心',
    children: [
      { key: 'sales', title: '市场运营' },
      { key: 'biz', title: '业务运营' },
    ],
  },
];

<Tree
  blockNode
  defaultExpandedKeys={['dept', 'ops']}
  treeData={departments}
  checkable
  checkStrictly
  defaultCheckedKeys={['dept']}
/>`,层级连线:`const departments = [
  {
    key: 'dept',
    title: '产品中心',
    children: [
      { key: 'design', title: '体验设计' },
      { key: 'dev', title: '产品研发' },
    ],
  },
  {
    key: 'ops',
    title: '运营中心',
    children: [
      { key: 'sales', title: '市场运营' },
      { key: 'biz', title: '业务运营' },
    ],
  },
];

<Tree blockNode defaultExpandedKeys={['dept', 'ops']} treeData={departments} showLine />`},en={控件类型:`import { DatePicker, Input, InputNumber, Select } from '@ds/react-arco';

const options = ['选项一', '选项二', '选项三'];

<Input aria-label="名称" placeholder="请输入名称" style={{ width: 180 }} />
<Select aria-label="类型" placeholder="请选择类型" options={options} style={{ width: 160 }} />
<InputNumber aria-label="数量" placeholder="请输入数量" style={{ width: 140 }} />
<DatePicker aria-label="日期" style={{ width: 180 }} />`,错误与警告:`<Input status="error" defaultValue="校验错误" aria-label="错误示例" style={{ width: 220 }} />
<Input status="warning" defaultValue="校验警告" aria-label="警告示例" style={{ width: 220 }} />`,多行与清除:`import { Input, Space } from '@ds/react-arco';

<Space direction="vertical" style={{ width: '100%' }}>
  <Input allowClear defaultValue="可清除的内容" style={{ width: '100%', maxWidth: 280 }} />
  <Input.TextArea placeholder="请输入备注" style={{ maxWidth: 480 }} />
</Space>`},tn={禁用状态:`<Space direction="vertical" size={24}>
  <Space wrap size={24}>
    <Checkbox disabled>未选禁用</Checkbox>
    <Checkbox disabled defaultChecked>
      选中禁用
    </Checkbox>
    <Checkbox disabled indeterminate>
      半选禁用
    </Checkbox>
  </Space>
  <Space wrap size={24}>
    <Radio disabled>未选禁用</Radio>
    <Radio disabled checked>
      选中禁用
    </Radio>
  </Space>
</Space>`},an={行内查询:`import { Button, Form, Input, Message, Space } from '@ds/react-arco';

<Form layout="inline" onSubmit={() => Message.success('已应用查询条件')}>
  <Form.Item field="name">
    <Input placeholder="项目名称" allowClear />
  </Form.Item>
  <Form.Item>
    <Space>
      <Button type="primary" htmlType="submit">
        查询
      </Button>
      <Button htmlType="reset">重置</Button>
    </Space>
  </Form.Item>
</Form>`},on={限定候选项:`const cities = ['北京', '上海', '广州', '深圳', '杭州', '宁波'];

<AutoComplete
  strict
  placeholder="从建议中选取城市"
  data={cities}
  allowClear
/>`,邮箱补全:`import { useState } from 'react';
import { AutoComplete } from '@ds/react-arco';

function EmailSuggestions() {
  const [email, setEmail] = useState('');
  const user = email.split('@')[0];
  return (
    <AutoComplete
      allowClear
      placeholder="输入用户名"
      value={email}
      onChange={setEmail}
      data={
        user
          ? ['example.com', 'example.org', 'example.net'].map((domain) => user + '@' + domain)
          : []
      }
    />
  );
}`},rn={任意层级:`const regions = [
  {
    value: 'gd',
    label: '广东',
    children: [
      {
        value: 'sz',
        label: '深圳',
        children: [
          { value: 'ns', label: '南山区' },
          { value: 'ft', label: '福田区' },
        ],
      },
      { value: 'gz', label: '广州', children: [{ value: 'th', label: '天河区' }] },
    ],
  },
  {
    value: 'zj',
    label: '浙江',
    children: [{ value: 'hz', label: '杭州', children: [{ value: 'xh', label: '西湖区' }] }],
  },
];

<Cascader
  allowClear
  options={regions}
  placeholder="请选择地区"
  changeOnSelect
/>`,多选地区:`const regions = [
  {
    value: 'gd',
    label: '广东',
    children: [
      {
        value: 'sz',
        label: '深圳',
        children: [
          { value: 'ns', label: '南山区' },
          { value: 'ft', label: '福田区' },
        ],
      },
      { value: 'gz', label: '广州', children: [{ value: 'th', label: '天河区' }] },
    ],
  },
  {
    value: 'zj',
    label: '浙江',
    children: [{ value: 'hz', label: '杭州', children: [{ value: 'xh', label: '西湖区' }] }],
  },
];

<Cascader
  allowClear
  options={regions}
  placeholder="请选择地区"
  mode="multiple"
  maxTagCount={1}
/>`,搜索地区:`const regions = [
  {
    value: 'gd',
    label: '广东',
    children: [
      {
        value: 'sz',
        label: '深圳',
        children: [
          { value: 'ns', label: '南山区' },
          { value: 'ft', label: '福田区' },
        ],
      },
      { value: 'gz', label: '广州', children: [{ value: 'th', label: '天河区' }] },
    ],
  },
  {
    value: 'zj',
    label: '浙江',
    children: [{ value: 'hz', label: '杭州', children: [{ value: 'xh', label: '西湖区' }] }],
  },
];

<Cascader allowClear options={regions} placeholder="请选择地区" showSearch />`},sn={"RGB 与透明度":'<ColorPicker format="rgb" defaultValue="#1B66D1" showText />',仅限实色:'<ColorPicker disabledAlpha showPreset defaultValue="#1B66D1" showText />'},ln={批量粘贴:`<InputTag allowClear placeholder="添加标签" tokenSeparators={[',', '，']} />`,折叠多项:`<InputTag
  allowClear
  placeholder="添加标签"
  maxTagCount={2}
  defaultValue={['采购', '销售', '运营', '财务']}
/>`,拖动排序:`<InputTag
  allowClear
  placeholder="添加标签"
  dragToSort
  defaultValue={['采购', '销售', '运营']}
/>`},cn={数字校验:`import { Message, VerificationCode } from '@ds/react-arco';

<VerificationCode
  length={6}
  validate={({ inputValue }) => /^\\d*$/.test(inputValue)}
  onFinish={() => Message.success('已填满六位')}
/>`,分组输入:`<VerificationCode
  length={6}
  separator={({ index }) => (index === 2 ? '–' : null)}
/>`,掩码显示:"<VerificationCode masked length={4} style={{ width: '100%', maxWidth: 220 }} />"},dn={关联任务:`<Mentions
  prefix="#"
  options={['核对订单', '打印面单', '联系揽收']}
  placeholder="输入 # 关联任务"
/>`,多行留言:`const members = ['林宁', '陈晨', '周晴', '王凡', '赵琳', '孙羽', '郑浩', '刘茜'];

<Mentions
  options={members}
  autoSize={{ minRows: 3, maxRows: 5 }}
  maxLength={80}
  showWordLimit
  placeholder="留言，输入 @ 提及成员"
/>`},un={整星与清除:"<Rate allowClear defaultValue={3} />",分级说明:"<Rate grading defaultValue={4} tooltips={['很差', '较差', '一般', '满意', '非常满意']} />"},mn={固定刻度:`<Slider
  onlyMarkValue
  max={30}
  marks={{ 0: '当天', 7: '7 天', 14: '14 天', 30: '30 天' }}
  defaultValue={7}
/>`,数值输入:"<Slider showInput defaultValue={30} />"},pn={时分秒:"<TimePicker allowClear style={{ width: 200 }} />",时间范围:'<TimePicker.RangePicker format="HH:mm" />',固定间隔:'<TimePicker format="HH:mm" step={{ minute: 15 }} />',营业时段:`<TimePicker
  format="HH:mm"
  disabledHours={() => [0, 1, 2, 3, 4, 5, 6, 7, 8, 18, 19, 20, 21, 22, 23]}
/>`},gn={搜索成员:`const members = ['林宁', '陈晨', '周晴', '王凡', '赵琳', '孙羽', '郑浩', '刘茜'];

const people = members.map((value) => ({ key: value, value }));

<Transfer
  titleTexts={['候选', '已选']}
  dataSource={people}
  defaultTargetKeys={['周晴', '陈晨']}
  showSearch
/>`,单向移入:`const members = ['林宁', '陈晨', '周晴', '王凡', '赵琳', '孙羽', '郑浩', '刘茜'];

const people = members.map((value) => ({ key: value, value }));

<Transfer
  titleTexts={['候选', '已选']}
  dataSource={people}
  defaultTargetKeys={['周晴', '陈晨']}
  oneWay
/>`,精简模式:`const members = ['林宁', '陈晨', '周晴', '王凡', '赵琳', '孙羽', '郑浩', '刘茜'];

const people = members.map((value) => ({ key: value, value }));

<Transfer
  titleTexts={['候选', '已选']}
  dataSource={people}
  defaultTargetKeys={['周晴', '陈晨']}
  simple
/>`,分页选择:`const members = ['林宁', '陈晨', '周晴', '王凡', '赵琳', '孙羽', '郑浩', '刘茜'];

const people = members.map((value) => ({ key: value, value }));

<Transfer
  titleTexts={['候选', '已选']}
  dataSource={people}
  defaultTargetKeys={['周晴', '陈晨']}
  pagination={{ pageSize: 3 }}
/>`},hn={勾选多个部门:`const tree = [
  {
    key: '0',
    title: '总部',
    children: [
      { key: '0-0', title: '产品部' },
      { key: '0-1', title: '销售部' },
    ],
  },
];

<TreeSelect
  allowClear
  placeholder="请选择部门"
  treeData={tree}
  treeProps={{ defaultExpandedKeys: ['0'] }}
  treeCheckable
/>`,搜索节点:`const tree = [
  {
    key: '0',
    title: '总部',
    children: [
      { key: '0-0', title: '产品部' },
      { key: '0-1', title: '销售部' },
    ],
  },
];

<TreeSelect
  allowClear
  placeholder="请选择部门"
  treeData={tree}
  treeProps={{ defaultExpandedKeys: ['0'] }}
  showSearch
/>`,独立勾选:`const tree = [
  {
    key: '0',
    title: '总部',
    children: [
      { key: '0-0', title: '产品部' },
      { key: '0-1', title: '销售部' },
    ],
  },
];

<TreeSelect
  allowClear
  placeholder="请选择部门"
  treeData={tree}
  treeProps={{ defaultExpandedKeys: ['0'] }}
  treeCheckable
  treeCheckStrictly
/>`},bn={拖拽上传:'<Upload drag action="/api/upload" accept=".xlsx" tip="仅支持 .xlsx 文件" />',限制数量:'<Upload multiple limit={2} action="/api/upload" accept=".pdf" tip="最多 2 份 PDF" />'},vn={标题与说明:`<Alert
  type="warning"
  title="部分订单缺少地址"
  content="请补充 3 笔订单的收货地址后再打印面单。"
/>`,关闭与恢复:'<Alert type="error" title="暂无权限" content="请联系管理员开通查看权限。" closable />',内联操作:`import { Alert, Button } from '@ds/react-arco';

<Alert
  type="warning"
  content="订单同步中断，请重试。"
  action={
    <Button size="small" onClick={() => {}}>
      重试
    </Button>
  }
/>`},yn={查看详情:`import { useState } from 'react';
import { Button, Descriptions, Drawer } from '@ds/react-arco';

const project = [
  { label: '项目名称', value: '客户管理' },
  { label: '负责人', value: '林宁' },
  { label: '交付日期', value: '2026-12-28' },
];

function ProjectDetail() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>查看详情</Button>
      <Drawer
        title="项目详情"
        visible={open}
        width={480}
        footer={null}
        onCancel={() => setOpen(false)}
      >
        <Descriptions column={1} data={project} />
      </Drawer>
    </>
  );
}`,底部抽屉:`import { useState } from 'react';
import { Button, Descriptions, Drawer } from '@ds/react-arco';

const project = [
  { label: '项目名称', value: '客户管理' },
  { label: '负责人', value: '林宁' },
  { label: '交付日期', value: '2026-12-28' },
];

function BottomDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>查看详情</Button>
      <Drawer
        title="项目详情"
        placement="bottom"
        visible={open}
        height={280}
        footer={null}
        onCancel={() => setOpen(false)}
      >
        <Descriptions column={1} data={project} />
      </Drawer>
    </>
  );
}`},fn={实际触发:`import { Button, Message, Space } from '@ds/react-arco';

<Space wrap>
  <Button onClick={() => Message.success('已保存')}>成功</Button>
  <Button onClick={() => Message.error('保存失败，请稍后重试')}>失败</Button>
  <Button onClick={() => Message.warning('还有未填写的必填项')}>警告</Button>
  <Button onClick={() => Message.info('已复制')}>信息</Button>
</Space>`,手动关闭:`<Button onClick={() => Message.info({ content: '筛选条件已保存', closable: true })}>
  保存筛选
</Button>`,更新同一条提示:`<Button
  onClick={() => {
    Message.loading({ id: 'import', content: '正在导入订单' });
    setTimeout(
      () => Message.success({ id: 'import', content: '已导入 12 笔订单' }),
      1200,
    );
  }}
>
  导入订单
</Button>`},kn={确认弹窗:`import { Button, Message, Modal } from '@ds/react-arco';

<Button
  status="danger"
  onClick={() =>
    Modal.confirm({
      title: '删除项目「客户管理」？',
      content: '删除后不可恢复。',
      okText: '删除',
      okButtonProps: { status: 'danger' },
      onOk: () =>
        new Promise<void>((resolve) =>
          setTimeout(() => {
            Message.success('已删除');
            resolve();
          }, 600),
        ),
    })
  }
>
  删除示例项目
</Button>`,信息说明:`<Button
  onClick={() =>
    Modal.info({
      title: '导入说明',
      content: '使用第一行作为列名，空白行将被跳过。',
      okText: '知道了',
    })
  }
>
  查看导入说明
</Button>`},Tn={实际触发:`import { Button, Notification, Space } from '@ds/react-arco';

<Space wrap>
  <Button
    onClick={() =>
      Notification.success({
        title: '导入完成',
        content: '成功 98 条，失败 2 条。',
        duration: 0,
      })
    }
  >
    导入完成
  </Button>
  <Button
    onClick={() =>
      Notification.info({
        title: '导出任务已完成',
        content: '文件已生成，可前往下载中心查看。',
        duration: 0,
      })
    }
  >
    导出完成
  </Button>
  <Button
    onClick={() =>
      Notification.error({
        title: '同步失败',
        content: '与外部系统的连接已断开。',
        duration: 0,
      })
    }
  >
    同步失败
  </Button>
</Space>`,弹出位置:`<Button
  onClick={() =>
    Notification.info({
      // 可选 topLeft、topRight、bottomLeft、bottomRight
      position: 'topLeft',
      title: '任务提醒',
      content: '本周发货报表已生成。',
    })
  }
>
  左上
</Button>`,更新进度:`<Button
  onClick={() => {
    Notification.info({
      id: 'export',
      title: '正在导出',
      content: '正在整理订单记录。',
      duration: 0,
    });
    setTimeout(
      () =>
        Notification.success({
          id: 'export',
          title: '导出完成',
          content: '共导出 128 条记录。',
          duration: 0,
        }),
      1200,
    );
  }}
>
  模拟导出
</Button>`},Cn={异步确认:`import { Button, Message, Popconfirm } from '@ds/react-arco';

<Popconfirm
  title="将此任务归档？"
  okText="归档"
  onOk={() =>
    new Promise<void>((resolve) =>
      setTimeout(() => {
        Message.success('已归档');
        resolve();
      }, 800),
    )
  }
>
  <Button>归档任务</Button>
</Popconfirm>`,弹出方向:`<Popconfirm position="top" title="标为已读？" onOk={() => {}}>
  <Button>上方</Button>
</Popconfirm>
<Popconfirm position="bottom" title="标为已读？" onOk={() => {}}>
  <Button>下方</Button>
</Popconfirm>
<Popconfirm position="left" title="标为已读？" onOk={() => {}}>
  <Button>左侧</Button>
</Popconfirm>
<Popconfirm position="right" title="标为已读？" onOk={() => {}}>
  <Button>右侧</Button>
</Popconfirm>`},Sn={分段任务:"<Progress steps={5} percent={60} />"},xn={无权限:'<Result status="403" title="暂无访问权限" subTitle="请联系管理员开通订单查看权限。" />',页面不存在:'<Result status="404" title="项目不存在" subTitle="请在项目列表中按名称重新查找。" />'},wn={点状动画:'<Spin dot tip="正在同步" />'},In={加载切换:`import { Descriptions, Skeleton } from '@ds/react-arco';

const customer = [
  { label: '客户名称', value: '星河科技' },
  { label: '负责人', value: '林宁' },
  { label: '订单数量', value: '136 笔' },
];

function CustomerDetail({ loading }: { loading: boolean }) {
  return (
    <Skeleton animation loading={loading} text={{ rows: 4 }}>
      <Descriptions border column={1} data={customer} />
    </Skeleton>
  );
}

<CustomerDetail loading />`},Bn={方向与间距:`<Watermark
  content="仅供核对"
  rotate={0}
  gap={[48, 48]}
  fontStyle={{ color: 'rgba(134, 144, 156, 0.35)' }}
>
  <div style={{ minHeight: 260, padding: 'var(--ds-space-20)' }}>
    <h3>季度经营报告</h3>
    <p>本季度完成 128 笔订单，新增客户 24 家。</p>
    <p>其中上海仓完成 76 笔，杭州仓完成 52 笔。</p>
  </div>
</Watermark>`},Mn={表格下方:`import { Table } from '@ds/react-arco';

const pagedRows = Array.from({ length: 500 }, (_, index) => ({
  key: String(index),
  name: \`项目 \${index + 1}\`,
  owner: '张三',
}));

<Table
  columns={[
    { title: '名称', dataIndex: 'name' },
    { title: '负责人', dataIndex: 'owner' },
  ]}
  data={pagedRows}
  pagination={{ sizeOptions: [10, 20, 50, 100] }}
  scroll={{ y: 200 }}
/>`,少量数据:`import { Pagination, Space } from '@ds/react-arco';

<Space direction="vertical" size={24}>
  <Pagination total={60} />
  <Pagination total={10} />
</Space>`},Pn={带图标:`import { Breadcrumb } from '@ds/react-arco';
import { IconHome } from '@ds/react-arco/icon';

<Breadcrumb>
  <Breadcrumb.Item>
    <IconHome /> 首页
  </Breadcrumb.Item>
  <Breadcrumb.Item>团队设置</Breadcrumb.Item>
  <Breadcrumb.Item>成员</Breadcrumb.Item>
</Breadcrumb>`,折叠长路径:`<Breadcrumb maxCount={3}>
  {['工作台', '资料库', '合同管理', '归档合同', '合同详情'].map((x) => (
    <Breadcrumb.Item key={x}>{x}</Breadcrumb.Item>
  ))}
</Breadcrumb>`},An={悬停打开:`import { Button, Dropdown, Menu, Message } from '@ds/react-arco';
import { IconDown } from '@ds/react-arco/icon';

const actions = (
  <Menu onClickMenuItem={(key) => Message.success('已选择' + key)}>
    <Menu.Item key="导出所选">导出所选</Menu.Item>
    <Menu.Item key="导出全部">导出全部</Menu.Item>
  </Menu>
);

<Dropdown droplist={actions}>
  <Button>
    导出 <IconDown />
  </Button>
</Dropdown>`,点击打开:`import { Button, Dropdown, Menu, Message } from '@ds/react-arco';
import { IconDown } from '@ds/react-arco/icon';

const actions = (
  <Menu onClickMenuItem={(key) => Message.success('已选择' + key)}>
    <Menu.Item key="导出所选">导出所选</Menu.Item>
    <Menu.Item key="导出全部">导出全部</Menu.Item>
  </Menu>
);

<Dropdown trigger="click" droplist={actions}>
  <Button>
    导出 <IconDown />
  </Button>
</Dropdown>`,组合按钮:`const actions = (
  <Menu onClickMenuItem={(key) => Message.success('已选择' + key)}>
    <Menu.Item key="导出所选">导出所选</Menu.Item>
    <Menu.Item key="导出全部">导出全部</Menu.Item>
  </Menu>
);

<Dropdown.Button
  onClick={() => Message.success('已选择导出当前页')}
  type="primary"
  droplist={actions}
>
  导出当前页
</Dropdown.Button>`,右键菜单:`const actions = (
  <Menu onClickMenuItem={(key) => Message.success('已选择' + key)}>
    <Menu.Item key="导出所选">导出所选</Menu.Item>
    <Menu.Item key="导出全部">导出全部</Menu.Item>
  </Menu>
);

<Dropdown trigger="contextMenu" droplist={actions}>
  <Button>右键查看导出选项</Button>
</Dropdown>`},Dn={可收起侧栏:`import { useState } from 'react';
import { Button, Menu } from '@ds/react-arco';
import { IconHome, IconSettings, IconUser } from '@ds/react-arco/icon';

function SideMenu() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div style={{ display: 'flex', gap: 'var(--ds-space-24)', alignItems: 'flex-start' }}>
      <div>
        <Button size="mini" onClick={() => setCollapsed((c) => !c)} style={{ marginBottom: 'var(--ds-space-8)' }}>
          {collapsed ? '展开' : '收起'}
        </Button>
        <Menu
          style={{ width: collapsed ? 48 : 220 }}
          collapse={collapsed}
          defaultSelectedKeys={['1']}
          defaultOpenKeys={['s']}
        >
          <Menu.Item key="0">
            <IconHome />
            工作台
          </Menu.Item>
          <Menu.SubMenu
            key="s"
            title={
              <>
                <IconUser />
                客户管理
              </>
            }
          >
            <Menu.Item key="1">客户列表</Menu.Item>
            <Menu.Item key="2">客户分组</Menu.Item>
          </Menu.SubMenu>
          <Menu.Item key="3">
            <IconSettings />
            设置
          </Menu.Item>
        </Menu>
      </div>
    </div>
  );
}`,弹出子菜单:`<Menu mode="pop" style={{ width: 200 }} defaultSelectedKeys={['home']}>
  <Menu.Item key="home">工作台</Menu.Item>
  <Menu.SubMenu title="客户管理" key="crm">
    <Menu.Item key="list">客户列表</Menu.Item>
    <Menu.Item key="group">客户分组</Menu.Item>
  </Menu.SubMenu>
  <Menu.Item key="team">团队设置</Menu.Item>
</Menu>`},zn={详情与操作:`import { useState } from 'react';
import { Button, Descriptions, Message, PageHeader } from '@ds/react-arco';

const customer = [
  { label: '负责人', value: '林宁' },
  { label: '所属地区', value: '杭州' },
  { label: '状态', value: '已签约' },
];

function ProjectHeader() {
  const [saved, setSaved] = useState(false);
  return (
    <PageHeader
      title="客户详情"
      backIcon
      onBack={() => Message.info('返回客户列表')}
      extra={
        <Button size="small" onClick={() => setSaved(!saved)}>
          {saved ? '取消关注' : '关注'}
        </Button>
      }
    >
      <Descriptions data={customer} column={1} />
    </PageHeader>
  );
}`},jn={分步表单:`import { useState } from 'react';
import { Button, Space, Steps } from '@ds/react-arco';

function StepForm() {
  const [cur, setCur] = useState(2);
  return (
    <>
      <Steps current={cur} style={{ maxWidth: 720 }}>
        <Steps.Step title="填写信息" description="基本资料" />
        <Steps.Step title="上传材料" description="营业执照" />
        <Steps.Step title="提交审核" />
      </Steps>
      <Space style={{ marginTop: 'var(--ds-space-16)' }}>
        <Button size="small" disabled={cur <= 1} onClick={() => setCur((c) => c - 1)}>
          上一步
        </Button>
        <Button
          size="small"
          type="primary"
          disabled={cur >= 3}
          onClick={() => setCur((c) => c + 1)}
        >
          下一步
        </Button>
      </Space>
    </>
  );
}`,竖直排列:`<Steps direction="vertical" current={2} style={{ maxWidth: 320 }}>
  <Steps.Step title="已发货" description="2026-11-27 10:00" />
  <Steps.Step title="运输中" description="2026-11-28 08:30" />
  <Steps.Step title="待签收" />
</Steps>`,异常步骤:`<Steps current={2} status="error">
  <Steps.Step title="提交" />
  <Steps.Step title="审核" description="缺少合同" />
  <Steps.Step title="完成" />
</Steps>`},Rn={隐藏轨道:`<Anchor lineless>
  <Anchor.Link href="#base" title="基本信息" />
  <Anchor.Link href="#contact" title="联系人" />
  <Anchor.Link href="#files" title="附件" />
</Anchor>`},Ln={嵌套分栏:`const splitStyle = {
  height: 256,
  border: '1px solid var(--ds-color-border-medium)',
  borderRadius: 'var(--ds-radius-8)',
};

const list = (
  <div key="list" style={{ padding: 'var(--ds-space-12)' }}>
    客户列表<p>星河科技</p>
    <p>辰光物流</p>
  </div>
);

const details = (
  <div key="detail" style={{ padding: 'var(--ds-space-12)' }}>
    客户详情<p>星河科技 · 林宁</p>
  </div>
);

<ResizeBox.Split
  style={splitStyle}
  min={0.25}
  max={0.65}
  panes={[
    list,
    <ResizeBox.Split
      key="detail"
      direction="vertical"
      style={{ height: '100%' }}
      panes={[
        details,
        <div key="note" style={{ padding: 'var(--ds-space-12)' }}>
          备注<p>请于周五回访。</p>
        </div>,
      ]}
    />,
  ]}
/>`},Nn={悬停触发:`function summary() {
  return (
    <div
      style={{
        padding: 'var(--ds-space-16)',
        background: 'var(--ds-color-background-elevated)',
        boxShadow: 'var(--ds-shadow-2)',
        borderRadius: 'var(--ds-radius-8)',
      }}
    >
      本月新增 12 个项目
    </div>
  );
}

<Trigger trigger="hover" popup={summary}>
  <Button>悬停查看摘要</Button>
</Trigger>`,聚焦触发:`function summary() {
  return (
    <div
      style={{
        padding: 'var(--ds-space-16)',
        background: 'var(--ds-color-background-elevated)',
        boxShadow: 'var(--ds-shadow-2)',
        borderRadius: 'var(--ds-radius-8)',
      }}
    >
      本月新增 12 个项目
    </div>
  );
}

<Trigger trigger="focus" popup={summary}>
  <Button>聚焦查看摘要</Button>
</Trigger>`},On={Sizes:L,Typography:N,Table:O,Tag:V,Avatar:F,Calendar:E,Card:H,Carousel:K,Collapse:G,Comment:W,Descriptions:$,Empty:U,Image:_,List:q,Popover:J,Statistic:Q,Tabs:X,Timeline:Y,Tooltip:Z,Tree:nn,Field:en,Checkbox:tn,Form:an,AutoComplete:on,Cascader:rn,ColorPicker:sn,InputTag:ln,VerificationCode:cn,Mentions:dn,Rate:un,Slider:mn,TimePicker:pn,Transfer:gn,TreeSelect:hn,Upload:bn,Alert:vn,Drawer:yn,Message:fn,Modal:kn,Notification:Tn,Popconfirm:Cn,Progress:Sn,Result:xn,Spin:wn,Skeleton:In,Watermark:Bn,Pagination:Mn,Breadcrumb:Pn,Dropdown:An,Menu:Dn,PageHeader:zn,Steps:jn,Anchor:Rn,ResizeBox:Ln,Trigger:Nn},p=D,Vn={Message:"Message.success 等",Notification:"Notification.success 等"};function Fn({names:e}){const[o,a]=m.useState(e[0]);return n.jsxs(n.Fragment,{children:[e.length>1&&n.jsx("div",{className:"site-pills",role:"group","aria-label":"组件属性",children:e.map(t=>n.jsxs("button",{type:"button","aria-pressed":o===t,onClick:()=>a(t),children:[Vn[t]??t," ",p[t].length]},t))}),n.jsx(z,{rows:p[o]},o)]})}function En({source:e,names:o,spec:a,specification:t,overrides:i=[]}){const s=o.reduce((l,d)=>l+p[d].length,0);return n.jsxs("div",{className:"simple-stack",children:[n.jsx(P,{text:e}),!!s&&n.jsxs("details",{className:"site-card simple-more",id:"props",children:[n.jsxs("summary",{children:["属性（",s,"）"]}),n.jsx(Fn,{names:o})]}),(a||t)&&n.jsxs("details",{className:"site-card simple-more",open:!s,children:[n.jsx("summary",{children:"规格数值"}),n.jsx("div",{className:"site-spec",children:n.jsx(x,{spec:a,specification:t})})]}),!!i.length&&n.jsxs("details",{className:"site-card simple-more",children:[n.jsxs("summary",{children:["相对组件库的改动（",i.length,"）"]}),n.jsx("ul",{className:"simple-list",children:i.map(l=>n.jsx("li",{children:l},l))})]})]})}const Hn=/(width: ?['"]100%['"]|maxWidth: ?\d+|margin: ?['"]auto['"]|boxSizing: ?['"]border-box['"])/,Kn=new RegExp("\\s+style=\\{\\{\\s*(?:"+Hn.source+"\\s*,?\\s*)+\\}\\}","g"),g=e=>e.replace(Kn,"");function Gn(e,o){const a=/^((?:import [^;]+;\n)+)([\s\S]*?)export default function Example\(\) \{\n  return ([\s\S]+);\n\}\s*$/.exec(e);if(!a)return g(e.trim());const[,t,i,s]=a,l=s.startsWith(`(
`)?s.slice(2,s.lastIndexOf(`
`)).replace(/^ {4}/gm,""):s,b=[(t.match(/\w+(?=\s*[,}])/g)??[]).some(c=>!new RegExp("\\b"+c+"\\b").test(o))&&t,i.replace(/^export /gm,""),l].filter(c=>!!c&&!!c.trim()).map(c=>c.trim());return g(b.join(`

`))}function Wn({group:{prop:e,items:o,minWidth:a}}){const t={"--columns":o.length,"--cell-min":a&&a+"px"};return n.jsx("div",{className:"site-strip",id:"variant-"+e,children:n.jsx("div",{className:"site-sizes site-comparison","data-fluid":a?"":void 0,style:t,children:o.map(([i,,s])=>n.jsxs("div",{"data-item":!0,children:[n.jsx("div",{className:"site-label",children:i}),n.jsx("div",{className:"site-cell",role:"group","aria-label":i,children:n.jsx("div",{children:s})})]},i))})})}function $n(e){const o=m.useContext(R);return o?n.jsx(Un,{...e,config:o}):n.jsx(f,{...e})}function Un({config:e,children:o,...a}){const{name:t,groups:i=[],skip:s=[]}=e,l=On[t]??{},d=[{title:"基本用法",desc:e.note,children:e.preview,codes:[["",Gn(e.code,e.source)]],fit:!0},...i.map(r=>({title:r.title,desc:r.desc,children:n.jsx(Wn,{group:r}),codes:r.items.map(([C,S])=>[C,g(S)]),wide:!0,reset:r.interactive})),...m.Children.toArray(o).filter(m.isValidElement).map(r=>r.props).filter(({title:r})=>r&&!s.includes(r)).map(r=>({...r,codes:[["",g(l[r.title]??"")]]}))],{fit:h,unfit:b,rules:c}=I(t,y,w),k=y.find(r=>r.key===(t==="Field"?"date-panel":a.follow)),T=(a.usage??a.spec?.rules??c??[]).filter(r=>!h.includes(r)).map(r=>v(r)).filter(Boolean);return n.jsx(A,{children:n.jsxs(f,{...a,brief:!0,usage:[],follow:void 0,children:[n.jsx(u,{id:"examples",title:"用例和颜色",plain:!0,children:n.jsx(M,{cases:d,guide:!0,boxed:!0})}),n.jsx(u,{id:"guidelines",title:"使用规范",plain:!0,children:n.jsx(j,{fit:h,unfit:b,rules:T})}),n.jsx(u,{id:"develop",title:"开发参考",plain:!0,children:n.jsx(En,{source:e.source,names:B(t,Object.keys(p)),spec:a.spec,specification:a.specification,overrides:k?.overrides.map(v)})})]})})}function se({title:e,desc:o,follow:a,children:t}){return n.jsx($n,{title:e,desc:o,follow:a,children:t})}function ie({id:e,title:o,desc:a,children:t}){return n.jsx(u,{id:e,title:o,desc:a,children:t})}export{$n as C,se as D,ie as E,En as a};
