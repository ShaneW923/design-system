import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link, Space, Typography } from '@ds/react-arco';
import * as Icons from '@ds/react-arco/icon';
import { DemoPage, Example } from '../../../components/DemoPage';
import { ButtonDoc } from '../Button.stories';
import { SizesDoc } from '../Sizes.stories';

const meta: Meta = { title: '基础组件/通用' };
export default meta;

export const SizesPage: StoryObj = { name: '控件尺寸 Sizes', render: () => <SizesDoc /> };
export const ButtonPage: StoryObj = { name: '按钮 Button', render: () => <ButtonDoc /> };

export const LinkDemo: StoryObj = {
  name: '链接 Link',
  render: () => (
    <DemoPage title="链接 Link" desc="跳转到其他页面或执行轻量操作。" follow="">
      <Example title="基本用法">
        <Space size={24}>
          <Link href="#">链接</Link>
          <Link href="#" disabled>禁用链接</Link>
          <Link href="#" status="error">危险链接</Link>
          <Link href="#" icon>带图标</Link>
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const TypographyDemo: StoryObj = {
  name: '排版 Typography',
  render: () => (
    <DemoPage title="排版 Typography" follow="typography">
      <Example title="标题与段落">
        <Typography.Title heading={5} style={{ marginTop: 0 }}>区块标题</Typography.Title>
        <Typography.Paragraph>
          正文段落，可以包含 <Typography.Text code>code</Typography.Text>、<Typography.Text mark>标记</Typography.Text>、
          <Typography.Text bold>加粗</Typography.Text>、<Typography.Text type="secondary">次要文字</Typography.Text>。
        </Typography.Paragraph>
      </Example>
      <Example title="可复制、可编辑、省略" desc="组件库排版组件主要在需要这些功能时使用；普通标题、正文用文本角色类 .ds-text-*。">
        <Typography.Paragraph copyable>可以复制的文字</Typography.Paragraph>
        <Typography.Paragraph editable={{}}>点击右侧图标可以编辑</Typography.Paragraph>
        <Typography.Paragraph ellipsis={{ rows: 1, showTooltip: true }} style={{ maxWidth: 320 }}>
          这是一段很长很长的文字，超出一行之后会被省略，悬停时显示完整内容。
        </Typography.Paragraph>
      </Example>
    </DemoPage>
  ),
};

const iconNames = Object.keys(Icons).filter((k) => k.startsWith('Icon')).slice(0, 96) as (keyof typeof Icons)[];

export const IconDemo: StoryObj = {
  name: '图标 Icon',
  render: () => (
    <DemoPage title="图标 Icon" desc="从 @ds/react-arco/icon 导入。颜色默认跟随文字；常规功能图标用 icon.medium。" follow="">
      <Example title="部分图标" desc="完整列表见组件库图标页。">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))', gap: 8 }}>
          {iconNames.map((n) => {
            const I = Icons[n] as React.ComponentType<{ style?: React.CSSProperties }>;
            return (
              <div key={n} style={{ display: 'grid', justifyItems: 'center', gap: 6, padding: 12, color: 'var(--ds-color-icon-medium)' }}>
                <I style={{ fontSize: 20 }} />
                <span className="pg-muted" style={{ fontSize: 11 }}>{n.replace('Icon', '')}</span>
              </div>
            );
          })}
        </div>
      </Example>
    </DemoPage>
  ),
};
