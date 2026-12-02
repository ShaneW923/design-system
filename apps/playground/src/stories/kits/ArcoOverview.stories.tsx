import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Alert,
  Button,
  Card,
  Checkbox,
  Input,
  Link,
  Radio,
  Select,
  Space,
  Switch,
  Tabs,
  Tag,
  Tooltip,
} from '@ds/react-arco';

const meta: Meta = {
  title: 'Internal/颜色接入检查',
  tags: ['!dev'],
};
export default meta;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="pg-section">
      <div className="pg-section-title">{title}</div>
      {children}
    </div>
  );
}

export const Overview: StoryObj = {
  name: '颜色接入检查',
  render: () => (
    <>
      <h1 className="pg-h1">Arco 套件 · 颜色接入检查</h1>
      <p className="pg-lead">
        这些都是 Arco 原生控件，没有改过。改动 packages/spec 里的颜色并运行 pnpm tokens 后，这里应当跟着变化，
        用来确认 spec → build → 套件 这条链路是通的。
      </p>

      <Section title="按钮">
        <Space wrap>
          <Button type="primary">主要按钮</Button>
          <Button>次要按钮</Button>
          <Button type="outline">线框按钮</Button>
          <Button type="text">文字按钮</Button>
          <Button type="primary" status="success">成功</Button>
          <Button type="primary" status="warning">警告</Button>
          <Button type="primary" status="danger">危险</Button>
          <Button type="primary" disabled>禁用</Button>
        </Space>
      </Section>

      <Section title="表单控件">
        <Space wrap size="large" align="center">
          <Input style={{ width: 200 }} placeholder="请输入" allowClear />
          <Select style={{ width: 160 }} placeholder="请选择" options={['选项一', '选项二', '选项三']} />
          <Checkbox defaultChecked>复选框</Checkbox>
          <Radio.Group defaultValue="a" options={[{ label: '单选 A', value: 'a' }, { label: '单选 B', value: 'b' }]} />
          <Switch defaultChecked />
        </Space>
      </Section>

      <Section title="标签栏 / 标签 / 链接">
        <Tabs defaultActiveTab="1" style={{ maxWidth: 480 }}>
          <Tabs.TabPane key="1" title="账号登录" />
          <Tabs.TabPane key="2" title="验证码登录" />
          <Tabs.TabPane key="3" title="扫码登录" />
        </Tabs>
        <Space wrap style={{ marginTop: 12 }}>
          <Tag color="arcoblue">品牌</Tag>
          <Tag color="green">成功</Tag>
          <Tag color="orange">警告</Tag>
          <Tag color="red">危险</Tag>
          <Tag>默认</Tag>
          <Link>链接文字</Link>
        </Space>
      </Section>

      <Section title="卡片与浮层（圆角：卡片 8、文字提示 12、卡片内按钮仍为 4）">
        <Space size="large" align="start">
          <Card title="卡片标题" style={{ width: 280 }}>
            <p style={{ margin: '0 0 12px' }}>卡片内容</p>
            <Button type="primary">卡片里的按钮</Button>
          </Card>
          <div style={{ paddingTop: 48 }}>
            <Tooltip content="这是一条文字提示" popupVisible position="top">
              <Button>文字提示</Button>
            </Tooltip>
          </div>
        </Space>
      </Section>

      <Section title="反馈">
        <Space direction="vertical" style={{ width: 480 }}>
          <Alert type="info" content="这是一条提示信息" />
          <Alert type="success" content="操作成功" />
          <Alert type="warning" content="请注意" />
          <Alert type="error" content="出错了" />
        </Space>
      </Section>
    </>
  ),
};
