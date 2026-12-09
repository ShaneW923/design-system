import type { CSSProperties, ReactNode } from 'react';
import {
  IconApps,
  IconMenu,
  IconQuestionCircle,
  IconSettings,
} from '@ds/react-arco/icon';
import { ShellIconButton } from './ShellIconButton';
import { GlobalSearch } from './GlobalSearch';
import { TopNav } from './TopNav';
import type { NavItem } from '../nav';
export interface TopBarProps {
  productName?: string;
  logo?: ReactNode;
  onHome?: () => void;
  items?: NavItem[];
  searchItems?: NavItem[];
  activeKey?: string;
  onNavigate?: (key: string) => void;
  groupsNavigate?: boolean;
  onMenu?: () => void;
  notifications?: ReactNode;
  user?: ReactNode;
  onHelp?: () => void;
  onSettings?: () => void;
  className?: string;
  style?: CSSProperties;
}
export function TopBar({
  productName = '协作平台',
  logo,
  onHome,
  items = [],
  searchItems = items,
  activeKey = '',
  onNavigate = () => {},
  groupsNavigate,
  onMenu,
  notifications,
  user,
  onHelp,
  onSettings,
  className,
  style,
}: TopBarProps) {
  return (
    <header className={`ds-shell-topbar ${className ?? ''}`} style={style}>
      {onMenu && (
        <ShellIconButton
          className="ds-shell-mobile-menu"
          label="打开导航菜单"
          icon={<IconMenu />}
          onClick={onMenu}
        />
      )}
      <button
        type="button"
        className="ds-shell-brand"
        onClick={onHome}
        aria-label={`${productName}首页`}
      >
        <span className="ds-shell-brand-icon" aria-hidden="true">
          {logo ?? <IconApps />}
        </span>
        <span className="ds-text-title-xsmall ds-shell-product-name">
          {productName}
        </span>
      </button>
      {items.length ? (
        <TopNav
          items={items}
          activeKey={activeKey}
          onNavigate={onNavigate}
          groupsNavigate={groupsNavigate}
        />
      ) : (
        <div className="ds-shell-top-spacer" />
      )}
      <div className="ds-shell-top-tools">
        <GlobalSearch items={searchItems} onNavigate={onNavigate} />
        <div className="ds-shell-top-icons">
          {notifications}
          {onHelp && (
            <ShellIconButton
              label="帮助"
              icon={<IconQuestionCircle />}
              onClick={onHelp}
            />
          )}
          {onSettings && (
            <ShellIconButton
              label="设置"
              icon={<IconSettings />}
              onClick={onSettings}
            />
          )}
        </div>
        {user && <div className="ds-shell-top-user">{user}</div>}
      </div>
    </header>
  );
}
