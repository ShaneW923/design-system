import { SettingsSession } from './SettingsSession';
import { PageContainer } from '../blocks/PageContainer';
import { ResultPage } from '../shell/blocks/ResultPage';
import { SettingsLayout } from './blocks/SettingsLayout';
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
