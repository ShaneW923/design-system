import { useRef, useState } from 'react';
import { Button, Message, Select, Switch, Checkbox } from '@ds/react-arco';
import {
  SettingsLayout,
  SettingSection,
  SettingItem,
  PermissionMatrix,
  DangerZone,
  MemberSettings,
  SystemSettingsPage,
  adminPermissions,
  memberPermissions,
  initialPermissions,
  type SettingsPageProps,
} from '@ds/business';
export function SettingsLayoutExample() {
  const [active, setActive] = useState('profile');
  return (
    <SettingsLayout
      items={[
        { key: 'profile', label: '个人资料', group: '个人' },
        { key: 'notifications', label: '通知', group: '个人' },
      ]}
      activeKey={active}
      onChange={setActive}
    >
      <SettingSection
        title={active === 'profile' ? '个人资料' : '通知'}
        description="导航项与内容标题对应。"
      >
        <SettingItem name="示例内容">按左侧分类切换</SettingItem>
      </SettingSection>
    </SettingsLayout>
  );
}
export function SettingItemsExample() {
  const [enabled, setEnabled] = useState(true),
    [editing, setEditing] = useState(false);
  const [value, setValue] = useState(['站内消息']),
    [draft, setDraft] = useState(value);
  return (
    <>
      <SettingSection title="立即生效" description="开关切换后立即生效。">
        <SettingItem name="任务提醒" description="任务分配给我时提醒。">
          <Switch
            checked={enabled}
            aria-label="任务提醒"
            onChange={(v) => {
              setEnabled(v);
              Message.success(v ? '已开启任务提醒' : '已关闭任务提醒');
            }}
          />
        </SettingItem>
      </SettingSection>
      <SettingSection
        title="区块编辑"
        extra={
          !editing && (
            <Button
              onClick={() => {
                setDraft(value);
                setEditing(true);
              }}
            >
              编辑
            </Button>
          )
        }
      >
        <SettingItem name="接收方式" description="多选框保存后生效。">
          {editing ? (
            <Checkbox.Group
              value={draft}
              options={['站内消息', '邮件', '短信']}
              onChange={(v) => setDraft(v as string[])}
            />
          ) : (
            value.join('、')
          )}
        </SettingItem>
        {editing && (
          <div className="ds-settings-actions">
            <Button onClick={() => setEditing(false)}>取消</Button>
            <Button
              type="primary"
              onClick={() => {
                setValue(draft);
                setEditing(false);
                Message.success('已保存');
              }}
            >
              保存
            </Button>
          </div>
        )}
      </SettingSection>
    </>
  );
}
export function PermissionExample() {
  const [value, setValue] = useState(initialPermissions());
  return <PermissionMatrix value={value} onChange={setValue} />;
}
export function DangerExample() {
  return (
    <DangerZone
      teamName="协作团队"
      onDelete={() => Message.info('演示：不会删除真实团队')}
    />
  );
}
export function MemberExample() {
  return <MemberSettings permissions={adminPermissions} syncUrl={false} />;
}
export function SystemIdentityExample(
  props: SettingsPageProps & { failFirstSave?: boolean },
) {
  const [identity, setIdentity] = useState('管理员'),
    dirty = useRef(false);
  return (
    <>
      <div className="ds-settings-demo-controls">
        <label>
          当前身份{' '}
          <Select
            aria-label="当前身份"
            value={identity}
            options={['管理员', '成员']}
            onChange={(v) => {
              if (dirty.current) {
                Message.warning('请先保存或取消修改，再切换身份');
                return;
              }
              setIdentity(v);
            }}
          />
        </label>
      </div>
      <SystemSettingsPage
        {...props}
        permissions={
          identity === '管理员' ? adminPermissions : memberPermissions
        }
        onDirtyChange={(v) => {
          dirty.current = v;
          props.onDirtyChange?.(v);
        }}
      />
    </>
  );
}
