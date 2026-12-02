import { useRef, useState, useEffect, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Alert,
  Anchor,
  AutoComplete,
  Avatar,
  Calendar,
  Carousel,
  ColorPicker,
  Comment,
  Drawer,
  Image,
  InputNumber,
  InputTag,
  Mentions,
  Message,
  Modal,
  Notification,
  PageHeader,
  ResizeBox,
  TimePicker,
  Transfer,
  TreeSelect,
  VerificationCode,
  Watermark,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Cascader,
  Collapse,
  DatePicker,
  Descriptions,
  Divider,
  Dropdown,
  Empty,
  Form,
  Input,
  Link,
  List,
  Menu,
  Popconfirm,
  Popover,
  Progress,
  Radio,
  Rate,
  Result,
  Select,
  Skeleton,
  Slider,
  Space,
  Spin,
  Statistic,
  Steps,
  Tabs,
  Timeline,
  Tooltip,
  Tree,
  Typography,
  Upload,
} from '@ds/react-arco';
import { IconHome, IconSettings, IconUser } from '@ds/react-arco/icon';
import type { ComponentSpec as ComponentSpecType } from '@ds/spec';
import { colorCase, MeasurePage, type MeasureCase } from '../../components/ComponentSpec';

// 总览与改动实测：侧边栏隐藏，只用于截图检查、颜色扫描和回归实测
const meta: Meta = { title: 'Internal/总览', tags: ['!dev'] };
export default meta;

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="pg-section" style={{ marginBottom: 40 }}>
      <h2 className="pg-h2">{title}</h2>
      {note && <p className="pg-lead">{note}</p>}
      <div style={{ background: 'var(--ds-color-background-primary)', borderRadius: 8, padding: 24, border: '1px solid var(--ds-color-border-weak)' }}>{children}</div>
    </section>
  );
}

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', marginBottom: 20 }}>
    <span className="pg-muted" style={{ width: 96, flex: 'none', paddingTop: 6 }}>{label}</span>
    <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
  </div>
);

