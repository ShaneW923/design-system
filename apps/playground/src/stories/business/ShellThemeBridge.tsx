import { useEffect, type ReactNode } from 'react';
import type { ShellThemePreference } from '@ds/business';
export function ShellThemeBridge({
  globals,
  update,
  children,
}: {
  globals: Record<string, unknown>;
  update: (values: Record<string, unknown>) => void;
  children: (
    preference: ShellThemePreference,
    change: (mode: ShellThemePreference) => void,
  ) => ReactNode;
}) {
  const preference = (globals.shellThemePreference ??
    globals.theme ??
    'light') as ShellThemePreference;
  const change = (mode: ShellThemePreference) =>
    update({
      shellThemePreference: mode,
      theme:
        mode === 'system'
          ? matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light'
          : mode,
    });
  useEffect(() => {
    if (preference !== 'system') {
      if (preference !== globals.theme)
        update({ shellThemePreference: globals.theme });
      return;
    }
    const media = matchMedia('(prefers-color-scheme: dark)');
    const changed = () => update({ theme: media.matches ? 'dark' : 'light' });
    changed();
    media.addEventListener('change', changed);
    return () => media.removeEventListener('change', changed);
  }, [preference, globals.theme]);
  return <>{children(preference, change)}</>;
}
