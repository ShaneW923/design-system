# 个人设置案例代码

完整代码共 12 个文件，入口是 `settings/PersonalSettingsPage.tsx`。用法、交互和边界数据见[个人设置](../usage/pattern/personal-settings.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { PersonalSettingsPage } from './examples/settings/PersonalSettingsPage';
```

## settings/PersonalSettingsPage.tsx

```tsx
import { SettingsSession } from './SettingsSession';
import { useState } from 'react';
import { Message } from '@ds/react-arco';
import { PageContainer, ResultPage, SettingsLayout, type ShellThemePreference } from '@ds/business';
import { useSettingsRoute } from './useSettingsRoute';
import { personalItems, type PersonalSettingsProps } from './model';
import { ProfileSettings } from './ProfileSettings';
import { SecuritySettings } from './SecuritySettings';
import { NotificationSettings } from './NotificationSettings';
import { PreferenceSettings } from './PreferenceSettings';
import './settings.css';
function PersonalSettingsPageContent(props: PersonalSettingsProps) {
  const route = useSettingsRoute('personal', props);
  const [localTheme, setLocalTheme] = useState<ShellThemePreference>('light');
  const selected = personalItems.find((i) => i.key === route.key);
  return (
    <SettingsLayout
      items={personalItems}
      activeKey={route.key}
      onChange={route.navigate}
      className={props.className}
      style={props.style}
    >
      {selected ? (
        <PageContainer title={selected.label} className="ds-settings-page">
          <div key={route.key}>
            {route.key === 'profile' && (
              <ProfileSettings onDirtyChange={route.dirty} />
            )}
            {route.key === 'security' && <SecuritySettings />}
            {route.key === 'notifications' && (
              <NotificationSettings
                onDirtyChange={route.dirty}
                failFirst={props.failFirstSwitch}
              />
            )}
            {route.key === 'preferences' && (
              <PreferenceSettings
                theme={props.themePreference ?? localTheme}
                onThemeChange={(v) => {
                  setLocalTheme(v);
                  props.onThemeChange?.(v);
                  Message.success('已保存');
                }}
              />
            )}
          </div>
        </PageContainer>
      ) : (
        <ResultPage status="404" onHome={() => route.navigate('profile')} />
      )}
    </SettingsLayout>
  );
}

export function PersonalSettingsPage(props: PersonalSettingsProps) {
  return (
    <SettingsSession>
      <PersonalSettingsPageContent {...props} />
    </SettingsSession>
  );
}
```

## settings/SettingsSession.tsx

```tsx
import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
  type SetStateAction,
} from 'react';
// 只保留当前演示会话的已保存值；不写持久化存储，不接收密码或原始手机号。
const Session = createContext<Map<string, unknown> | undefined>(undefined);
export function SettingsSession({ children }: { children: ReactNode }) {
  const parent = useContext(Session),
    own = useRef(new Map<string, unknown>());
  return (
    <Session.Provider value={parent ?? own.current}>
      {children}
    </Session.Provider>
  );
}
export function useSettingsState<T>(key: string, initial: T | (() => T)) {
  const session = useContext(Session);
  const [value, setValue] = useState<T>(() =>
    session?.has(key)
      ? (session.get(key) as T)
      : typeof initial === 'function'
        ? (initial as () => T)()
        : initial,
  );
  const update = (next: SetStateAction<T>) =>
    setValue((current) => {
      const result =
        typeof next === 'function'
          ? (next as (current: T) => T)(current)
          : next;
      session?.set(key, result);
      return result;
    });
  return [value, update] as const;
}
```

## settings/useSettingsRoute.ts

```ts
import { useEffect } from 'react';
import { useHashNavigation } from '../shell/useHashNavigation';
import type { SettingsPageProps } from './model';
export function useSettingsRoute(
  scope: 'personal' | 'system',
  props: SettingsPageProps,
) {
  const prefix = `/settings/${scope}/`;
  const navigation = useHashNavigation(
    prefix + (props.initialKey ?? (scope === 'personal' ? 'profile' : 'team')),
    props.syncHash !== false && !props.onNavigate,
  );
  const path = props.activeKey ?? navigation.activeKey;
  const key = path.startsWith(prefix)
    ? path.slice(prefix.length).split('?')[0]
    : 'missing';
  const navigate = (next: string) =>
    (props.onNavigate ?? navigation.navigate)(prefix + next);
  const dirty = (next: boolean) => {
    navigation.onDirtyChange(next);
    props.onDirtyChange?.(next);
  };
  useEffect(() => () => props.onDirtyChange?.(false), []);
  return { key, path, navigate, dirty };
}
```

## settings/model.ts

```ts
import {
  type PermissionModule,
  type PermissionValue,
  type ShellThemePreference,
} from '@ds/business';
import type { CSSProperties } from 'react';
export interface SettingsPermissions {
  manageTeam: boolean;
  manageMembers: boolean;
  invite: boolean;
  viewPhone: boolean;
  viewRoles: boolean;
  viewLogs: boolean;
}
export const adminPermissions: SettingsPermissions = {
  manageTeam: true,
  manageMembers: true,
  invite: true,
  viewPhone: true,
  viewRoles: true,
  viewLogs: true,
};
export const memberPermissions: SettingsPermissions = {
  manageTeam: false,
  manageMembers: false,
  invite: false,
  viewPhone: false,
  viewRoles: false,
  viewLogs: false,
};
export const personalItems = [
  { key: 'profile', label: '个人资料', group: '个人' },
  { key: 'security', label: '账号与安全', group: '个人' },
  { key: 'notifications', label: '通知', group: '个人' },
  { key: 'preferences', label: '偏好', group: '个人' },
];
export const systemItems = [
  { key: 'team', label: '团队信息', group: '团队' },
  { key: 'members', label: '成员管理', group: '团队' },
  { key: 'roles', label: '角色与权限', group: '团队' },
  { key: 'logs', label: '操作日志', group: '团队' },
];
export interface SettingsPageProps {
  activeKey?: string;
  onNavigate?: (path: string) => void | boolean | Promise<boolean>;
  onDirtyChange?: (dirty: boolean) => void;
  syncHash?: boolean;
  initialKey?: string;
  className?: string;
  style?: CSSProperties;
}
export interface PersonalSettingsProps extends SettingsPageProps {
  themePreference?: ShellThemePreference;
  onThemeChange?: (theme: ShellThemePreference) => void;
  failFirstSwitch?: boolean;
}
export const settingsDepartments = ['研发', '设计', '产品', '运营'];
export interface SettingsMember {
  id: string;
  name: string;
  phone: string;
  department: string;
  role: string;
  status: '已加入' | '待加入' | '已停用';
  joined: string;
}
export const makeSettingsMembers = (): SettingsMember[] =>
  Array.from({ length: 26 }, (_, i) => ({
    id: `M${String(i + 1).padStart(3, '0')}`,
    name:
      ['林一', '周宁', '陈禾', '许川'][i] ??
      `成员${String(i + 1).padStart(2, '0')}`,
    phone: `138****${String(8000 + i)}`,
    department: settingsDepartments[i % 4],
    role: i === 0 ? '所有者' : i < 3 ? '管理员' : '成员',
    status: i % 7 === 6 ? '待加入' : i % 9 === 8 ? '已停用' : '已加入',
    joined: i % 7 === 6 ? '—' : `2026-11-${String(i + 1).padStart(2, '0')}`,
  }));