/** 浮层放在本地容器里，保持打开状态，方便截图 */
function PopupBox({ height = 260, children }: { height?: number; children: (el: HTMLElement) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [el, setEl] = useState<HTMLElement | null>(null);
  useEffect(() => setEl(ref.current), []);
  return (
    <div ref={ref} style={{ position: 'relative', height, overflow: 'visible' }}>
      {el && children(el)}
    </div>
  );
}

const tabsItems = ['标签一', '标签二', '标签三'];

export const Overview: StoryObj = {
  name: '基础组件',
  render: () => (
    <>
      <h1 className="pg-h1">总览 · 跟随组件库默认的组件</h1>
      <p className="pg-lead">基础规范已通过全局变量套用到所有 Arco 组件。这里把还没单独做规格的组件摆出来，亮暗各看一遍，只挑出不合适的地方。</p>

      <Section title="标签页 Tabs">
        {(['line', 'card', 'card-gutter', 'text', 'rounded', 'capsule'] as const).map((t) => (
          <Row key={t} label={t}>
            <Tabs type={t} defaultActiveTab="0">
              {tabsItems.map((x, i) => (
                <Tabs.TabPane key={String(i)} title={x} />
              ))}
            </Tabs>
          </Row>
        ))}
        <Row label="小号 line">
          <Tabs size="small" defaultActiveTab="0">
            {tabsItems.map((x, i) => (
              <Tabs.TabPane key={String(i)} title={x} />
            ))}
          </Tabs>
        </Row>
      </Section>

      <Section title="步骤条 Steps">
        <Row label="默认">
          <Steps current={2}>
            <Steps.Step title="已完成" description="说明文字" />
            <Steps.Step title="进行中" description="说明文字" />
            <Steps.Step title="待开始" description="说明文字" />
          </Steps>
        </Row>
        <Row label="错误">
          <Steps current={2} status="error">
            <Steps.Step title="已完成" />
            <Steps.Step title="失败" />
            <Steps.Step title="待开始" />
          </Steps>
        </Row>
        <Row label="小号">
          <Steps current={2} size="small">
            <Steps.Step title="已完成" />
            <Steps.Step title="进行中" />
            <Steps.Step title="待开始" />
          </Steps>
        </Row>
        <Row label="点状">
          <Steps type="dot" current={2}>
            <Steps.Step title="已完成" description="2026-11-27" />
            <Steps.Step title="进行中" description="2026-11-28" />
            <Steps.Step title="待开始" />
          </Steps>
        </Row>
        <Row label="箭头">
          <Steps type="arrow" current={2}>
            <Steps.Step title="已完成" />
            <Steps.Step title="进行中" />
            <Steps.Step title="待开始" />
          </Steps>
        </Row>
        <Row label="导航">
          <Steps type="navigation" current={2}>
            <Steps.Step title="已完成" />
            <Steps.Step title="进行中" />
            <Steps.Step title="待开始" />
          </Steps>
        </Row>
        <Row label="竖直">
          <Steps direction="vertical" current={2} style={{ maxWidth: 320 }}>
            <Steps.Step title="已完成" description="说明文字" />
            <Steps.Step title="进行中" description="说明文字" />
            <Steps.Step title="待开始" description="说明文字" />
          </Steps>
        </Row>
      </Section>

      <Section title="描述列表 Descriptions">
        {(['default', 'bordered'] as const).map((k) => (
          <Row key={k} label={k === 'default' ? '默认' : '带边框'}>
            <Descriptions
              column={3}
              border={k === 'bordered'}
              title="分组标题"
              data={[
                { label: '名称', value: '{对象}名称' },
                { label: '负责人', value: '张三' },
                { label: '创建时间', value: '2026-11-27 14:30' },
                { label: '状态', value: '进行中' },
                { label: '金额', value: '¥12,345.00' },
                { label: '备注', value: '-' },
              ]}
            />
          </Row>
        ))}
        <Row label="单列、标签在上">
          <Descriptions column={1} layout="vertical" data={[{ label: '名称', value: '{对象}名称' }, { label: '备注', value: '一段较长的说明文字' }]} />
        </Row>
      </Section>

      <Section title="列表 List">
        <List
          bordered
          header="列表头"
          footer="列表尾"
          dataSource={[1, 2, 3]}
          render={(i) => (
            <List.Item key={i} actions={[<Link key="e">编辑</Link>, <Link key="d">删除</Link>]}>
              <List.Item.Meta avatar={<Avatar>{`张${i}`.slice(0, 1)}</Avatar>} title={`列表标题 ${i}`} description="这里是列表内容的描述文字" />
            </List.Item>
          )}
        />
      </Section>

      <Section title="表单 Form" note="表单项布局、标签、必填、辅助说明、错误提示。">
        <Row label="水平">
          <Form layout="horizontal" style={{ maxWidth: 560 }} labelCol={{ span: 6 }} wrapperCol={{ span: 18 }}>
            <Form.Item label="名称" required extra="辅助说明文字">
              <Input placeholder="请输入名称" />
            </Form.Item>
            <Form.Item label="类型" required validateStatus="error" help="请选择类型">
              <Select placeholder="请选择类型" />
            </Form.Item>
            <Form.Item label="带注释" tooltip="注释说明">
              <Input placeholder="请输入" />
            </Form.Item>
            <Form.Item label="单选">
              <Radio.Group defaultValue="a" options={[{ label: '选项一', value: 'a' }, { label: '选项二', value: 'b' }]} />
            </Form.Item>
            <Form.Item wrapperCol={{ offset: 6 }}>
              <Button type="primary">提交</Button>
            </Form.Item>
          </Form>
        </Row>
        <Row label="垂直">
          <Form layout="vertical" style={{ maxWidth: 360 }}>
            <Form.Item label="名称" required>
              <Input placeholder="请输入名称" />
            </Form.Item>
            <Form.Item label="日期">
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </Form>
        </Row>
      </Section>

      <Section title="上传 Upload">
        <Row label="按钮">
          <Upload action="/" defaultFileList={[{ uid: '1', name: '文件名称.pdf', status: 'done' }, { uid: '2', name: '上传失败.png', status: 'error' }]} />
        </Row>
        <Row label="拖拽">
          <Upload drag action="/" tip="支持 pdf、png，单个不超过 10MB" />
        </Row>
        <Row label="图片卡片">
          <Upload listType="picture-card" action="/" />
        </Row>
      </Section>

      <Section title="时间轴 Timeline">
        <Timeline>
          <Timeline.Item label="2026-11-27 14:30">创建了记录</Timeline.Item>
          <Timeline.Item label="2026-11-27 15:00" dotColor="var(--ds-color-icon-success)">审批通过</Timeline.Item>
          <Timeline.Item label="2026-11-28 09:12" lineType="dashed">待处理</Timeline.Item>
        </Timeline>
      </Section>

      <Section title="导航 Menu · Breadcrumb · Anchor">
        <Row label="面包屑">
          <Breadcrumb>
            <Breadcrumb.Item>首页</Breadcrumb.Item>
            <Breadcrumb.Item>列表</Breadcrumb.Item>
            <Breadcrumb.Item>详情</Breadcrumb.Item>
          </Breadcrumb>
        </Row>
        <Row label="竖直菜单">
          <Menu style={{ width: 220 }} defaultSelectedKeys={['1']} defaultOpenKeys={['s']}>
            <Menu.Item key="0"><IconHome />工作台</Menu.Item>
            <Menu.SubMenu key="s" title={<><IconUser />客户管理</>}>
              <Menu.Item key="1">客户列表</Menu.Item>
              <Menu.Item key="2">客户分组</Menu.Item>
            </Menu.SubMenu>
            <Menu.Item key="3"><IconSettings />设置</Menu.Item>
          </Menu>
        </Row>
        <Row label="水平菜单">
          <Menu mode="horizontal" defaultSelectedKeys={['1']}>
            <Menu.Item key="1">菜单一</Menu.Item>
            <Menu.Item key="2">菜单二</Menu.Item>
            <Menu.Item key="3">菜单三</Menu.Item>
          </Menu>
        </Row>
        <Row label="锚点">
          <Anchor affix={false} lineless={false}>
            <Anchor.Link href="#a" title="基本信息" />
            <Anchor.Link href="#b" title="联系人" />
          </Anchor>
        </Row>
      </Section>

      <Section title="数据展示">
        <Row label="统计数值">
          <Statistic title="本月新增" value={12345} groupSeparator suffix="个" />
        </Row>
        <Row label="徽标 / 头像">
          <Badge count={8}><Avatar shape="square">张</Avatar></Badge>
          <span style={{ marginLeft: 24 }}><Badge dot><Avatar>李</Avatar></Badge></span>
          <span style={{ marginLeft: 24 }}><Badge status="processing" text="进行中" /></span>
        </Row>
        <Row label="进度">
          <div style={{ maxWidth: 360 }}>
            <Progress percent={40} />
            <Progress percent={100} status="success" />
            <Progress percent={60} status="error" />
          </div>
        </Row>
        <Row label="折叠面板">
          <Collapse defaultActiveKey={['1']} style={{ maxWidth: 560 }}>
            <Collapse.Item header="面板标题一" name="1">面板内容</Collapse.Item>
            <Collapse.Item header="面板标题二" name="2">面板内容</Collapse.Item>
          </Collapse>
        </Row>
        <Row label="树">
          <Tree defaultExpandedKeys={['0']} treeData={[{ key: '0', title: '一级', children: [{ key: '0-0', title: '二级一' }, { key: '0-1', title: '二级二' }] }]} checkable />
        </Row>
        <Row label="卡片">
          <Card title="卡片标题" extra={<Link>更多</Link>} style={{ maxWidth: 360 }}>卡片内容</Card>
        </Row>
        <Row label="排版">
          <Typography.Title heading={5}>标题 h5</Typography.Title>
          <Typography.Paragraph>正文段落，<Typography.Text code>code</Typography.Text>，<Typography.Text mark>标记</Typography.Text>。</Typography.Paragraph>
          <Divider />
        </Row>
      </Section>

      <Section title="反馈（页面内）">
        <Row label="提示条">
          <div style={{ display: 'grid', gap: 8, maxWidth: 560 }}>
            <Alert type="info" content="信息提示" />
            <Alert type="success" content="成功提示" />
            <Alert type="warning" content="警告提示" />
            <Alert type="error" title="错误标题" content="错误提示的详细说明" closable />
          </div>
        </Row>
        <Row label="空状态">
          <Empty description="暂无{对象}" />
        </Row>
        <Row label="结果">
          <Result status="success" title="提交成功" subTitle="说明文字" extra={<Button type="primary">返回列表</Button>} />
        </Row>
        <Row label="加载 / 骨架">
          <Spin tip="加载中" />
          <Skeleton text={{ rows: 3 }} animation style={{ marginTop: 16, maxWidth: 360 }} />
        </Row>
      </Section>

      <Section title="其他输入">
        <Row label="滑块 / 评分">
          <Slider defaultValue={40} style={{ width: 240 }} />
          <Rate defaultValue={3} style={{ marginTop: 12 }} />
        </Row>
        <Row label="级联">
          <Cascader placeholder="请选择" style={{ width: 240 }} options={[{ value: 'a', label: '一级', children: [{ value: 'b', label: '二级' }] }]} />
        </Row>
      </Section>
    </>
  ),
};

export const Popups: StoryObj = {
  name: '浮层',
  render: () => (
    <>
      <h1 className="pg-h1">总览 · 浮层</h1>
      <p className="pg-lead">下拉、选择面板、气泡、文字提示保持打开，放在页面内方便截图。弹窗、抽屉、消息、通知见下方按钮。</p>
      <Section title="下拉 / 选择面板">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          <PopupBox>
            {(el) => (
              <Select placeholder="请选择" popupVisible getPopupContainer={() => el} defaultValue="b" options={[{ label: '选项一', value: 'a' }, { label: '选项二', value: 'b' }, { label: '禁用', value: 'c', disabled: true }]} />
            )}
          </PopupBox>
          <PopupBox>
            {(el) => (
              <Dropdown
                popupVisible
                getPopupContainer={() => el}
                droplist={
                  <Menu>
                    <Menu.Item key="1">编辑</Menu.Item>
                    <Menu.Item key="2">复制</Menu.Item>
                    <Menu.Item key="3" disabled>禁用项</Menu.Item>
                    <Menu.Item key="4">删除</Menu.Item>
                  </Menu>
                }
              >
                <Button>更多</Button>
              </Dropdown>
            )}
          </PopupBox>
          <PopupBox height={360}>{(el) => <DatePicker popupVisible getPopupContainer={() => el} />}</PopupBox>
        </div>
      </Section>
      <Section title="气泡 / 文字提示 / 气泡确认">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, paddingTop: 80 }}>
          <PopupBox height={120}>{(el) => <Tooltip popupVisible getPopupContainer={() => el} content="文字提示"><Button>文字提示</Button></Tooltip>}</PopupBox>
          <PopupBox height={160}>{(el) => <Popover popupVisible getPopupContainer={() => el} title="气泡标题" content="气泡卡片内容"><Button>气泡卡片</Button></Popover>}</PopupBox>
          <PopupBox height={160}>{(el) => <Popconfirm popupVisible getPopupContainer={() => el} title="删除{对象}「{名称}」？"><Button>气泡确认</Button></Popconfirm>}</PopupBox>
        </div>
      </Section>
    </>
  ),
};

