import { MenuButton } from './MenuButton';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Menu, Popover, Tooltip } from '@ds/react-arco';
import { IconApps, IconDown, IconRight } from '@ds/react-arco/icon';
import { ShellBadge } from './ShellBadge';
import { OverflowTip } from '../../views/blocks/OverflowTip';
import { menuKeys, navPath, visibleNav, type NavItem } from '../nav';
export type SideNavVariant = 'accordion' | 'grouped' | 'dual' | 'collapsed';
export interface SideNavProps {
  items: NavItem[];
  activeKey: string;
  onNavigate: (key: string) => void;
  variant?: SideNavVariant;
  collapsed?: boolean;
  className?: string;
  style?: CSSProperties;
}
export function SideNav({
  items,
  activeKey,
  onNavigate,
  variant = 'accordion',
  collapsed,
  className,
  style,
}: SideNavProps) {
  const nav = visibleNav(items);
  const activeParent = navPath(nav, activeKey)[0]?.key;
  const [expanded, setExpanded] = useState<string | undefined>(activeParent);
  const [section, setSection] = useState(activeParent ?? nav[0]?.key);
  const [popup, setPopup] = useState<string>();
  const suppressFocus = useRef(false);
  const popupRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const triggerRefs = useRef<Record<string, HTMLElement | null>>({});
  useEffect(() => {
    setExpanded(activeParent);
    if (activeParent) setSection(activeParent);
  }, [activeParent]);
  const small = collapsed || variant === 'collapsed';
  const select = (key: string) => {
    setPopup(undefined);
    onNavigate(key);
  };
  const title = (item: NavItem, icon = true) => (
    <>
      {icon && item.icon && (
        <span className="ds-shell-nav-icon" aria-hidden="true">
          {item.icon}
        </span>
      )}
      <OverflowTip content={item.label}>
        <span className="ds-shell-nav-label">{item.label}</span>
      </OverflowTip>
      {!!item.badge && <ShellBadge count={item.badge} />}
    </>
  );
  const leaf = (item: NavItem, nested = false) => (
    <Menu.Item
      key={item.key}
      wrapper={MenuButton}
      className={nested ? 'ds-shell-nav-child' : undefined}
      aria-current={activeKey === item.key ? 'page' : undefined}
      onKeyDown={(event) =>
        menuKeys(event, undefined, () => {
          setExpanded(undefined);
          if (activeParent) triggerRefs.current[activeParent]?.focus();
        })
      }
    >
      {title(item, !nested)}
    </Menu.Item>
  );
  const baseMenu = (entries: NavItem[]) => (
    <Menu
      selectedKeys={[activeKey]}
      onClickMenuItem={select}
      className="ds-shell-menu"
    >
      {entries.map((item) => leaf(item))}
    </Menu>
  );
  if (small)
    return (
      <nav
        aria-label="侧边导航"
        className={`ds-shell-sidenav ds-shell-collapsed ${className ?? ''}`}
        style={style}
      >
        <Menu
          selectedKeys={[activeKey, activeParent ?? '']}
          className="ds-shell-menu"
        >
          {nav.map((item) =>
            item.children?.length ? (
              <Popover
                key={item.key}
                position="right"
                trigger={['hover', 'click']}
                popupVisible={popup === item.key}
                onVisibleChange={(open) => {
                  const focused = document.activeElement;
                  if (
                    !open &&
                    (triggerRefs.current[item.key] === focused ||
                      popupRefs.current[item.key]?.contains(focused))
                  )
                    return;
                  setPopup(open ? item.key : undefined);
                }}
                className="ds-shell-nav-popup"
                content={
                  <div
                    ref={(element) => {
                      popupRefs.current[item.key] = element;
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape' || event.key === 'ArrowLeft') {
                        event.preventDefault();
                        suppressFocus.current = true;
                        setPopup(undefined);
                        triggerRefs.current[item.key]?.focus();
                        requestAnimationFrame(() => {
                          suppressFocus.current = false;
                        });
                      }
                    }}
                  >
                    {baseMenu(item.children)}
                  </div>
                }
              >
                <span className="ds-shell-trigger-wrap">
                  <Menu.Item
                    key={item.key}
                    wrapper={MenuButton}
                    aria-label={item.label}
                    aria-haspopup="menu"
                    aria-expanded={popup === item.key}
                    onFocus={(event) => {
                      triggerRefs.current[item.key] = event.currentTarget;
                      if (!suppressFocus.current) setPopup(item.key);
                    }}
                    onClick={() => setPopup(item.key)}
                    onKeyDown={(event) =>
                      menuKeys(event, () => {
                        setPopup(item.key);
                        requestAnimationFrame(() =>
                          popupRefs.current[item.key]
                            ?.querySelector<HTMLElement>('[role="menuitem"]')
                            ?.focus(),
                        );
                      })
                    }
                  >
                    <span className="ds-shell-nav-icon" aria-hidden="true">
                      {item.icon ?? <IconApps />}
                    </span>
                  </Menu.Item>
                </span>
              </Popover>
            ) : (
              <Tooltip
                key={item.key}
                content={item.label}
                position="right"
                trigger={['hover', 'focus']}
              >
                <span className="ds-shell-trigger-wrap">
                  <Menu.Item
                    key={item.key}
                    wrapper={MenuButton}
                    aria-label={item.label}
                    aria-current={item.key === activeKey ? 'page' : undefined}
                    onClick={() => select(item.key)}
                    onKeyDown={menuKeys}
                  >
                    <span className="ds-shell-nav-icon" aria-hidden="true">
                      {item.icon ?? <IconApps />}
                    </span>
                  </Menu.Item>
                </span>
              </Tooltip>
            ),
          )}
        </Menu>
      </nav>
    );
  if (variant === 'dual') {
    const current = nav.find((item) => item.key === section) ?? nav[0];
    return (
      <nav
        aria-label="双列导航"
        className={`ds-shell-sidenav ds-shell-dual ${className ?? ''}`}
        style={style}
      >
        <div className="ds-shell-dual-rail" role="menu" aria-label="一级导航">
          {nav.map((item) => (
            <button
              key={item.key}
              type="button"
              role="menuitem"
              aria-label={item.label}
              aria-current={current?.key === item.key ? 'true' : undefined}
              onKeyDown={menuKeys}
              onClick={() => {
                setSection(item.key);
                if (!item.children?.length) select(item.key);
              }}
            >
              <span aria-hidden="true">{item.icon ?? <IconApps />}</span>
              <span>{item.shortLabel ?? item.label.slice(0, 2)}</span>
            </button>
          ))}
        </div>
        <div className="ds-shell-dual-menu">
          <h2>{current?.label}</h2>
          {current && baseMenu(current.children ?? [current])}
        </div>
      </nav>
    );
  }
  return (
    <nav
      aria-label="侧边导航"
      className={`ds-shell-sidenav ${className ?? ''}`}
      style={style}
    >
      <Menu
        selectedKeys={[activeKey]}
        onClickMenuItem={(key) => {
          const parent = nav.find(
            (item) => item.key === key && item.children?.length,
          );
          if (parent) setExpanded((all) => (all === key ? undefined : key));
          else select(key);
        }}
        className="ds-shell-menu"
      >
        {nav.flatMap((item) => {
          if (!item.children?.length) return [leaf(item)];
          if (variant === 'grouped')
            return [
              <Menu.ItemGroup
                key={item.key}
                title={
                  <span className="ds-shell-group-title">
                    {item.group ?? item.label}
                  </span>
                }
              >
                {item.children.map((child) => leaf(child))}
              </Menu.ItemGroup>,
            ];
          return [
            <Menu.Item
              key={item.key}
              wrapper={MenuButton}
              aria-expanded={expanded === item.key}
              onFocus={(event) => {
                triggerRefs.current[item.key] = event.currentTarget;
              }}
              onKeyDown={(event) =>
                menuKeys(
                  event,
                  () => setExpanded(item.key),
                  () => setExpanded(undefined),
                )
              }
            >
              {title(item)}
              <span className="ds-shell-nav-chevron" aria-hidden="true">
                {expanded === item.key ? <IconDown /> : <IconRight />}
              </span>
            </Menu.Item>,
            ...(expanded === item.key
              ? item.children.map((child) => leaf(child, true))
              : []),
          ];
        })}
      </Menu>
    </nav>
  );
}
