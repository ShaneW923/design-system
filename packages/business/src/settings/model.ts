import type { CSSProperties } from 'react';
import type { ShellThemePreference } from '../shell/blocks/UserMenu';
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
export const permissionColumns = ['查看', '新建', '编辑', '删除', '管理'];
export const permissionModules = [
  '工作台',
  '项目',
  '任务',
  '审批',
  '知识',
  '数据分析',
  '系统设置',
];
export const permissionRows = permissionModules.flatMap((module, i) => [
  { id: `${i}-a`, module, name: `${module}内容` },
  { id: `${i}-b`, module, name: `${module}记录` },
]);
export type PermissionValue = Record<string, boolean[]>;
export const initialPermissions = (full = false): PermissionValue =>
  Object.fromEntries(
    permissionRows.map((r) => [
      r.id,
      full
        ? [true, true, true, true, true]
        : [true, false, false, false, false],
    ]),
  );
export function changePermission(
  value: PermissionValue,
  ids: string[],
  column: number | 'all',
  checked: boolean,
) {
  const next = { ...value };
  for (const id of ids) {
    const row = [...(value[id] ?? [false, false, false, false, false])];
    if (column === 'all') next[id] = row.map(() => checked);
    else {
      row[column] = checked;
      if (column === 0 && !checked) row.fill(false);
      if (column > 0 && checked) row[0] = true;
      next[id] = row;
    }
  }
  return next;
}

export function maskMemberSearch(value: string) {
  return value
    .replace(
      /1\d{10}/g,
      (phone) => phone.slice(0, 3) + '****' + phone.slice(-4),
    )
    .slice(0, 80);
}
