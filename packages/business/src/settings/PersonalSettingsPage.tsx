import { SettingsSession } from './SettingsSession';
import { useState } from 'react';
import { Message } from '@ds/react-arco';
import { PageContainer } from '../blocks/PageContainer';
import { ResultPage } from '../shell/blocks/ResultPage';
import { SettingsLayout } from './blocks/SettingsLayout';
import { useSettingsRoute } from './useSettingsRoute';
import { personalItems, type PersonalSettingsProps } from './model';
import { ProfileSettings } from './ProfileSettings';
import { SecuritySettings } from './SecuritySettings';
import { NotificationSettings } from './NotificationSettings';
import { PreferenceSettings } from './PreferenceSettings';
import type { ShellThemePreference } from '../shell/blocks/UserMenu';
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
