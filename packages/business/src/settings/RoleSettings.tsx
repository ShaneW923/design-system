import { useSettingsState } from './SettingsSession';
import { useEffect, useState } from 'react';
import { Button, Form, Message, Tooltip } from '@ds/react-arco';
import { ModalForm } from '../form/ModalForm';
import { useFormActions } from '../form/useFormActions';
import { StickyFooter } from '../form/blocks/StickyFooter';
import { SettingSection } from './blocks/SettingSection';
import { PermissionMatrix } from './blocks/PermissionMatrix';
import { confirmSettings, discardSettings } from './actions';
import {
  initialPermissions,
  makeSettingsMembers,
  type PermissionValue,
} from './model';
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
  const actions = useFormActions(
    { matrix: saved[role] },
    () => {
      setDraft(saved[role]);
      actions.form.setFieldValue('matrix', saved[role]);
      actions.markSaved();
    },
    {
      stay: true,
      successMessage: '已保存',
      save: async (values) => {
        await new Promise((r) => setTimeout(r, 300));
        setSaved((s) => ({ ...s, [role]: values.matrix as PermissionValue }));
      },
    },
  );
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
    if (next !== role && (await discardSettings(actions.dirty))) {
      onDirtyChange(false);
      setRole(next);
    }
  };
  return (
    <div className="ds-settings-roles">
      <aside aria-label="角色列表">
        <Button onClick={() => setCreating(true)}>新建角色</Button>
        {roles.map((r) => (
          <button
            className={role === r ? 'is-active' : ''}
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
                      await confirmSettings(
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
      <ModalForm
        visible={creating}
        settings="role"
        settingsRoles={roles}
        onClose={() => setCreating(false)}
        onSaved={async (values) => {
          const name = String(values?.name ?? '').trim();
          if (!name || roles.includes(name)) {
            Message.error('角色名称已存在');
            return;
          }
          if (!(await discardSettings(actions.dirty))) return;
          setSaved((s) => ({ ...s, [name]: initialPermissions() }));
          setRoles((rs) => [...rs, name]);
          setRole(name);
        }}
      />
    </div>
  );
}
