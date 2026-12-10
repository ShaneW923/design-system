import type { Meta, StoryObj } from '@storybook/react-vite';
import { useGlobals } from 'storybook/preview-api';
import {
  AppShellDemo,
  PersonalSettingsPage,
  SystemSettingsPage,
} from '@ds/business';
import { DocPage, Demo, FullscreenLink } from '../../components/DocPage';
import { ShellThemeBridge } from './ShellThemeBridge';
import {
  SettingsLayoutExample,
  SettingItemsExample,
  PermissionExample,
  DangerExample,
  MemberExample,
  SystemIdentityExample,
} from './SettingsExamples';
export default { title: '业务组件/设置' } satisfies Meta;
export const Blocks: StoryObj = {
  name: '区块',
  render: () => (
    <DocPage
      title="设置区块"
      desc="按生效方式组织个人偏好、团队配置和权限管理。"
      usage={[
        '开关立即生效；需要保存的多个选项使用多选框。',
        '区块编辑同时只打开一个，整页保存用于有关联的多组配置。',
        '无权限操作区分隐藏、禁用说明、字段脱敏和页面拒绝访问。',
        '布局与权限矩阵规则已定，账号操作仅为本地演示。',
      ]}
    >
      <Demo id="layout" title="设置导航与内容">
        <SettingsLayoutExample />
      </Demo>
      <Demo id="items" title="立即生效与区块编辑">
        <SettingItemsExample />
      </Demo>
      <Demo id="page-save" title="整页保存">
        <SystemSettingsPage syncHash={false} />
      </Demo>
      <Demo id="danger" title="危险操作与输入名称确认">
        <DangerExample />
      </Demo>
      <Demo id="permissions" title="权限矩阵：全选、半选与查看前提">
        <PermissionExample />
      </Demo>
      <Demo id="members" title="成员与批量操作">
        <MemberExample />
      </Demo>
    </DocPage>
  ),
};
function PersonalRender(
  syncHash: boolean,
  initialKey?: string,
  failFirstSwitch?: boolean,
) {
  const [globals, update] = useGlobals();
  return (
    <ShellThemeBridge globals={globals} update={update}>
      {(theme, change) => (
        <PersonalSettingsPage
          syncHash={syncHash}
          initialKey={initialKey}
          themePreference={theme}
          onThemeChange={change}
          failFirstSwitch={failFirstSwitch}
        />
      )}
    </ShellThemeBridge>
  );
}
export const Personal: StoryObj = {
  name: '个人设置',
  render: () => {
    const [globals, update] = useGlobals();
    return (
      <ShellThemeBridge globals={globals} update={update}>
        {(theme, change) => (
          <DocPage
            title="个人设置"
            desc="维护个人资料、账号安全、通知与显示偏好。"
            usage={[
              '个人资料区块编辑，保存后停留当前页。',
              '通知开关立即生效，接收方式多选后需保存。',
              '偏好主题与个人菜单共用状态。',
              '手机号、密码、设备均为演示，请勿输入真实凭证。',
            ]}
          >
            <Demo
              id="page"
              title="个人设置整页"
              frame
              extra={<FullscreenLink id="业务组件-设置--personal-page" />}
            >
              <PersonalSettingsPage
                syncHash={false}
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
export const System: StoryObj = {
  name: '系统设置',
  render: () => (
    <DocPage
      title="系统设置"
      desc="管理团队资料、成员、角色权限与操作日志。"
      usage={[
        '团队信息使用整页保存；成员操作复用列表规则。',
        '权限矩阵先有查看权限，其他权限才可配置，修改后需保存。',
        '切换当前身份可检查只读、禁用说明、脱敏与 403。',
        '危险操作说明后果，删除团队需输入准确名称。',
      ]}
    >
      <Demo
        id="page"
        title="系统设置整页"
        frame
        extra={<FullscreenLink id="业务组件-设置--system-page" />}
      >
        <SystemIdentityExample syncHash={false} />
      </Demo>
    </DocPage>
  ),
};
const fullscreen: StoryObj = {
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div style={{ position: 'fixed', inset: 0, overflow: 'auto' }}>
        <Story />
      </div>
    ),
  ],
};
export const PersonalPage: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => PersonalRender(true),
};
export const SystemPage: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <SystemIdentityExample />,
};
export const SaveFailure: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <SystemIdentityExample failFirstSave />,
};
export const SwitchFailure: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => PersonalRender(true, 'notifications', true),
};
export const MembersEmpty: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <SystemSettingsPage initialKey="members" memberState="empty" />,
};
export const MembersLoading: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => (
    <SystemSettingsPage initialKey="members" memberState="loading" />
  ),
};
export const MembersError: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => <SystemSettingsPage initialKey="members" memberState="error" />,
};
export const InShell: StoryObj = {
  ...fullscreen,
  tags: ['!dev'],
  render: () => {
    const [globals, update] = useGlobals();
    return (
      <ShellThemeBridge globals={globals} update={update}>
        {(theme, change) => (
          <AppShellDemo
            initialKey="/settings/system/team"
            themePreference={theme}
            onThemeChange={change}
          />
        )}
      </ShellThemeBridge>
    );
  },
};
