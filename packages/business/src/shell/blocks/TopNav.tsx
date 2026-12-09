import { MenuButton } from './MenuButton';
import { useEffect, useRef, useState } from 'react';
import { Menu, Popover } from '@ds/react-arco';
import { IconDown } from '@ds/react-arco/icon';
import { menuKeys, navPath, navPages, visibleNav, type NavItem } from '../nav';
export function TopNav({
  items,
  activeKey,
  onNavigate,
  groupsNavigate,
}: {
  items: NavItem[];
  activeKey: string;
  onNavigate: (key: string) => void;
  groupsNavigate?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState(4);
  const [popup, setPopup] = useState<string>();
  const visible = visibleNav(items);
  const parent = navPath(visible, activeKey)[0]?.key;
  useEffect(() => {
    const resize = () =>
      setLimit(
        Math.max(
          1,
          Math.min(
            7,
            Math.floor(((box.current?.clientWidth ?? 500) - 72) / 104),
          ),
        ),
      );
    const observer = new ResizeObserver(resize);
    if (box.current) observer.observe(box.current);
    resize();
    return () => observer.disconnect();
  }, []);
  const select = (key: string) => {
    setPopup(undefined);
    onNavigate(key);
  };
  const entry = (item: NavItem) =>
    item.children?.length && !groupsNavigate ? (
      <Popover
        key={item.key}
        trigger={['click', 'hover']}
        popupVisible={popup === item.key}
        onVisibleChange={(open) => setPopup(open ? item.key : undefined)}
        className="ds-shell-nav-popup"
        content={
          <Menu
            className="ds-shell-menu"
            selectedKeys={[activeKey]}
            onClickMenuItem={select}
          >
            {item.children.map((child) => (
              <Menu.Item
                wrapper={MenuButton}
                key={child.key}
                onKeyDown={menuKeys}
              >
                {child.label}
              </Menu.Item>
            ))}
          </Menu>
        }
      >
        <span className="ds-shell-trigger-wrap">
          <Menu.Item
            key={item.key}
            wrapper={MenuButton}
            onKeyDown={menuKeys}
            aria-haspopup="menu"
            aria-expanded={popup === item.key}
          >
            {item.label} <IconDown aria-hidden="true" />
          </Menu.Item>
        </span>
      </Popover>
    ) : (
      <Menu.Item
        wrapper={MenuButton}
        key={item.key}
        onKeyDown={menuKeys}
        aria-current={parent === item.key ? 'page' : undefined}
        onClick={() => select(item.children?.[0]?.key ?? item.key)}
      >
        {item.label}
      </Menu.Item>
    );
  return (
    <div ref={box} className="ds-shell-topnav">
      <Menu
        mode="horizontal"
        ellipsis={false}
        className="ds-shell-menu"
        selectedKeys={[activeKey, parent ?? '']}
      >
        {visible.slice(0, limit).map(entry)}
        {visible.length > limit && (
          <Popover
            trigger="click"
            className="ds-shell-nav-popup"
            content={
              <Menu
                className="ds-shell-menu"
                selectedKeys={[activeKey]}
                onClickMenuItem={select}
              >
                {navPages(visible.slice(limit)).map((item) => (
                  <Menu.Item
                    wrapper={MenuButton}
                    key={item.key}
                    onKeyDown={menuKeys}
                  >
                    {item.label}
                  </Menu.Item>
                ))}
              </Menu>
            }
          >
            <span className="ds-shell-trigger-wrap">
              <Menu.Item
                key="more"
                wrapper={MenuButton}
                onKeyDown={menuKeys}
                aria-label="更多导航"
              >
                更多 <IconDown aria-hidden="true" />
              </Menu.Item>
            </span>
          </Popover>
        )}
      </Menu>
    </div>
  );
}
