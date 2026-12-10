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
import { TableCard } from '../table/TableCard';
import { TableToolbar } from '../blocks/TableToolbar';
import { QuickViews } from '../blocks/QuickViews';
import { QuickFilterBar } from '../blocks/QuickFilterBar';
import { Person } from '../blocks/cells/Person';
import { StatusDot } from '../blocks/cells/StatusDot';
import { DetailDrawer } from '../detail/DetailDrawer';
import { ModalForm } from '../form/ModalForm';
import { confirmSettings } from './actions';
import {
  settingsDepartments,
  makeSettingsMembers,
  maskMemberSearch,
  type SettingsMember,
  type SettingsPermissions,
} from './model';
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
      await confirmSettings(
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
        <Spin delay={300} loading={state === 'loading'}>
          <div className="ds-settings-table-scroll">
            <Table<SettingsMember>
              rowKey="id"
              density="compact"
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
      <ModalForm
        visible={Boolean(modal)}
        settings={modal}
        settingsRoles={roleOptions}
        settingsInitial={modalInitial.current}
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
