import { MenuButton } from './MenuButton';
import { useId, useRef, useState, type CSSProperties } from 'react';
import { Button, Menu, Modal, Popover, Tag } from '@ds/react-arco';
import {
  IconDown,
  IconCheck,
  IconExport,
  IconExclamationCircleFill,
} from '@ds/react-arco/icon';
import { PersonAvatar } from '../../blocks/cells/PersonAvatar';
import { menuKeys } from '../nav';
export type ShellThemePreference = 'system' | 'light' | 'dark';
export interface UserMenuProps {
  name: string;
  account?: string;
  department?: string;
  role?: string;
  theme?: ShellThemePreference;
  onThemeChange?: (theme: ShellThemePreference) => void;
  onProfile?: () => void;
  onSettings?: () => void;
  helpHref?: string;
  className?: string;
  style?: CSSProperties;
}
const themeOptions = [
  { key: 'system', label: '跟随系统' },
  { key: 'light', label: '亮色' },
  { key: 'dark', label: '暗色' },
];
export function UserMenu({
  name,
  account,
  department,
  role,
  theme = 'light',
  onThemeChange,
  onProfile,
  onSettings,
  helpHref,
  className,
  style,
}: UserMenuProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState<'language' | 'theme'>();
  const [language, setLanguage] = useState('简体中文');
  const [loggedOut, setLoggedOut] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    setSubmenu(undefined);
    trigger.current?.focus();
  };
  const shown = (next: boolean) => {
    setOpen(next);
    if (next)
      requestAnimationFrame(() =>
        document
          .getElementById(id)
          ?.querySelector<HTMLElement>('button[role="menuitem"]')
          ?.focus(),
      );
    else setSubmenu(undefined);
  };
  const logout = () => {
    setOpen(false);
    Modal.confirm({
      title: '退出登录？',
      content: '退出后可重新登录，已保存的数据不会删除。',
      okText: '退出',
      cancelText: '取消',
      autoFocus: false,
      className: 'ds-shell-confirm',
      style: { maxWidth: 'calc(100vw - 32px)' },
      icon: (
        <IconExclamationCircleFill
          style={{ color: 'var(--ds-color-text-warning)' }}
        />
      ),
      afterOpen: () =>
        document
          .querySelector<HTMLButtonElement>(
            '.ds-shell-confirm .arco-btn-secondary',
          )
          ?.focus(),
      onOk: () => setLoggedOut(true),
      afterClose: () => trigger.current?.focus(),
    });
  };
  const choice = (key: string) => {
    if (key === 'profile') {
      close();
      onProfile?.();
    } else if (key === 'settings') {
      close();
      onSettings?.();
    } else if (key === 'language' || key === 'theme')
      setSubmenu((old) => (old === key ? undefined : key));
    else if (key.startsWith('language:')) {
      setLanguage(key.slice(9));
      setSubmenu(undefined);
    } else if (key.startsWith('theme:')) {
      onThemeChange?.(key.slice(6) as ShellThemePreference);
      setSubmenu(undefined);
    } else if (key === 'logout') logout();
    else if (key === 'login') {
      setLoggedOut(false);
      close();
    }
  };
  const content = (
    <div
      id={id}
      className="ds-shell-user-panel"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          close();
        }
      }}
    >
      <div className="ds-shell-user-heading">
        <PersonAvatar name={name} size={40} />
        <div>
          <strong>{name}</strong>
          <p>{account ?? department}</p>
          {role && <Tag size="small">{role}</Tag>}
        </div>
      </div>
      {loggedOut ? (
        <div className="ds-shell-login-state">
          <p>已退出（演示）</p>
          <Button onClick={() => choice('login')}>重新登录</Button>
        </div>
      ) : (
        <Menu
          className="ds-shell-menu"
          onClickMenuItem={choice}
          selectable={false}
        >
          <Menu.Item
            wrapper={MenuButton}
            key="profile"
            disabled={!onProfile}
            onKeyDown={menuKeys}
          >
            个人中心
          </Menu.Item>
          <Menu.Item
            wrapper={MenuButton}
            key="settings"
            disabled={!onSettings}
            onKeyDown={menuKeys}
          >
            账号设置
          </Menu.Item>
          <Menu.ItemGroup
            key="preferences"
            title={<span className="ds-shell-group-title">偏好设置</span>}
          >
            <Menu.Item
              wrapper={MenuButton}
              key="language"
              aria-expanded={submenu === 'language'}
              onKeyDown={(e) =>
                menuKeys(
                  e,
                  () => setSubmenu('language'),
                  () => setSubmenu(undefined),
                )
              }
            >
              语言 <span className="ds-shell-menu-value">{language}</span>
            </Menu.Item>
            {submenu === 'language' &&
              ['简体中文', 'English'].map((label) => (
                <Menu.Item
                  wrapper={MenuButton}
                  key={`language:${label}`}
                  onKeyDown={menuKeys}
                >
                  {label}
                  {language === label && (
                    <IconCheck
                      className="ds-shell-menu-check"
                      aria-label="当前语言"
                    />
                  )}
                </Menu.Item>
              ))}
            <Menu.Item
              wrapper={MenuButton}
              key="theme"
              aria-expanded={submenu === 'theme'}
              onKeyDown={(e) =>
                menuKeys(
                  e,
                  () => setSubmenu('theme'),
                  () => setSubmenu(undefined),
                )
              }
            >
              主题{' '}
              <span className="ds-shell-menu-value">
                {themeOptions.find((item) => item.key === theme)?.label}
              </span>
            </Menu.Item>
            {submenu === 'theme' &&
              themeOptions.map((item) => (
                <Menu.Item
                  wrapper={MenuButton}
                  key={`theme:${item.key}`}
                  disabled={!onThemeChange}
                  onKeyDown={menuKeys}
                >
                  {item.label}
                  {theme === item.key && (
                    <IconCheck
                      className="ds-shell-menu-check"
                      aria-label="当前主题"
                    />
                  )}
                </Menu.Item>
              ))}
            {helpHref && (
              <Menu.Item
                wrapper="a"
                key="help"
                {...{
                  href: helpHref,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                }}
                onKeyDown={menuKeys}
              >
                帮助中心{' '}
                <IconExport
                  className="ds-shell-menu-check"
                  aria-label="新窗口打开"
                />
              </Menu.Item>
            )}
          </Menu.ItemGroup>
          <Menu.ItemGroup
            key="session"
            title={<span className="ds-shell-group-title">登录状态</span>}
          >
            <Menu.Item wrapper={MenuButton} key="logout" onKeyDown={menuKeys}>
              退出登录
            </Menu.Item>
          </Menu.ItemGroup>
        </Menu>
      )}
    </div>
  );
  return (
    <Popover
      trigger="click"
      position="br"
      popupVisible={open}
      onVisibleChange={shown}
      content={content}
      className="ds-shell-user-popover"
    >
      <button
        ref={trigger}
        type="button"
        className={`ds-shell-user-trigger ${className ?? ''}`}
        style={style}
        aria-label={loggedOut ? '已退出，重新登录' : `${name}的个人菜单`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
      >
        <PersonAvatar name={name} />
        <span className="ds-shell-user-name">
          {loggedOut ? '已退出' : name}
        </span>
        <IconDown aria-hidden="true" />
      </button>
    </Popover>
  );
}