export const permissionModules: PermissionModule[] = [
  '工作台',
  '项目',
  '任务',
  '审批',
  '知识',
  '数据分析',
  '系统设置',
].map((name, i) => ({
  name,
  items: [
    { id: `${i}-a`, name: `${name}内容` },
    { id: `${i}-b`, name: `${name}记录` },
  ],
}));
export const initialPermissions = (full = false): PermissionValue =>
  Object.fromEntries(
    permissionModules
      .flatMap((module) => module.items)
      .map((item) => [item.id, [true, full, full, full, full]]),
  );

export function maskMemberSearch(value: string) {
  return value
    .replace(
      /1\d{10}/g,
      (phone) => phone.slice(0, 3) + '****' + phone.slice(-4),
    )
    .slice(0, 80);
}
```

## settings/ProfileSettings.tsx

```tsx
import { useSettingsState } from './SettingsSession';
import { useRef, useState } from 'react';
import { Form, Input } from '@ds/react-arco';
import {
  askDiscard,
  EditableSettingSection,
  FormSection,
  PersonAvatar,
  SettingItem,
  SettingsImageUpload,
} from '@ds/business';
export function ProfileSettings({
  onDirtyChange,
}: {
  onDirtyChange: (dirty: boolean) => void;
}) {
  const [editing, setEditing] = useState<string>(),
    dirty = useRef(false);
  const [profile, setProfile] = useSettingsState<Record<string, unknown>>(
    'profile',
    {
      name: '林一',
      title: '体验设计师',
      avatar: undefined,
    },
  );
  const [bio, setBio] = useSettingsState<Record<string, unknown>>('bio', {
    bio: '关注协作流程与数据产品体验。',
  });
  const changed = (next: boolean) => {
    dirty.current = next;
    onDirtyChange(next);
  };
  const edit = async (key: string) => {
    if (await askDiscard(dirty.current)) {
      changed(false);
      setEditing(key);
    }
  };
  const close = () => {
    changed(false);
    setEditing(undefined);
  };
  return (
    <>
      <EditableSettingSection
        title="基本资料"
        values={profile}
        editing={editing === 'profile'}
        onEdit={() => void edit('profile')}
        onClose={close}
        onSave={setProfile}
        onDirtyChange={changed}
        read={
          <>
            <SettingItem name="头像">
              <PersonAvatar
                name={String(profile.name)}
                src={profile.avatar as string | undefined}
                size={48}
              />
            </SettingItem>
            <SettingItem name="姓名">{String(profile.name)}</SettingItem>
            <SettingItem name="职位">{String(profile.title)}</SettingItem>
            <SettingItem name="部门" description="由管理员维护">
              设计
            </SettingItem>
          </>
        }
      >
        {() => (
          <>
            <Form.Item field="avatar" label="头像">
              <SettingsImageUpload
                name={String(profile.name)}
                hint="JPG / PNG，不超过 2MB，仅本地预览"
              />
            </Form.Item>
            <FormSection columns={2} card={false}>
              <Form.Item
                field="name"
                label="姓名"
                rules={[{ required: true, message: '请输入姓名' }]}
              >
                <Input maxLength={30} />
              </Form.Item>
              <Form.Item field="title" label="职位">
                <Input maxLength={50} />
              </Form.Item>
              <Form.Item label="部门" extra="由管理员维护">
                <Input value="设计" readOnly />
              </Form.Item>
            </FormSection>
          </>
        )}
      </EditableSettingSection>
      <EditableSettingSection
        title="个人简介"
        description="介绍你的职责与关注方向。"
        values={bio}
        editing={editing === 'bio'}
        onEdit={() => void edit('bio')}
        onClose={close}
        onSave={setBio}
        onDirtyChange={changed}
        read={<SettingItem name="简介">{String(bio.bio) || '—'}</SettingItem>}
      >
        {() => (
          <Form.Item field="bio" label="个人简介">
            <Input.TextArea maxLength={200} showWordLimit />
          </Form.Item>
        )}
      </EditableSettingSection>
    </>
  );
}
```

## settings/SecuritySettings.tsx

```tsx
import { useSettingsState } from './SettingsSession';
import { useState } from 'react';
import { Button, Message, Tag } from '@ds/react-arco';
import { SettingsModalForm } from './SettingsModalForm';
import { askConfirm, SettingItem, SettingSection } from '@ds/business';
export function SecuritySettings() {
  const [modal, setModal] = useState<'phone' | 'password'>(),
    [phone, setPhone] = useSettingsState('masked-phone', '138****8000');
  const [devices, setDevices] = useSettingsState('demo-devices', [
    { id: 'local', name: 'Chrome · macOS', place: '本地演示', time: '刚刚' },
    {
      id: 'mobile',
      name: 'Safari · iPhone',
      place: '上海（演示）',
      time: '2026-12-09 18:20',
    },
    {
      id: 'desktop',
      name: 'Edge · Windows',
      place: '杭州（演示）',
      time: '2026-12-08 09:10',
    },
  ]);
  return (
    <>
      <SettingSection
        title="账号信息"
        description="账号操作仅为演示，不连接真实账号服务。"
      >
        <SettingItem
          name="手机号"
          description="展示脱敏号码，修改不发送真实短信。"
        >
          <span>{phone}</span>
          <Button onClick={() => setModal('phone')}>修改手机号</Button>
        </SettingItem>
        <SettingItem
          name="密码"
          description="定期检查账号安全，不要在演示中输入真实密码。"
        >
          <Button onClick={() => setModal('password')}>修改密码</Button>
        </SettingItem>
      </SettingSection>
      <SettingSection
        title="登录设备"
        description="设备与地点均为演示数据。下线只移除此列表记录。"
      >
        {devices.map((d) => (
          <SettingItem
            key={d.id}
            name={d.name}
            description={`${d.place} · 最近活跃 ${d.time}`}
          >
            {d.id === 'local' ? (
              <Tag>本机</Tag>
            ) : (
              <Button
                onClick={async () => {
                  if (
                    await askConfirm(
                      '下线该设备？',
                      '下线后，该设备需要重新登录。此操作仅为演示。',
                      '下线设备',
                    )
                  ) {
                    setDevices((all) => all.filter((x) => x.id !== d.id));
                    Message.success('演示：设备已下线');
                  }
                }}
              >
                下线设备
              </Button>
            )}
          </SettingItem>
        ))}
      </SettingSection>
      <SettingsModalForm
        kind={modal}
        onClose={() => setModal(undefined)}
        onSaved={(values) => {
          if (typeof values?.phone === 'string') setPhone(values.phone);
        }}
      />
    </>
  );
}
```

## settings/NotificationSettings.tsx

```tsx
import { useSettingsState } from './SettingsSession';
import { useRef, useState } from 'react';
import { Checkbox, Form, Message, Switch } from '@ds/react-arco';
import { EditableSettingSection, SettingItem, SettingSection } from '@ds/business';
// 每个事件写清楚什么时候提醒，不用同一句通用说明。
const events = [
  '任务分配给我',
  '任务即将逾期',
  '审批待我处理',
  '审批结果',
  '评论 @我',
  '系统公告',
];
const eventNotes = [
  '有人把任务分配给你时提醒',
  '你负责的任务截止前 1 天提醒',
  '有审批需要你处理时提醒',
  '你提交的审批通过或驳回时提醒',
  '有人在评论中提到你时提醒',
  '团队发布新公告时提醒',
];
export function NotificationSettings({
  onDirtyChange,
  failFirst,
}: {
  onDirtyChange: (dirty: boolean) => void;
  failFirst?: boolean;
}) {
  const [enabled, setEnabled] = useSettingsState('notification-events', () =>
    events.map(() => true),
  );
  const [busy, setBusy] = useState<number>(),
    failed = useRef(false);
  const [editing, setEditing] = useState(false);
  const [channels, setChannels] = useSettingsState<Record<string, unknown>>(
    'notification-channels',
    {
      channels: ['站内消息', '邮件'],
    },
  );
  return (
    <>
      <SettingSection title="事件通知" description="选择需要提醒你的事件。">
        {events.map((name, index) => (
          <SettingItem
            key={name}
            name={name}
            description={eventNotes[index]}
          >
            <Switch
              aria-label={name}
              checked={enabled[index]}
              loading={busy === index}
              disabled={busy !== undefined}
              onChange={async (next) => {
                setEnabled((v) => v.map((x, i) => (i === index ? next : x)));
                setBusy(index);
                await new Promise((r) => setTimeout(r, 400));
                if (failFirst && !failed.current) {
                  failed.current = true;
                  setEnabled((v) => v.map((x, i) => (i === index ? !next : x)));
                  Message.error('设置失败，请重试');
                } else Message.success(`已${next ? '开启' : '关闭'}${name}`);
                setBusy(undefined);
              }}
            />
          </SettingItem>
        ))}
      </SettingSection>
      <EditableSettingSection
        title="接收方式"
        description="选择通知发送到哪里。"
        values={channels}
        editing={editing}
        onEdit={() => setEditing(true)}
        onClose={() => {
          setEditing(false);
          onDirtyChange(false);
        }}
        onSave={setChannels}
        onDirtyChange={onDirtyChange}
        read={
          <SettingItem name="接收方式">
            {(channels.channels as string[]).join('、') || '不接收'}
          </SettingItem>
        }
      >
        {() => (
          <Form.Item field="channels" label="接收方式">
            <Checkbox.Group options={['站内消息', '邮件', '短信']} />
          </Form.Item>
        )}
      </EditableSettingSection>
    </>
  );
}
```

## settings/PreferenceSettings.tsx

```tsx
import { useSettingsState } from './SettingsSession';
import { useState } from 'react';
import { Message, Radio, Select } from '@ds/react-arco';
import { SettingItem, SettingSection, type ShellThemePreference } from '@ds/business';
import './settings.css';
export function PreferenceSettings({
  theme,
  onThemeChange,
}: {
  theme: ShellThemePreference;
  onThemeChange: (theme: ShellThemePreference) => void;
}) {
  const [language, setLanguage] = useSettingsState('language', '简体中文'),
    [zone, setZone] = useSettingsState('timezone', 'Asia/Shanghai');
  const [date, setDate] = useSettingsState('date-format', '2026-12-10');
  return (
    <SettingSection
      title="显示与地区"
      description="修改后立即生效。"
    >
      <SettingItem name="主题" description="也可以在右上角个人菜单中切换。">
        <Radio.Group
          className="ds-setting-radios"
          aria-label="主题"
          value={theme}
          onChange={onThemeChange}
          options={[
            { label: '跟随系统', value: 'system' },
            { label: '亮色', value: 'light' },
            { label: '暗色', value: 'dark' },
          ]}
        />
      </SettingItem>
      <SettingItem name="语言" description="示例界面保持简体中文。">
        <Select
          className="ds-setting-select"
          aria-label="语言"
          value={language}
          options={['简体中文', 'English']}
          onChange={(v) => {
            setLanguage(v);
            Message.info('演示：语言偏好已保存');
          }}
        />
      </SettingItem>
      <SettingItem name="时区">
        <Select
          className="ds-setting-select"
          aria-label="时区"
          value={zone}
          options={[
            { value: 'Asia/Shanghai', label: '(UTC+08:00) 北京、上海' },
            { value: 'Asia/Tokyo', label: '(UTC+09:00) 东京' },
            { value: 'UTC', label: '(UTC+00:00) 协调世界时' },
          ]}
          style={{ width: 200 }}
          onChange={(v) => {
            setZone(v);
            Message.success('已保存');
          }}
        />
      </SettingItem>
      <SettingItem name="日期格式">
        <Select
          className="ds-setting-select"
          aria-label="日期格式"
          value={date}
          options={['2026-12-10', '2026/12/10', '12月10日']}
          onChange={(v) => {
            setDate(v);
            Message.success('已保存');
          }}
        />
      </SettingItem>
    </SettingSection>
  );
}
```

## settings/settings.css

```css
.ds-settings-roles aside > .ds-settings-role {
  display: flex;
  align-items: center;
  gap: var(--ds-space-8);
  width: 100%;
  border: 0;
  border-radius: var(--ds-radius-4);
  padding: var(--ds-space-12);
  background: transparent;
  text-align: left;
  font: inherit;
  color: var(--ds-color-text-strong);
  cursor: pointer;
  min-height: 40px;
}
.ds-settings-roles aside > button:hover {
  background: var(--ds-color-fill-tertiary);
}
.ds-settings-roles aside > button.is-active {
  background: var(--ds-color-fill-selected);
  color: var(--ds-color-text-selected);
}
.ds-settings-page {
  padding: 0 !important;
}
.ds-setting-control > .ds-setting-select {
  width: 180px;
}
.ds-settings-actions > .ds-settings-batch-select {
  min-width: 112px;
}
.ds-settings-footer {
  margin: var(--ds-space-16) 0;
}
.ds-settings-members td .ds-wb-link {
  display: inline-flex;
  align-items: center;
  gap: var(--ds-space-8);
  white-space: nowrap;
}
.ds-settings-phone {
  display: inline;
  color: var(--ds-color-text-medium);
  margin-top: 0;
  font-size: var(--ds-text-body-small-size);
  font-family: var(--ds-font-family-numeric);
}
.ds-settings-state {
  padding: var(--ds-space-32);
  text-align: center;
}
.ds-settings-roles {
  display: grid;
  grid-template-columns: 144px minmax(0, 1fr);
  gap: var(--ds-space-16);
}
.ds-settings-roles aside {
  align-self: start;
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-4);
  padding: var(--ds-space-8);
  border-radius: var(--ds-radius-8);
  background: var(--ds-color-background-primary);
}
.ds-settings-roles aside > .ds-settings-role-add {
  width: 100%;
  margin-bottom: var(--ds-space-4);
}
.ds-settings-roles aside > button > span {
  margin-left: auto;
  font-size: var(--ds-text-body-small-size);
}
.ds-settings-role-content {
  min-width: 0;
}
.ds-settings-log-diff {
  width: 100%;
  overflow-x: auto;
}
.ds-settings-log-diff table {
  width: 100%;
  border-collapse: collapse;
}
.ds-settings-log-diff th,
.ds-settings-log-diff td {
  padding: var(--ds-space-8);
  text-align: left;
  border-bottom: 1px solid var(--ds-color-border-weak);
  white-space: normal;
}
.ds-settings-log-diff .is-changed {
  background: var(--ds-color-fill-warning-weak);
}
.ds-settings-logs .ds-settings-log-select {
  width: 128px;
}
@media (max-width: 767px) {
  .ds-setting-control .ds-setting-radios {
    display: flex;
    flex-wrap: wrap;
  }
  .ds-settings-roles {
    grid-template-columns: minmax(0, 1fr);
  }
  .ds-settings-roles aside {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: var(--ds-space-8);
  }
  .ds-settings-roles aside > .ds-settings-role,
  .ds-settings-roles aside > .ds-settings-role-add {
    width: auto;
    margin-bottom: 0;
  }
  .ds-settings-logs .ds-settings-log-range {
    max-width: 100%;
  }
  .ds-settings-member-toolbar > * {
    flex-wrap: wrap;
  }
}
.ds-settings-members td .ds-settings-actions {
  flex-wrap: nowrap;
  gap: var(--ds-space-4);
}
```

## shell/useHashNavigation.tsx

```tsx
import { useEffect, useRef, useState } from 'react';
import { confirmAction } from '@ds/react-arco';
const readHash = (fallback: string) => {
  if (typeof window === 'undefined' || !location.hash.startsWith('#/'))
    return fallback;
  try {
    return decodeURI(location.hash.slice(1));
  } catch {
    return location.hash.slice(1);
  }
};
export function useHashNavigation(initialKey: string, syncHash: boolean) {
  const [activeKey, setActiveKey] = useState(() =>
    syncHash ? readHash(initialKey) : initialKey,
  );
  const route = useRef(activeKey);
  const dirty = useRef(false);
  const index = useRef(0);
  const locked = useRef(false);
  const pending = useRef<{ key: string; delta: number }>();
  const allow = useRef<string>();
  const restoring = useRef(false);
  const confirm = () =>
    new Promise<boolean>((resolve) => {
      if (!dirty.current) return resolve(true);
      confirmAction({
        title: '放弃未保存的修改？',
        content: '离开后，已填写的内容不会保存。',
        okText: '放弃修改',
        cancelText: '继续编辑',
        onOk: () => resolve(true),
        onCancel: () => resolve(false),
      });
    });
  const commit = (key: string) => {
    route.current = key;
    dirty.current = false;
    setActiveKey(key);
  };
  const navigate = async (key: string) => {
    if (key === route.current) return true;
    if (locked.current) return false;
    locked.current = true;
    const accepted = await confirm();
    locked.current = false;
    if (!accepted) return false;
    if (syncHash) {
      index.current += 1;
      history.pushState(
        { ...history.state, dsShellIndex: index.current },
        '',
        `#${key}`,
      );
    }
    commit(key);
    return true;
  };
  useEffect(() => {
    if (!syncHash) return;
    index.current = history.state?.dsShellIndex ?? 0;
    history.replaceState(
      { ...history.state, dsShellIndex: index.current },
      '',
      `#${route.current}`,
    );
    const changed = () => {
      const key = readHash(initialKey);
      if (restoring.current) {
        if (key !== route.current) return;
        restoring.current = false;
        const request = pending.current;
        if (!request) return;
        confirm().then((accepted) => {
          pending.current = undefined;
          locked.current = false;
          if (accepted) {
            allow.current = request.key;
            history.go(request.delta);
          }
        });
        return;
      }
      if (key === route.current || locked.current) return;
      const nextIndex = history.state?.dsShellIndex ?? index.current + 1;
      history.replaceState(
        { ...history.state, dsShellIndex: nextIndex },
        '',
        location.href,
      );
      if (
        dirty.current &&
        allow.current !== key &&
        nextIndex !== index.current
      ) {
        locked.current = true;
        pending.current = { key, delta: nextIndex - index.current };
        restoring.current = true;
        history.go(index.current - nextIndex);
        return;
      }
      allow.current = undefined;
      index.current = nextIndex;
      commit(key);
    };
    window.addEventListener('hashchange', changed);
    window.addEventListener('popstate', changed);
    return () => {
      window.removeEventListener('hashchange', changed);
      window.removeEventListener('popstate', changed);
    };
  }, [syncHash]);
  return {
    activeKey,
    navigate,
    onDirtyChange: (value: boolean) => {
      dirty.current = value;
    },
  };
}
```

## settings/SettingsModalForm.tsx

```tsx
/** 设置示例的弹窗表单：账号类只回传脱敏结果，密码不离开临时表单。 */
import { useRef } from 'react';
import type { FormInstance } from '@ds/react-arco';
import { ModalForm } from '@ds/business';
import {
  SettingsModalFields,
  settingsModalTitles,
  type SettingsModalKind,
} from './SettingsModalFields';

