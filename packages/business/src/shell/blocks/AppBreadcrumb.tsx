import type { CSSProperties } from 'react';
import { Breadcrumb } from '@ds/react-arco';
import { navPath, type NavItem } from '../nav';
export function AppBreadcrumb({
  items,
  activeKey,
  onNavigate,
  className,
  style,
}: {
  items: NavItem[];
  activeKey: string;
  onNavigate: (key: string) => void;
  className?: string;
  style?: CSSProperties;
}) {
  const path = navPath(items, activeKey);
  if (path.length < 2) return null;
  return (
    <Breadcrumb
      className={`ds-shell-breadcrumb ${className ?? ''}`}
      style={style}
    >
      {path.map((item, index) => (
        <Breadcrumb.Item key={item.key}>
          {index === path.length - 1 ? (
            <span aria-current="page">{item.label}</span>
          ) : (
            <button
              type="button"
              className="ds-shell-link"
              onClick={() => onNavigate(item.children?.[0]?.key ?? item.key)}
            >
              {item.label}
            </button>
          )}
        </Breadcrumb.Item>
      ))}
    </Breadcrumb>
  );
}