// —— 改动实测：只量相对组件库默认改过的地方 ——
const css = (el: Element | null, p: string, pseudo?: string) => (el ? getComputedStyle(el, pseudo).getPropertyValue(p) : '（未找到）');

const fixCases: MeasureCase[] = [
  colorCase(
    '标签页',
    () => (
      <>
        <Tabs type="card"><Tabs.TabPane key="1" title="标签一" /><Tabs.TabPane key="2" title="标签二" /></Tabs>
        <Tabs><Tabs.TabPane key="1" title="标签一" /><Tabs.TabPane key="2" title="标签二" /></Tabs>
      </>
    ),
    [
      { label: '卡片式边框', el: (r) => r.querySelector('.arco-tabs-header-nav-card .arco-tabs-header-title'), prop: 'borderTopColor', expected: 'border.medium' },
      { label: '线条式底线', el: (r) => r.querySelectorAll('.arco-tabs-header-nav')[1] ?? null, prop: 'backgroundColor', expected: 'border.medium', pseudo: '::before' },
    ],
  ),
  colorCase(
    '步骤条',
    () => (
      <Steps current={2}>
        <Steps.Step title="已完成" />
        <Steps.Step title="进行中" />
        <Steps.Step title="待开始" />
      </Steps>
    ),
    [
      { label: '连接线', el: (r) => r.querySelector('.arco-steps-item-title'), prop: 'backgroundColor', expected: 'border.medium', pseudo: '::after' },
      { label: '进行中图标', el: (r) => r.querySelector('.arco-steps-item-process .arco-steps-icon'), prop: 'color', expected: 'text.on-solid' },
    ],
  ),
  colorCase(
    '导航菜单',
    () => (
      <Menu style={{ width: 200 }} defaultSelectedKeys={['1']}>
        <Menu.Item key="1">选中项</Menu.Item>
        <Menu.Item key="2">普通项</Menu.Item>
      </Menu>
    ),
    [
      { label: '菜单', el: (r) => r.querySelector('.arco-menu'), prop: 'backgroundColor', expected: 'background.primary' },
      { label: '选中项', el: (r) => r.querySelector('.arco-menu-selected'), prop: 'backgroundColor', expected: 'fill.selected' },
      { label: '选中项', el: (r) => r.querySelector('.arco-menu-selected'), prop: 'color', expected: 'text.selected' },
    ],
  ),
  colorCase(
    '文字提示',
    () => <Tooltip popupVisible content="文字提示"><span style={{ display: 'inline-block', marginTop: 40 }}>触发（提示浮在页面上）</span></Tooltip>,
    [
      { label: '文字提示', el: () => document.querySelector('.arco-tooltip-content'), prop: 'backgroundColor', expected: 'background.inverse' },
      { label: '文字提示', el: () => document.querySelector('.arco-tooltip-content'), prop: 'color', expected: 'text.inverse' },
    ],
  ),
  colorCase('空状态', () => <Empty />, [
    { label: '图标', el: (r) => r.querySelector('.arco-empty-wrapper'), prop: 'color', expected: 'icon.weak' },
    { label: '说明', el: (r) => r.querySelector('.arco-empty-description'), prop: 'color', expected: 'text.weak' },
  ]),
  colorCase('上传按钮', () => <Upload action="/" />, [
    { label: '按钮', el: (r) => r.querySelector('.arco-upload .arco-btn'), prop: 'backgroundColor', expected: 'fill.secondary' },
    { label: '按钮', el: (r) => r.querySelector('.arco-upload .arco-btn'), prop: 'color', expected: 'text.medium' },
  ]),
  colorCase(
    '危险文字 / 线框按钮',
    () => (
      <Space>
        <Button type="text" status="danger">删除</Button>
        <Button type="outline" status="danger">删除</Button>
      </Space>
    ),
    [
      { label: '文字按钮', el: (r) => r.querySelectorAll('.arco-btn')[0], prop: 'color', expected: 'text.error' },
      { label: '线框按钮', el: (r) => r.querySelectorAll('.arco-btn')[1], prop: 'color', expected: 'text.error' },
      { label: '线框按钮', el: (r) => r.querySelectorAll('.arco-btn')[1], prop: 'borderTopColor', expected: 'text.error' },
    ],
  ),
  {
    title: '胶囊式标签页靠左',
    render: () => (
      <Tabs type="capsule">
        <Tabs.TabPane key="1" title="全部" />
        <Tabs.TabPane key="2" title="进行中" />
      </Tabs>
    ),
    measure: (root) => {
      const nav = root.querySelector('.arco-tabs-header-nav');
      const box = root.querySelector('.arco-tabs-header');
      return [{ label: '胶囊组距左缘', expected: 0, actual: nav && box ? Math.round(box.getBoundingClientRect().left - nav.getBoundingClientRect().left) : '（未找到）' }];
    },
  },
  {
    title: '弹窗 / 抽屉 / 页头标题',
    render: () => (
      <>
        <LocalBox height={200}>
          {(el) => (
            <Modal visible simple title="删除{对象}「{名称}」？" getPopupContainer={() => el} okText="删除" onCancel={() => undefined}>
              删除后不可恢复。
            </Modal>
          )}
        </LocalBox>
        <LocalBox height={160}>
          {(el) => <Drawer visible width={280} title="{对象}详情" getPopupContainer={() => el} onCancel={() => undefined} />}
        </LocalBox>
        <PageHeader title="页面标题" />
      </>
    ),
    measure: (root) => {
      const t = root.querySelector('.arco-modal-title');
      const f = root.querySelector('.arco-modal-footer');
      const d = root.querySelector('.arco-drawer-header-title');
      const p = root.querySelector('.arco-page-header-title');
      return [
        { label: '弹窗标题 · 对齐', expected: 'left', actual: css(t, 'text-align') },
        { label: '弹窗标题 · 字号 / 行高', expected: '16px / 24px', actual: `${css(t, 'font-size')} / ${css(t, 'line-height')}` },
        { label: '确认弹窗按钮 · 对齐', expected: 'right', actual: css(f, 'text-align') },
        { label: '抽屉标题 · 字号 / 行高', expected: '16px / 24px', actual: `${css(d, 'font-size')} / ${css(d, 'line-height')}` },
        { label: '页头标题 · 字号 / 行高', expected: '24px / 32px', actual: `${css(p, 'font-size')} / ${css(p, 'line-height')}` },
      ];
    },
  },
  colorCase('文本标记', () => <Typography.Paragraph><mark>标记</mark></Typography.Paragraph>, [
    { label: '标记', el: (r) => r.querySelector('mark'), prop: 'backgroundColor', expected: 'background.accent-yellow' },
    { label: '标记', el: (r) => r.querySelector('mark'), prop: 'color', expected: 'text.accent-yellow' },
  ]),
  colorCase('日期面板', () => <DatePicker triggerElement={null} />, [
    { label: '面板外框', el: (r) => r.querySelector('.arco-picker-container'), prop: 'borderTopColor', expected: 'border.medium' },
  ]),
  {
    title: '描述列表间距',
    render: () => <Descriptions column={2} data={[{ label: '名称', value: '内容' }, { label: '负责人', value: '张三' }]} />,
    measure: (root) => [
      { label: '标签与内容', expected: '16px', actual: css(root.querySelector('.arco-descriptions-item-label'), 'padding-right') },
      { label: '各项之间', expected: '24px', actual: css(root.querySelector('.arco-descriptions-item-value'), 'padding-right') },
    ],
  },
];