const submitTexts: Partial<Record<SettingsModalKind, string>> = {
  invite: '邀请成员',
  transfer: '下一步',
  role: '新建角色',
  phone: '修改',
  password: '修改',
};

export function SettingsModalForm({
  kind,
  roles,
  initial,
  onClose,
  onSaved,
}: {
  /** 有值时打开对应的表单 */
  kind?: SettingsModalKind;
  roles?: string[];
  initial?: Record<string, unknown>;
  onClose: () => void;
  onSaved?: (values: Record<string, unknown>) => void;
}) {
  // 关闭动画期间保留上一张表单，避免内容先消失。
  const last = useRef<SettingsModalKind>('phone');
  if (kind) last.current = kind;
  const shown = last.current;
  const current = useRef<FormInstance>();
  const account = shown === 'phone' || shown === 'password';
  return (
    <ModalForm
      visible={Boolean(kind)}
      title={settingsModalTitles[shown]}
      submitText={submitTexts[shown]}
      successText={account ? '演示：已修改' : '已保存'}
      errorText="保存失败，请稍后重试"
      editing={false}
      initial={initial}
      onClose={() => {
        // 密码、手机号关闭即清空，不留在内存里
        current.current?.resetFields();
        onClose();
      }}
      onSubmit={() => new Promise((resolve) => setTimeout(resolve, 400))}
      onSaved={(values) => {
        const phone = String(values.phone ?? '');
        onSaved?.(
          shown === 'password'
            ? {}
            : shown === 'phone'
              ? { phone: `${phone.slice(0, 3)}****${phone.slice(-4)}` }
              : values,
        );
      }}
    >
      {(form) => {
        current.current = form;
        return <SettingsModalFields kind={shown} form={form} roles={roles} />;
      }}
    </ModalForm>
  );
}
```

## settings/SettingsModalFields.tsx

```tsx
import { useEffect, useState } from 'react';
import { Button, Form, Input, Message, Select } from '@ds/react-arco';
import { makeSettingsMembers, settingsDepartments } from './model';
import { useSettingsState } from './SettingsSession';
export type SettingsModalKind =
  'phone' | 'password' | 'invite' | 'member' | 'role' | 'transfer';
