# 系统设置案例代码

完整代码共 12 个文件，入口是 `settings/SystemSettingsPage.tsx`。用法、交互和边界数据见[系统设置](../usage/pattern/system-settings.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { SystemSettingsPage } from './examples/settings/SystemSettingsPage';
```

## settings/SystemSettingsPage.tsx

```tsx
import { SettingsSession } from './SettingsSession';
import { PageContainer, ResultPage, SettingsLayout } from '@ds/business';
import { useSettingsRoute } from './useSettingsRoute';
import {
  adminPermissions,
  systemItems,
  type SettingsPageProps,
  type SettingsPermissions,
} from './model';
import { TeamSettings } from './TeamSettings';
import { MemberSettings, type MemberLoadState } from './MemberSettings';
import { RoleSettings } from './RoleSettings';
import { LogSettings } from './LogSettings';
import './settings.css';
export interface SystemSettingsProps extends SettingsPageProps {
  permissions?: SettingsPermissions;
  failFirstSave?: boolean;
  memberState?: MemberLoadState;
}
function SystemSettingsPageContent(props: SystemSettingsProps) {
  const route = useSettingsRoute('system', props),
    permissions = props.permissions ?? adminPermissions;
  const allowed = systemItems.filter(
    (i) =>
      (i.key !== 'roles' || permissions.viewRoles) &&
      (i.key !== 'logs' || permissions.viewLogs),
  );
  const selected = systemItems.find((i) => i.key === route.key);
  const forbidden = selected && !allowed.includes(selected);
  return (
    <SettingsLayout
      items={allowed}
      activeKey={route.key}
      onChange={route.navigate}
      className={props.className}
      style={props.style}
    >
      {forbidden ? (
        <ResultPage status="403" onHome={() => route.navigate('team')} />
      ) : selected ? (
        <PageContainer title={selected.label} className="ds-settings-page">
          <div key={route.key}>
            {route.key === 'team' && (
              <TeamSettings
                editable={permissions.manageTeam}
                onDirtyChange={route.dirty}
                failFirstSave={props.failFirstSave}
              />
            )}
            {route.key === 'members' && (
              <MemberSettings
                permissions={permissions}
                initialState={props.memberState}
                syncUrl={props.syncHash !== false}
              />
            )}
            {route.key === 'roles' && (
              <RoleSettings onDirtyChange={route.dirty} />
            )}
            {route.key === 'logs' && <LogSettings />}
          </div>
        </PageContainer>
      ) : (
        <ResultPage status="404" onHome={() => route.navigate('team')} />
      )}
    </SettingsLayout>
  );
}

export function SystemSettingsPage(props: SystemSettingsProps) {
  return (
    <SettingsSession>
      <SystemSettingsPageContent {...props} />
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

## settings/TeamSettings.tsx

```tsx
import { useSettingsState } from './SettingsSession';
import { useEffect, useRef, useState } from 'react';
import { Button, Empty, Form, Input, Message, Select } from '@ds/react-arco';
import {
  askConfirm,
  DangerZone,
  FormSection,
  SettingItem,
  SettingSection,
  SettingsImageUpload,
  useFormActions,
} from '@ds/business';
import { SettingsModalForm } from './SettingsModalForm';
import { makeSettingsMembers } from './model';
export function TeamSettings({
  editable,
  onDirtyChange,
  failFirstSave,
}: {
  editable: boolean;
  onDirtyChange: (dirty: boolean) => void;
  failFirstSave?: boolean;
}) {
  const [team, setTeam] = useSettingsState<Record<string, unknown>>('team', {
    name: '协作团队',
    industry: '企业服务',
    size: '21～50 人',
    contact: '林一',
    bio: '让团队协作更清晰。',
  });
  const [, setMembers] = useSettingsState('members', makeSettingsMembers);
  const [transfer, setTransfer] = useState(false),
    [deleted, setDeleted] = useState(false);
  const failed = useRef(false);
  const actions = useFormActions({
    initial: team,
    onBack: () => {
      actions.form.setFieldsValue(team);
      actions.markSaved();
      onDirtyChange(false);
    },
    stay: true,
    failureMessage: '保存失败，请重试',
    save: async (values) => {
      await new Promise((r) => setTimeout(r, 450));
      if (failFirstSave && !failed.current) {
        failed.current = true;
        throw new Error('demo save failure');
      }
      setTeam(values);
    },
  });
  useEffect(() => {
    actions.form.setFieldsValue(team);
  }, [team]);
  useEffect(() => {
    onDirtyChange(actions.dirty);
  }, [actions.dirty]);
  if (deleted)
    return (
      <SettingSection title="团队已删除（演示）">
        <Empty description="当前为本地演示，未删除真实团队。" />
        <Button onClick={() => setDeleted(false)}>恢复演示团队</Button>
      </SettingSection>
    );
  if (!editable)
    return (
      <SettingSection title="团队资料" description="仅管理员可修改团队信息。">
        <SettingItem name="团队名称">{String(team.name)}</SettingItem>
        <SettingItem name="所属行业">{String(team.industry)}</SettingItem>
        <SettingItem name="团队规模">{String(team.size)}</SettingItem>
        <SettingItem name="联系人">{String(team.contact)}</SettingItem>
        <SettingItem name="简介">{String(team.bio)}</SettingItem>
      </SettingSection>
    );
  return (
    <>
      <Form
        form={actions.form}
        layout="vertical"
        onValuesChange={actions.changed}
      >
        <FormSection title="团队资料" columns={2}>
          <Form.Item field="logo" label="团队标识">
            <SettingsImageUpload logo hint="JPG / PNG，不超过 2MB，仅本地预览" />
          </Form.Item>
          <Form.Item
            field="name"
            label="团队名称"
            rules={[
              { required: true, message: '请输入团队名称' },
              {
                validator: (value, cb) =>
                  cb(String(value ?? '').trim() ? undefined : '请输入团队名称'),
              },
              {
                validateTrigger: 'onBlur',
                validator: async (value, cb) => {
                  await new Promise((r) => setTimeout(r, 300));
                  cb(
                    ['示例团队', '研发团队'].includes(value) &&
                      value !== team.name
                      ? '团队名称已存在'
                      : undefined,
                  );
                },
              },
            ]}
          >
            <Input maxLength={50} />
          </Form.Item>
          <Form.Item field="industry" label="所属行业">
            <Select options={['企业服务', '信息技术', '其他']} />
          </Form.Item>
          <Form.Item field="size" label="团队规模">
            <Select options={['1～20 人', '21～50 人', '51～200 人']} />
          </Form.Item>
          <Form.Item field="contact" label="联系人">
            <Select options={['林一', '周宁', '陈禾', '许川']} />
          </Form.Item>
          <Form.Item field="bio" label="简介">
            <Input.TextArea maxLength={200} showWordLimit />
          </Form.Item>
          {/* 只有一个分组：保存放卡片底部，不用吸底栏 */}
          <div className="ds-settings-actions is-end" style={{ gridColumn: '1 / -1' }}>
            <Button onClick={actions.cancel}>取消</Button>
            <Button
              type="primary"
              disabled={!actions.dirty}
              loading={actions.saving}
              onClick={actions.submit}
            >
              保存
            </Button>
          </div>
        </FormSection>
      </Form>
      <DangerZone
        teamName={String(team.name)}
        onDelete={() => {
          onDirtyChange(false);
          setDeleted(true);
        }}
        onTransfer={() => setTransfer(true)}
      />
      <SettingsModalForm
        kind={transfer ? 'transfer' : undefined}
        onClose={() => setTransfer(false)}
        onSaved={async (values) => {
          if (
            await askConfirm(
              '确认转让团队？',
              `将团队转让给${values?.owner}后，该成员拥有全部权限。`,
              '转让团队',
            )
          ) {
            // 转让改的是成员角色：原所有者变管理员，新所有者获得全部权限。
            setMembers((list) =>
              list.map((m) =>
                m.name === values?.owner
                  ? { ...m, role: '所有者' }
                  : m.role === '所有者'
                    ? { ...m, role: '管理员' }
                    : m,
              ),
            );
            Message.success(`演示：团队已转让给${values?.owner}`);
          }
        }}
      />
    </>
  );
}
```

## settings/MemberSettings.tsx

```tsx
import { IconDown } from '@ds/react-arco/icon';
import { useSettingsState } from './SettingsSession';
import { useEffect, useRef, useState } from 'react';
import {
  Button,
  Dropdown,
  Empty,
  Input,
  Menu,
  Message,
  Select,
  Spin,
  Table,
  Tag,
  Tooltip,
} from '@ds/react-arco';
import {
  askConfirm,
  DetailDrawer,
  Person,
  QuickFilterBar,
  QuickViews,
  StatusDot,
  TableCard,
  TableToolbar,
} from '@ds/business';
import { SettingsModalForm } from './SettingsModalForm';
import {
  settingsDepartments,
  makeSettingsMembers,
  maskMemberSearch,
  type SettingsMember,
  type SettingsPermissions,
} from './model';
import './settings.css';
export type MemberLoadState = 'ready' | 'loading' | 'empty' | 'error';
export function MemberSettings({
  permissions,
  initialState = 'ready',
  syncUrl = true,
}: {
  permissions: SettingsPermissions;
  initialState?: MemberLoadState;
  syncUrl?: boolean;
}) {
  const [roles] = useSettingsState('roles', [
    '所有者',
    '管理员',
    '成员',
    '访客',
  ]);
  const roleOptions = roles.filter((r) => r !== '所有者');
  const read = () => new URLSearchParams(location.hash.split('?')[1] ?? '');
  const initial = syncUrl ? read() : new URLSearchParams();
  const [rows, setRows] = useSettingsState<SettingsMember[]>('members', () =>
    initialState === 'empty' ? [] : makeSettingsMembers(),
  );
  const [scope, setScope] = useState(initial.get('members_scope') ?? '全部');
  const [keyword, setKeyword] = useState(
    maskMemberSearch(initial.get('members_search') ?? ''),
  );
  const [department, setDepartment] = useState(
    initial.get('members_department') ?? '',
  );
  const [page, setPage] = useState(
    Math.max(1, Number(initial.get('members_page')) || 1),
  );
  const [selected, setSelected] = useState<string[]>([]),
    [state, setState] = useState(initialState);
  const [opened, setOpened] = useState<SettingsMember>();
  const [modal, setModal] = useState<'invite' | 'member'>(),
    [editing, setEditing] = useState<SettingsMember>();
  const modalInitial = useRef<Record<string, unknown>>();
  useEffect(() => {
    if (state !== 'loading') return;
    const timer = setTimeout(() => setState('ready'), 650);
    return () => clearTimeout(timer);
  }, [state]);
  useEffect(() => {
    if (!syncUrl) return;
    const params = read();
    for (const [key, value] of Object.entries({
      scope,
      search: keyword,
      department,
      page: String(page),
    })) {
      if (value) params.set('members_' + key, value);
      else params.delete('members_' + key);
    }
    history.replaceState(
      history.state,
      '',
      '#' + location.hash.slice(1).split('?')[0] + '?' + params,
    );
  }, [scope, keyword, department, page, syncUrl]);
  const changeFilter = (fn: () => void) => {
    fn();
    setPage(1);
    setSelected([]);
  };
  const filtered = rows.filter(
    (r) =>
      (scope === '全部' || r.status === scope) &&
      (!department || r.department === department) &&
      (!keyword ||
        r.name.includes(keyword) ||
        (permissions.viewPhone && r.phone.includes(keyword))),
  );
  const patch = (ids: string[], values: Partial<SettingsMember>) =>
    setRows((all) =>
      all.map((row) => (ids.includes(row.id) ? { ...row, ...values } : row)),
    );
  const dangerous = async (ids: string[], remove: boolean) => {
    if (!permissions.manageMembers) return;
    const action = remove ? '移出团队' : '停用成员';
    if (
      await askConfirm(
        `${action}？`,
        remove
          ? '移出后该成员无法访问团队数据，其负责的任务保留。'
          : '停用后该成员无法登录团队，其负责的任务保留。',
        action,
        true,
      )
    ) {
      if (remove) setRows((all) => all.filter((r) => !ids.includes(r.id)));
      else patch(ids, { status: '已停用' });
      setSelected([]);
      setPage(1);
      Message.success(`已${remove ? '移出' : '停用'}成员`);
    }
  };
  const invite = (
    <Tooltip content={!permissions.invite ? '仅管理员可邀请成员' : '邀请成员'}>
      <span>
        <Button
          type="primary"
          disabled={!permissions.invite}
          onClick={() => {
            modalInitial.current = { department: '设计', role: '成员' };
            setModal('invite');
          }}
        >
          邀请成员
        </Button>
      </span>
    </Tooltip>
  );
  const empty =
    keyword || department || scope !== '全部' ? (
      <>
        <p>当前筛选条件下暂无数据</p>
        <Button
          onClick={() =>
            changeFilter(() => {
              setKeyword('');
              setDepartment('');
              setScope('全部');
            })
          }
        >
          清空筛选
        </Button>
      </>
    ) : (
      <>
        <Empty description="暂无成员" />
        {invite}
      </>
    );
  return (
    <TableCard className="ds-settings-members">
      <QuickViews
        value={scope}
        onChange={(v) => changeFilter(() => setScope(v))}
        maxVisible={4}
        items={['全部', '已加入', '待加入', '已停用'].map((key) => ({
          key,
          label: `${key} ${rows.filter((r) => key === '全部' || r.status === key).length}`,
        }))}
      />
      <TableToolbar
        className="ds-settings-member-toolbar"
        selectedCount={selected.length}
        onClearSelection={() => setSelected([])}
        left={
          <div className="ds-settings-actions">
            <Input
              aria-label="搜索成员"
              placeholder={
                permissions.viewPhone ? '搜索姓名或手机号' : '搜索姓名'
              }
              allowClear
              value={keyword}
              onChange={(v) =>
                changeFilter(() => setKeyword(maskMemberSearch(v)))
              }
              style={{ width: 220, maxWidth: '100%' }}
            />
            <Select
              aria-label="部门筛选"
              placeholder="全部部门"
              allowClear
              value={department || undefined}
              options={settingsDepartments}
              onChange={(v) => changeFilter(() => setDepartment(v ?? ''))}
              style={{ width: 140 }}
            />
          </div>
        }
        actions={invite}
        batchActions={
          <div className="ds-settings-actions">
            <Select
              className="ds-settings-batch-select"
              aria-label="批量修改部门"
              placeholder="修改部门"
              options={settingsDepartments}
              value={undefined}
              onChange={(v) => {
                patch(selected, { department: v });
                setSelected([]);
                Message.success('已修改部门');
              }}
            />
            <Select
              className="ds-settings-batch-select"
              aria-label="批量修改角色"
              placeholder="修改角色"
              options={roleOptions}
              value={undefined}
              onChange={(v) => {
                patch(selected, { role: v });
                setSelected([]);
                Message.success('已修改角色');
              }}
            />
            <Button onClick={() => dangerous(selected, false)}>停用</Button>
            <Button status="danger" onClick={() => dangerous(selected, true)}>
              移出
            </Button>
          </div>
        }
      />
      {state === 'error' ? (
        <div role="alert" className="ds-settings-state">
          <p>加载失败，请稍后重试</p>
          <Button onClick={() => setState('loading')}>重试</Button>
        </div>
      ) : (
        <Spin delay={300} loading={state === 'loading'} style={{ display: 'block' }}>
          <div className="ds-settings-table-scroll">
            <Table<SettingsMember>
              rowKey="id"
              density="compact"
              className="ds-part-table-contained"
              data={filtered}
              scroll={{ x: 840 }}
              noDataElement={empty}
              pagination={{
                current: Math.min(
                  page,
                  Math.max(1, Math.ceil(filtered.length / 10)),
                ),
                pageSize: 10,
                total: filtered.length,
                onChange: setPage,
              }}
              rowSelection={
                permissions.manageMembers
                  ? {
                      selectedRowKeys: selected,
                      checkCrossPage: true,
                      preserveSelectedRowKeys: true,
                      onChange: (keys) => setSelected(keys.map(String)),
                      checkboxProps: (row) => ({
                        disabled: row.role === '所有者',
                      }),
                    }
                  : undefined
              }
              columns={[
                {
                  title: '成员',
                  dataIndex: 'name',
                  width: 200,
                  render: (_: string, r) => (
                    <button
                      type="button"
                      className="ds-wb-link"
                      onClick={() => setOpened(r)}
                    >
                      <Person name={r.name} />
                      <span className="ds-settings-phone">
                        {permissions.viewPhone ? r.phone : '***'}
                      </span>
                    </button>
                  ),
                },
                { title: '部门', dataIndex: 'department', width: 90 },
                {
                  title: '角色',
                  dataIndex: 'role',
                  width: 100,
                  render: (v: string) => <Tag size="small">{v}</Tag>,
                },
                {
                  title: '状态',
                  dataIndex: 'status',
                  width: 110,
                  render: (v: string) => (
                    <StatusDot
                      text={v}
                      status={
                        v === '已加入'
                          ? 'success'
                          : v === '待加入'
                            ? 'processing'
                            : 'default'
                      }
                    />
                  ),
                },
                { title: '加入时间', dataIndex: 'joined', width: 120 },
                {
                  title: '操作',
                  width: 180,
                  render: (_: unknown, row) =>
                    permissions.manageMembers && row.role !== '所有者' ? (
                      <div className="ds-settings-actions">
                        <Button
                          type="text"
                          size="small"
                          onClick={() => {
                            setEditing(row);
                            modalInitial.current = {
                              role: row.role,
                              department: row.department,
                            };
                            setModal('member');
                          }}
                        >
                          编辑
                        </Button>
                        <Dropdown
                          trigger="click"
                          droplist={
                            <Menu
                              onClickMenuItem={(key) => {
                                if (key === 'resend')
                                  Message.success('演示：已重发邀请');
                                if (key === 'disable')
                                  void dangerous([row.id], false);
                                if (key === 'enable') {
                                  patch([row.id], { status: '已加入' });
                                  Message.success('已启用成员');
                                }
                                if (key === 'remove')
                                  void dangerous([row.id], true);
                              }}
                            >
                              {row.status === '待加入' && (
                                <Menu.Item key="resend">重发邀请</Menu.Item>
                              )}
                              <Menu.Item
                                key={
                                  row.status === '已停用' ? 'enable' : 'disable'
                                }
                              >
                                {row.status === '已停用' ? '启用' : '停用'}
                              </Menu.Item>
                              <Menu.Item key="remove">移出团队</Menu.Item>
                            </Menu>
                          }
                        >
                          <Button
                            type="text"
                            size="small"
                            aria-label={`${row.name}的更多操作`}
                          >
                            更多 <IconDown />
                          </Button>
                        </Dropdown>
                      </div>
                    ) : (
                      '—'
                    ),
                },
              ]}
            />
          </div>
        </Spin>
      )}
      <DetailDrawer
        currentUser="林一"
        visible={Boolean(opened)}
        onClose={() => setOpened(undefined)}
        record={
          opened
            ? {
                id: opened.id,
                title: opened.name,
                fields: [
                  {
                    label: '手机号',
                    value: permissions.viewPhone ? opened.phone : '***',
                  },
                  { label: '部门', value: opened.department },
                  { label: '角色', value: opened.role },
                  {
                    label: '所在项目',
                    value:
                      opened.status === '待加入'
                        ? '尚未加入项目'
                        : '协作流程、资料中心',
                  },
                ],
                activities: [
                  {
                    id: 'joined',
                    person: opened.name,
                    time: opened.joined === '—' ? '2026-12-10' : opened.joined,
                    content:
                      opened.status === '待加入'
                        ? '收到团队邀请（演示）'
                        : '加入协作团队',
                    type: 'change',
                  },
                ],
              }
            : undefined
        }
      />
      <SettingsModalForm
        kind={modal}
        roles={roleOptions}
        initial={modalInitial.current}
        onClose={() => {
          setModal(undefined);
          setEditing(undefined);
        }}
        onSaved={(values) => {
          if (modal === 'member' && editing)
            patch([editing.id], values as Partial<SettingsMember>);
          if (modal === 'invite')
            setRows((all) => [
              ...(values?.accounts as string[]).map((account, index) => ({
                id: `INV${Date.now()}-${index}`,
                name: `受邀成员${index + 1}`,
                phone: /^1\d{10}$/.test(account)
                  ? account.slice(0, 3) + '****' + account.slice(-4)
                  : '邮箱邀请（脱敏）',
                role: String(values?.role),
                department: String(values?.department),
                status: '待加入' as const,
                joined: '—',
              })),
              ...all,
            ]);
          setPage(1);
          setScope('全部');
          setKeyword('');
          setDepartment('');
          setSelected([]);
        }}
      />
    </TableCard>
  );
}
```

## settings/RoleSettings.tsx

```tsx
import { useSettingsState } from './SettingsSession';
import { useEffect, useState } from 'react';
import { Button, Form, Message, Tooltip } from '@ds/react-arco';
import { SettingsModalForm } from './SettingsModalForm';
import {
  askConfirm,
  askDiscard,
  PermissionMatrix,
  type PermissionValue,
  SettingSection,
  StickyFooter,
  useFormActions,
} from '@ds/business';
import {
  initialPermissions,
  makeSettingsMembers,
  permissionModules,
} from './model';
import './settings.css';
const builtins = ['所有者', '管理员', '成员', '访客'];
export function RoleSettings({
  onDirtyChange,
}: {
  onDirtyChange: (dirty: boolean) => void;
}) {
  const [roles, setRoles] = useSettingsState('roles', builtins),
    [role, setRole] = useState('所有者');
  const [members] = useSettingsState('members', makeSettingsMembers);
  const [creating, setCreating] = useState(false);
  const [saved, setSaved] = useSettingsState<Record<string, PermissionValue>>(
    'role-permissions',
    () =>
      Object.fromEntries(
        builtins.map((r) => [
          r,
          initialPermissions(r === '所有者' || r === '管理员'),
        ]),
      ),
  );
  const [draft, setDraft] = useState<PermissionValue>(saved[role]);
  const actions = useFormActions({
    initial: { matrix: saved[role] },
    onBack: () => {
      setDraft(saved[role]);
      actions.form.setFieldValue('matrix', saved[role]);
      actions.markSaved();
    },
    stay: true,
    save: async (values) => {
      await new Promise((r) => setTimeout(r, 300));
      setSaved((s) => ({ ...s, [role]: values.matrix as PermissionValue }));
    },
  });
  useEffect(() => {
    setDraft(saved[role]);
    actions.form.setFieldValue('matrix', saved[role]);
    actions.markSaved();
  }, [role]);
  useEffect(() => {
    onDirtyChange(actions.dirty);
  }, [actions.dirty]);
  // 还有成员使用的角色不能删除，避免成员挂在不存在的角色上。
  const inUse = members.filter((m) => m.role === role).length;
  const select = async (next: string) => {
    if (next !== role && (await askDiscard(actions.dirty))) {
      onDirtyChange(false);
      setRole(next);
    }
  };
  return (
    <div className="ds-settings-roles">
      <aside aria-label="角色列表">
        <Button className="ds-settings-role-add" onClick={() => setCreating(true)}>新建角色</Button>
        {roles.map((r) => (
          <button
            className={`ds-settings-role ${role === r ? 'is-active' : ''}`}
            type="button"
            key={r}
            aria-pressed={role === r}
            onClick={() => void select(r)}
          >
            {r}
            <span>{members.filter((m) => m.role === r).length} 人</span>
          </button>
        ))}
      </aside>
      <div className="ds-settings-role-content">
        <SettingSection
          title={`${role}权限`}
          description={
            role === '所有者'
              ? '所有者拥有全部权限，不能编辑。'
              : '勾选需要的权限，保存后生效。'
          }
          extra={
            !builtins.includes(role) && (
              <Tooltip
                disabled={!inUse}
                content={`还有 ${inUse} 位成员使用该角色，调整他们的角色后才能删除`}
              >
                <Button
                  status="danger"
                  disabled={inUse > 0}
                  onClick={async () => {
                    if (
                      await askConfirm(
                        '删除该角色？',
                        '删除后将不能再为成员分配该角色。',
                        '删除角色',
                        true,
                      )
                    ) {
                      setRoles((rs) => rs.filter((r) => r !== role));
                      setSaved(({ [role]: _removed, ...rest }) => rest);
                      setRole('成员');
                      onDirtyChange(false);
                    }
                  }}
                >
                  删除角色
                </Button>
              </Tooltip>
            )
          }
        >
          <Form form={actions.form} initialValues={{ matrix: saved[role] }}>
            <Form.Item field="matrix" noStyle>
              <PermissionMatrix
                modules={permissionModules}
                disabledReason="所有者拥有全部权限"
                value={draft}
                disabled={role === '所有者'}
                onChange={(value) => {
                  setDraft(value);
                  actions.form.setFieldValue('matrix', value);
                  actions.changed();
                }}
              />
            </Form.Item>
          </Form>
        </SettingSection>
        {role !== '所有者' && (
          <StickyFooter className="ds-settings-footer">
            <Button onClick={actions.cancel}>取消</Button>
            <Button
              type="primary"
              disabled={!actions.dirty}
              loading={actions.saving}
              onClick={actions.submit}
            >
              保存
            </Button>
          </StickyFooter>
        )}
      </div>
      <SettingsModalForm
        kind={creating ? 'role' : undefined}
        roles={roles}
        onClose={() => setCreating(false)}
        onSaved={async (values) => {
          const name = String(values?.name ?? '').trim();
          if (!name || roles.includes(name)) {
            Message.error('角色名称已存在');
            return;
          }
          if (!(await askDiscard(actions.dirty))) return;
          setSaved((s) => ({ ...s, [name]: initialPermissions() }));
          setRoles((rs) => [...rs, name]);
          setRole(name);
        }}
      />
    </div>
  );
}
```

## settings/LogSettings.tsx

```tsx
import { useState } from 'react';
import { Button, DatePicker, Select, Table } from '@ds/react-arco';
import {
  DetailDrawer,
  exportCsv,
  Person,
  QuickFilterBar,
  StatusDot,
  TableCard,
} from '@ds/business';
import './settings.css';
export const settingsLogs = Array.from({ length: 22 }, (_, i) => ({
  id: `LOG${i + 1}`,
  time: `2026-12-${String(10 - (i % 8)).padStart(2, '0')} 10:30`,
  person: ['林一', '周宁', '陈禾'][i % 3],
  action: ['修改成员', '修改权限', '更新团队'][i % 3],
  object: ['成员资料', '成员权限', '团队信息'][i % 3],
  ip: '192.168.1.***',
  result: i % 9 ? '成功' : '失败',
  before: (i % 3 === 0
    ? { 部门: '研发', 角色: '成员' }
    : i % 3 === 1
      ? { 模块: '数据分析', 权限: '查看' }
      : { 团队名称: '协作团队', 简介: '团队协作' }) as Record<string, string>,
  after: (i % 3 === 0
    ? { 部门: '设计', 角色: i % 2 ? '成员' : '管理员' }
    : i % 3 === 1
      ? { 模块: '数据分析', 权限: '查看、编辑' }
      : { 团队名称: '协作团队', 简介: '让团队协作更清晰' }) as Record<
    string,
    string
  >,
})).sort((a, b) => b.time.localeCompare(a.time));
export function LogSettings() {
  const [dates, setDates] = useState<string[]>([]),
    [action, setAction] = useState<string>();
  const [person, setPerson] = useState<string>(),
    [page, setPage] = useState(1);
  const [opened, setOpened] = useState<(typeof settingsLogs)[number]>();
  const rows = settingsLogs.filter(
    (r) =>
      (!action || r.action === action) &&
      (!person || r.person === person) &&
      (!dates[0] || r.time.slice(0, 10) >= dates[0]) &&
      (!dates[1] || r.time.slice(0, 10) <= dates[1]),
  );
  const filtersChanged = (action: () => void) => {
    action();
    setPage(1);
  };
  return (
    <TableCard className="ds-settings-logs">
      <QuickFilterBar>
        <DatePicker.RangePicker
          className="ds-settings-log-range"
          aria-label="日志时间范围"
          value={dates}
          onChange={(v) => filtersChanged(() => setDates(v))}
        />
        <Select
          className="ds-settings-log-select"
          aria-label="操作类型"
          placeholder="全部操作"
          allowClear
          value={action}
          options={['修改成员', '修改权限', '更新团队']}
          onChange={(v) => filtersChanged(() => setAction(v))}
        />
        <Select
          className="ds-settings-log-select"
          aria-label="操作人"
          placeholder="全部操作人"
          allowClear
          value={person}
          options={['林一', '周宁', '陈禾']}
          onChange={(v) => filtersChanged(() => setPerson(v))}
        />
        <Button
          onClick={() =>
            exportCsv(
              [
                ['时间', '操作人', '操作类型', '对象', 'IP', '结果'],
                ...rows.map((r) => [
                  r.time,
                  r.person,
                  r.action,
                  r.object,
                  r.ip,
                  r.result,
                ]),
              ],
              'settings-logs',
            )
          }
        >
          导出日志
        </Button>
      </QuickFilterBar>
      <div className="ds-settings-table-scroll">
        <Table
          rowKey="id"
          data={rows}
          density="compact"
          scroll={{ x: 820 }}
          pagination={{
            current: page,
            pageSize: 10,
            total: rows.length,
            onChange: setPage,
          }}
          noDataElement={
            <>
              <p>当前筛选条件下暂无数据</p>
              <Button
                onClick={() => {
                  setDates([]);
                  setAction(undefined);
                  setPerson(undefined);
                  setPage(1);
                }}
              >
                清空筛选
              </Button>
            </>
          }
          onRow={(row) => ({ onClick: () => setOpened(row) })}
          columns={[
            { title: '时间', dataIndex: 'time', width: 170 },
            {
              title: '操作人',
              dataIndex: 'person',
              width: 100,
              render: (v: string) => <Person name={v} />,
            },
            { title: '操作类型', dataIndex: 'action', width: 110 },
            {
              title: '对象',
              dataIndex: 'object',
              width: 110,
              render: (v: string, row) => (
                <button
                  type="button"
                  className="ds-wb-link"
                  onClick={() => setOpened(row)}
                >
                  {v}
                </button>
              ),
            },
            { title: 'IP', dataIndex: 'ip', width: 130 },
            {
              title: '结果',
              dataIndex: 'result',
              width: 90,
              render: (v: string) => (
                <StatusDot
                  text={v}
                  status={v === '成功' ? 'success' : 'error'}
                />
              ),
            },
          ]}
        />
      </div>
      <DetailDrawer
        currentUser="林一"
        visible={Boolean(opened)}
        onClose={() => setOpened(undefined)}
        record={
          opened
            ? {
                id: opened.id,
                title: '操作详情',
                fields: [
                  { label: '操作人', value: opened.person },
                  { label: '时间', value: opened.time },
                  { label: '结果', value: opened.result },
                  {
                    label: '变更对比',
                    value:
                      opened.result === '失败' ? (
                        '操作失败，未产生变更。'
                      ) : (
                        <div className="ds-settings-log-diff">
                          <table>
                            <thead>
                              <tr>
                                <th>字段</th>
                                <th>变更前</th>
                                <th>变更后</th>
                              </tr>
                            </thead>
                            <tbody>
                              {Object.keys(opened.before).map((key) => (
                                <tr
                                  key={key}
                                  className={
                                    opened.before[key] !== opened.after[key]
                                      ? 'is-changed'
                                      : ''
                                  }
                                >
                                  <th>{key}</th>
                                  <td>{opened.before[key]}</td>
                                  <td>{opened.after[key]}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ),
                  },
                ],
              }
            : undefined
        }
      />
    </TableCard>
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
