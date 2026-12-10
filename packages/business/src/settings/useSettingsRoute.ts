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