export const FixMeasure: StoryObj = {
  name: '改动实测',
  render: () => <MeasurePage spec={{ title: '总览改动' } as ComponentSpecType} cases={fixCases} />,
};

// —— 补充组件 ——
/** 带 transform 的盒子：fixed 定位的浮层（弹窗、抽屉、消息）以它为参照，留在页面内 */
function LocalBox({ height, children }: { height: number; children: (el: HTMLElement) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [el, setEl] = useState<HTMLElement | null>(null);
  useEffect(() => setEl(ref.current), []);
  return (
    <div ref={ref} style={{ position: 'relative', height, transform: 'translateZ(0)', overflow: 'hidden', borderRadius: 8, background: 'var(--ds-color-background-secondary)' }}>
      {el && children(el)}
    </div>
  );
}

export const More: StoryObj = {
  name: '补充组件',
  render: () => (
    <>
      <h1 className="pg-h1">总览 · 补充组件</h1>
      <p className="pg-lead">不常用但组件库提供的组件，同样默认跟随组件库，只挑出不合适的地方。</p>
      <Section title="输入类补充">
        <Row label="自动完成"><AutoComplete style={{ width: 240 }} placeholder="请输入" data={['选项一', '选项二']} /></Row>
        <Row label="标签输入"><InputTag style={{ width: 360 }} defaultValue={['标签一', '标签二']} allowClear placeholder="请输入后回车" /></Row>
        <Row label="提及"><Mentions style={{ width: 360 }} options={['张三', '李四']} defaultValue="@张三 " /></Row>
        <Row label="树选择"><TreeSelect style={{ width: 240 }} placeholder="请选择" treeData={[{ key: '0', title: '一级', children: [{ key: '0-0', title: '二级' }] }]} /></Row>
        <Row label="时间选择"><TimePicker style={{ width: 240 }} /></Row>
        <Row label="颜色选择"><ColorPicker defaultValue="#1B66D1" showText /></Row>
        <Row label="验证码"><VerificationCode length={6} defaultValue="12" style={{ width: 300 }} /></Row>
        <Row label="数字输入"><InputNumber mode="button" defaultValue={3} style={{ width: 160 }} /></Row>
      </Section>
      <Section title="穿梭框 Transfer">
        <Transfer dataSource={['一', '二', '三', '四'].map((x, i) => ({ key: String(i), value: `选项${x}` }))} defaultTargetKeys={['1']} titleTexts={['待选', '已选']} />
      </Section>
      <Section title="日历 Calendar">
        <div style={{ maxWidth: 360 }}><Calendar panel defaultValue="2026-11-27" /></div>
      </Section>
      <Section title="轮播 / 图片">
        <Row label="轮播">
          <Carousel style={{ width: 360, height: 160 }} indicatorType="line">
            {[1, 2, 3].map((i) => (
              <div key={i} style={{ height: 160, display: 'grid', placeItems: 'center', background: 'var(--ds-color-fill-secondary)' }}>第 {i} 张</div>
            ))}
          </Carousel>
        </Row>
        <Row label="图片">
          <Image width={160} height={100} src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='100'><rect width='160' height='100' fill='%2394BFFF'/></svg>" description="图片说明" />
          <span style={{ marginLeft: 16 }}><Image width={160} height={100} src="broken.png" /></span>
        </Row>
      </Section>
      <Section title="评论 / 页头 / 水印 / 伸缩框">
        <Row label="评论">
          <Comment author="张三" avatar={<Avatar size={32}>张</Avatar>} content="这是一条评论内容。" datetime="1 小时前" actions={[<Link key="r">回复</Link>]} />
        </Row>
        <Row label="页头"><PageHeader title="页面标题" subTitle="副标题" onBack={() => undefined} extra={<Button type="primary">主要操作</Button>} /></Row>
        <Row label="水印"><Watermark content="内部资料"><div style={{ height: 120, background: 'var(--ds-color-background-primary)' }} /></Watermark></Row>
        <Row label="伸缩框">
          <ResizeBox.Split style={{ height: 120, border: '1px solid var(--ds-color-border-medium)' }} panes={[<div key="l" style={{ padding: 12 }}>左侧</div>, <div key="r" style={{ padding: 12 }}>右侧</div>]} />
        </Row>
      </Section>
    </>
  ),
};

function MessageDemo() {
  const [msg, msgHolder] = Message.useMessage({ getContainer: () => document.getElementById('msg-box')! });
  const [ntf, ntfHolder] = Notification.useNotification({ getContainer: () => document.getElementById('ntf-box')! });
  useEffect(() => {
    const t = setTimeout(() => {
      msg.info?.({ content: '信息消息', duration: 0 });
      msg.success?.({ content: '已保存', duration: 0 });
      msg.warning?.({ content: '警告消息', duration: 0 });
      msg.error?.({ content: '保存失败，请稍后重试', duration: 0 });
      ntf.success?.({ title: '导入完成', content: '成功 98 条，失败 2 条。', duration: 0 });
      ntf.info?.({ title: '导出任务已完成', content: '文件已生成，可前往下载中心查看。', duration: 0 });
    }, 300);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      <div id="msg-box" style={{ position: 'relative', height: 260, transform: 'translateZ(0)', overflow: 'hidden', borderRadius: 8, background: 'var(--ds-color-background-secondary)' }}>{msgHolder}</div>
      <div id="ntf-box" style={{ position: 'relative', height: 260, transform: 'translateZ(0)', overflow: 'hidden', borderRadius: 8, background: 'var(--ds-color-background-secondary)' }}>{ntfHolder}</div>
    </div>
  );
}

export const Overlays: StoryObj = {
  name: '弹窗与消息',
  render: () => (
    <>
      <h1 className="pg-h1">总览 · 弹窗、抽屉、消息、通知</h1>
      <p className="pg-lead">放在页面内的灰色区域里保持打开，方便截图；真实使用时浮在整个页面上。</p>
      <Section title="弹窗 Modal">
        <LocalBox height={340}>
          {(el) => (
            <Modal visible title="新建{对象}" getPopupContainer={() => el} okText="保存" onCancel={() => undefined}>
              <Form layout="vertical">
                <Form.Item label="名称" required><Input placeholder="请输入名称" /></Form.Item>
              </Form>
            </Modal>
          )}
        </LocalBox>
      </Section>
      <Section title="确认弹窗 Modal.confirm 样式">
        <LocalBox height={240}>
          {(el) => (
            <Modal visible simple title="删除{对象}「{名称}」？" getPopupContainer={() => el} okText="删除" okButtonProps={{ status: 'danger' }} onCancel={() => undefined}>
              删除后不可恢复。
            </Modal>
          )}
        </LocalBox>
      </Section>
      <Section title="抽屉 Drawer">
        <LocalBox height={360}>
          {(el) => (
            <Drawer visible width={360} title="{对象}详情" getPopupContainer={() => el} okText="保存" onCancel={() => undefined}>
              <Descriptions column={1} data={[{ label: '名称', value: '{对象}名称' }, { label: '负责人', value: '张三' }]} />
            </Drawer>
          )}
        </LocalBox>
      </Section>
      <Section title="全局消息 Message · 通知 Notification">
        <MessageDemo />
      </Section>
    </>
  ),
};
