import { discardSettings } from '../actions';
import type { CSSProperties, ReactNode } from 'react';
import { Select } from '@ds/react-arco';
import { useShellMedia } from '../../shell/blocks/AppShell';
export interface SettingsNavItem {
  key: string;
  label: string;
  group?: string;
  icon?: ReactNode;
}
export function SettingsLayout({
  items,
  activeKey,
  dirty = false,
  onChange,
  children,
  className,
  style,
}: {
  items: SettingsNavItem[];
  activeKey: string;
  dirty?: boolean;
  onChange: (key: string) => void;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const change = async (key: string) => {
    if (key !== activeKey && (await discardSettings(dirty))) onChange(key);
  };
  const mobile = useShellMedia('(max-width: 767px)');
  return (
    <div className={`ds-settings-layout ${className ?? ''}`} style={style}>
      {mobile ? (
        <Select
          aria-label="设置分类"
          value={activeKey}
          options={items.map((i) => ({ value: i.key, label: i.label }))}
          onChange={change}
        />
      ) : (
        <nav className="ds-settings-nav" aria-label="设置分类">
          {[...new Set(items.map((i) => i.group ?? '设置'))].map((group) => (
            <div key={group}>
              <p className="ds-text-body-small">{group}</p>
              {items
                .filter((i) => (i.group ?? '设置') === group)
                .map((i) => (
                  <button
                    key={i.key}
                    type="button"
                    aria-current={i.key === activeKey ? 'page' : undefined}
                    className={i.key === activeKey ? 'is-active' : ''}
                    onClick={() => void change(i.key)}
                  >
                    {i.icon}
                    {i.label}
                  </button>
                ))}
            </div>
          ))}
        </nav>
      )}
      <div className="ds-settings-content">{children}</div>
    </div>
  );
}
