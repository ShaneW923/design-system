import type { Meta, StoryObj } from '@storybook/react-vite';
import { useGlobals } from 'storybook/preview-api';
import { AppShellDemo } from '@ds/business';
import { DocPage, Demo, FullscreenLink } from '../../components/DocPage';
import { ShellThemeBridge } from './ShellThemeBridge';
import {
  HeaderExamples,
  MenuExamples,
  UserExample,
  NotificationExample,
  BreadcrumbExample,
  ResultExamples,
  ShellLayoutExample,
} from './ShellExamples';
export default { title: '业务组件/应用框架' } satisfies Meta;
export const Blocks: StoryObj = {
  name: '区块',
  render: () => {
    const [globals, update] = useGlobals();
    return (
      <ShellThemeBridge globals={globals} update={update}>
        {(theme, change) => (
          <DocPage
            title="应用框架区块"
            desc="用于持续导航、全局操作和页面状态反馈。"
            usage={[
              '侧边菜单最多两级，无权限页面不出现在菜单里。',
              '常用操作使用可聚焦按钮；收起导航仍能打开二级菜单。',
              '个人菜单切换整页主题，消息支持已读状态与详情。',
              '切页后焦点移到标题；表单有修改时先确认离开。',
            ]}
          >
            <Demo id="layout" title="整体布局与跳到主要内容">
              <ShellLayoutExample />
            </Demo>
            <Demo id="header" title="顶栏组合">
              <HeaderExamples theme={theme} onThemeChange={change} />
            </Demo>
            <Demo id="navigation" title="侧边导航四种形式">
              <MenuExamples />
            </Demo>
            <Demo id="user" title="个人菜单">
              <UserExample theme={theme} onThemeChange={change} />
            </Demo>
            <Demo id="notifications" title="消息通知">
              <NotificationExample />
              <NotificationExample empty />
            </Demo>
            <Demo id="breadcrumb" title="面包屑">
              <BreadcrumbExample />
            </Demo>
            <Demo id="results" title="无权限、页面不存在、加载失败">
              <ResultExamples />
            </Demo>
          </DocPage>
        )}
      </ShellThemeBridge>
    );
  },
};
export const Overview: StoryObj = {
  name: '整体框架',
  render: () => {
    const [globals, update] = useGlobals();
    return (
      <ShellThemeBridge globals={globals} update={update}>
        {(theme, change) => (
          <DocPage
            title="整体框架"
            desc="将已有业务页面装入持续可用的导航、搜索与个人菜单。"
            usage={[
              '菜单多或包含二级时用侧边；一级少且无二级时用顶部；' +
                '一级少、二级多时用混合。',
              '小于 1200 默认收起侧边，小于 768 使用抽屉导航。',
              '全屏示例以 hash 同步地址，刷新和后退前进保留当前页面。',
              '查看固定顶栏、滚动和表单吸底栏，请打开全屏示例。',
            ]}
          >
            <Demo
              id="side"
              title="顶部与侧边"
              frame
              extra={<FullscreenLink id="业务组件-应用框架--side-page" />}
            >
              <AppShellDemo
                layout="side"
                syncHash={false}
                persistKey={false}
                style={{ height: 680 }}
                themePreference={theme}
                onThemeChange={change}
              />
            </Demo>
            <Demo
              id="top"
              title="顶部导航"
              frame
              extra={<FullscreenLink id="业务组件-应用框架--top-page" />}
            >
              <AppShellDemo
                layout="top"
                syncHash={false}
                persistKey={false}
                style={{ height: 680 }}
                themePreference={theme}
                onThemeChange={change}
              />
            </Demo>
            <Demo
              id="mix"
              title="混合导航"
              frame
              extra={<FullscreenLink id="业务组件-应用框架--mix-page" />}
            >
              <AppShellDemo
                layout="mix"
                syncHash={false}
                persistKey={false}
                style={{ height: 680 }}
                themePreference={theme}
                onThemeChange={change}
              />
            </Demo>
          </DocPage>
        )}
      </ShellThemeBridge>
    );
  },
};
function DemoRender(props: React.ComponentProps<typeof AppShellDemo>) {
  const [globals, update] = useGlobals();
  return (
    <ShellThemeBridge globals={globals} update={update}>
      {(theme, change) => (
        <AppShellDemo
          {...props}
          themePreference={theme}
          onThemeChange={change}
        />
      )}
    </ShellThemeBridge>
  );
}
const fullscreen: StoryObj = {
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div style={{ position: 'fixed', inset: 0, overflow: 'hidden' }}>
        <Story />
      </div>
    ),
  ],
};
export const SidePage: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () =>
    DemoRender({ layout: 'side', persistKey: 'ds-shell-collapsed-side' }),
};
export const TopPage: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () =>
    DemoRender({ layout: 'top', persistKey: 'ds-shell-collapsed-top' }),
};
export const MixPage: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () =>
    DemoRender({ layout: 'mix', persistKey: 'ds-shell-collapsed-mix' }),
};
export const DualPage: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () =>
    DemoRender({ variant: 'dual', persistKey: 'ds-shell-collapsed-dual' }),
};
export const Forbidden: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => DemoRender({ initialKey: '/security' }),
};
export const NotFound: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => DemoRender({ initialKey: '/missing' }),
};
export const Failure: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => DemoRender({ initialKey: '/data' }),
};