export const settingsModalTitles: Record<SettingsModalKind, string> = {
  phone: '修改手机号（演示）',
  password: '修改密码（演示）',
  invite: '邀请成员（演示）',
  member: '编辑成员',
  role: '新建角色',
  transfer: '转让团队（演示）',
};
// 新所有者只能从已加入、且不是当前所有者的成员里选。
function TransferFields() {
  const [members] = useSettingsState('members', makeSettingsMembers);
  const options = members
    .filter((m) => m.status === '已加入' && m.role !== '所有者')
    .map((m) => m.name);
  return (
    <>
      <p>转让后你将变为管理员，新所有者拥有全部权限。此操作仅为演示。</p>
      <Form.Item
        field="owner"
        label="新所有者"
        rules={[{ required: true, message: '请选择新所有者' }]}
      >
        <Select showSearch placeholder="请选择成员" options={options} />
      </Form.Item>
    </>
  );
}
function PhoneFields() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!seconds) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);
  return (
    <>
      <p>仅使用虚构号码。验证码固定为 123456，不发送短信。</p>
      <Form.Item
        field="phone"
        label="新手机号"
        rules={[
          { required: true, message: '请输入新手机号' },
          { match: /^1\d{10}$/, message: '请输入 11 位手机号' },
        ]}
      >
        <Input placeholder="请输入演示手机号" maxLength={11} />
      </Form.Item>
      <Form.Item
        field="code"
        label="验证码"
        rules={[
          { required: true, message: '请输入验证码' },
          {
            validator: (v, cb) =>
              cb(v === '123456' ? undefined : '演示验证码为 123456'),
          },
        ]}
      >
        <Input
          placeholder="请输入 123456"
          suffix={
            <Button
              size="small"
              type="text"
              disabled={seconds > 0}
              onClick={() => {
                setSeconds(60);
                Message.info('演示：验证码为 123456');
              }}
            >
              {seconds ? `${seconds} 秒后重发` : '获取验证码'}
            </Button>
          }
        />
      </Form.Item>
    </>
  );
}
export function SettingsModalFields({
  kind,
  form,
  roles,
}: {
  kind: SettingsModalKind;
  roles?: string[];
  form: ReturnType<typeof Form.useForm>[0];
}) {
  if (kind === 'phone') return <PhoneFields />;
  if (kind === 'password')
    return (
      <>
        <p>
          仅输入虚构示例密码，不发送、不保存。新密码至少 8 位，包含字母与数字。
        </p>
        <Form.Item
          field="currentPassword"
          label="当前密码"
          rules={[{ required: true, message: '请输入当前示例密码' }]}
        >
          <Input.Password autoComplete="off" />
        </Form.Item>
        <Form.Item
          field="newPassword"
          label="新密码"
          extra="强度要求：至少 8 位，包含字母与数字。"
          rules={[
            { required: true, message: '请输入新示例密码' },
            {
              match: /^(?=.*[A-Za-z])(?=.*\d).{8,}$/,
              message: '至少 8 位，包含字母与数字',
            },
          ]}
        >
          <Input.Password autoComplete="new-password" />
        </Form.Item>
        <Form.Item
          field="confirmPassword"
          label="确认新密码"
          rules={[
            { required: true, message: '请再次输入新示例密码' },
            {
              validator: (v, cb) =>
                cb(
                  v === form.getFieldValue('newPassword')
                    ? undefined
                    : '两次密码不一致',
                ),
            },
          ]}
        >
          <Input.Password autoComplete="new-password" />
        </Form.Item>
      </>
    );
  if (kind === 'role')
    return (
      <Form.Item
        field="name"
        label="角色名称"
        rules={[
          { required: true, message: '请输入角色名称' },
          {
            validator: (value, cb) => {
              const name = String(value ?? '').trim();
              cb(
                !name
                  ? '请输入角色名称'
                  : roles?.includes(name)
                    ? '角色名称已存在'
                    : undefined,
              );
            },
          },
        ]}
      >
        <Input maxLength={30} />
      </Form.Item>
    );
  if (kind === 'transfer') return <TransferFields />;
  return (
    <>
      {kind === 'invite' && (
        <>
          <p>仅填写虚构手机号或邮箱，支持逗号分隔多个，不实际发送邀请。</p>
          <Form.Item
            field="accounts"
            label="手机号或邮箱"
            rules={[
              { required: true, message: '请输入手机号或邮箱' },
              {
                validator: (v: string[] | undefined, cb) =>
                  cb(
                    v?.every(
                      (a) =>
                        /^1\d{10}$/.test(a) ||
                        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a),
                    )
                      ? undefined
                      : '请输入有效的手机号或邮箱',
                  ),
              },
            ]}
          >
            <Select
              mode="multiple"
              allowCreate
              tokenSeparators={[',', ';', ' ']}
              placeholder="输入后按 Enter 添加"
              options={[]}
            />
          </Form.Item>
        </>
      )}
      <Form.Item
        field="role"
        label="角色"
        rules={[{ required: true, message: '请选择角色' }]}
      >
        <Select options={roles ?? ['管理员', '成员', '访客']} />
      </Form.Item>
      <Form.Item
        field="department"
        label="部门"
        rules={[{ required: true, message: '请选择部门' }]}
      >
        <Select options={settingsDepartments} />
      </Form.Item>
    </>
  );
}
```
