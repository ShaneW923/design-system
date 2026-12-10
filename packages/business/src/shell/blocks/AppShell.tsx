import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { Drawer, Tooltip } from '@ds/react-arco';
import { IconMenuFold, IconMenuUnfold } from '@ds/react-arco/icon';
import { SideNav, type SideNavVariant } from './SideNav';
import { TopBar } from './TopBar';
import { AppBreadcrumb } from './AppBreadcrumb';
import { navPath, navPages, visibleNav, type NavItem } from '../nav';
export function useShellMedia(query: string) {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);
  return matches;
}
export interface AppShellProps {
  items: NavItem[];
  activeKey: string;
  onNavigate: (key: string) => void | boolean | Promise<boolean>;
  layout?: 'side' | 'top' | 'mix';
  variant?: SideNavVariant;
  header?: ReactNode;
  sider?: ReactNode;
  children: ReactNode;
  user?: ReactNode;
  notifications?: ReactNode;
  onHelp?: () => void;
  onSettings?: () => void;
  productName?: string;
  breadcrumbs?: boolean;
  breadcrumbItems?: NavItem[];
  contained?: boolean;
  contentTitle?: string;
  persistKey?: string | false;
  className?: string;
  style?: CSSProperties;
}
export function AppShell({
  items,
  activeKey,
  onNavigate,
  layout = 'side',
  variant = 'accordion',
  header,
  sider,
  children,
  user,
  notifications,
  onHelp,
  onSettings,
  productName,
  breadcrumbs = true,
  breadcrumbItems,
  contained,
  contentTitle,
  persistKey = 'ds-shell-collapsed',
  className,
  style,
}: AppShellProps) {
  const mainId = useId();
  const mobile = useShellMedia('(max-width: 767px)');
  const compact = useShellMedia('(max-width: 1199px)');
  const [preference, setPreference] = useState<boolean | undefined>(() => {
    try {
      const saved = persistKey && localStorage.getItem(persistKey);
      return saved ? saved === 'true' : undefined;
    } catch {
      return undefined;
    }
  });
  const [drawer, setDrawer] = useState(false);
  const main = useRef<HTMLElement>(null);
  const previous = useRef(activeKey);
  const path = navPath(items, activeKey);
  const subItems = path[0]?.children ?? [];
  const hasSider =
    layout === 'side' || (layout === 'mix' && subItems.length > 0);
  // 混合布局的侧边只放二级菜单，没有图标，不收起成图标列。
  const collapsible = layout !== 'mix' && variant !== 'collapsed';
  const collapsed =
    variant === 'collapsed' || (collapsible && (preference ?? compact));
  const width = collapsed ? 48 : variant === 'dual' ? 224 : 220;
  const navigate = async (key: string) => {
    const result = await onNavigate(key);
    if (result !== false) setDrawer(false);
  };
  const toggle = () => {
    const next = !collapsed;
    setPreference(next);
    try {
      if (persistKey) localStorage.setItem(persistKey, String(next));
    } catch {
      /* 存储受限时只保留当前会话 */
    }
  };
  useEffect(() => {
    if (previous.current === activeKey) return;
    previous.current = activeKey;
    const frame = requestAnimationFrame(() => {
      if (!main.current) return;
      main.current.scrollTop = 0;
      const heading =
        main.current.querySelector<HTMLElement>('h1') ?? main.current;
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [activeKey]);
  const navigation = (inDrawer = false) => (
    <SideNav
      items={inDrawer || layout !== 'mix' ? items : subItems}
      activeKey={activeKey}
      onNavigate={navigate}
      variant={variant}
      collapsed={inDrawer ? false : collapsed}
    />
  );
  return (
    <div
      className={`ds-app-shell ds-shell-layout-${layout} ${className ?? ''}`}
      style={
        {
          ...style,
          '--ds-shell-sider-width': !mobile && hasSider ? `${width}px` : '0px',
        } as CSSProperties
      }
    >
      <a
        className="ds-shell-skip"
        href={`#${mainId}`}
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
      >
        跳到主要内容
      </a>
      <div className="ds-shell-header">
        {header ?? (
          <TopBar
            productName={productName}
            activeKey={activeKey}
            items={
              layout === 'top'
                ? navPages(items)
                : layout === 'mix'
                  ? visibleNav(items)
                  : []
            }
            searchItems={items}
            groupsNavigate={layout === 'mix'}
            onNavigate={navigate}
            onHome={() =>
              navigate(navPages(items)[0]?.key ?? '/workbench/personal')
            }
            onMenu={() => setDrawer(true)}
            user={user}
            notifications={notifications}
            onHelp={onHelp}
            onSettings={onSettings}
          />
        )}
      </div>
      {!mobile && hasSider && (
        <aside className="ds-shell-sider">
          <div className="ds-shell-sider-scroll">{sider ?? navigation()}</div>
          {collapsible && (
            <Tooltip
              content={collapsed ? '展开菜单' : '收起菜单'}
              position="right"
            >
              <button
                className="ds-shell-collapse"
                type="button"
                aria-label={collapsed ? '展开菜单' : '收起菜单'}
                aria-expanded={!collapsed}
                onClick={toggle}
              >
                {collapsed ? <IconMenuUnfold /> : <IconMenuFold />}
                {!collapsed && <span>收起菜单</span>}
              </button>
            </Tooltip>
          )}
        </aside>
      )}
      <main
        id={mainId}
        ref={main}
        tabIndex={-1}
        className={`ds-shell-main ${contained ? 'is-contained' : ''}`}
      >
        {contentTitle && <h1 className="ds-shell-sr-only">{contentTitle}</h1>}
        {breadcrumbs && (
          <AppBreadcrumb
            items={breadcrumbItems ?? items}
            activeKey={activeKey}
            onNavigate={navigate}
          />
        )}
        <div className="ds-shell-page">{children}</div>
      </main>
      <Drawer
        placement="left"
        visible={mobile && drawer}
        title="导航菜单"
        width="min(280px, calc(100vw - 32px))"
        onCancel={() => setDrawer(false)}
        footer={null}
        className="ds-shell-mobile-drawer"
      >
        {navigation(true)}
      </Drawer>
    </div>
  );
}
