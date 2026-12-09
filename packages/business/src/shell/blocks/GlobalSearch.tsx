import { useEffect, useId, useRef, useState, type ComponentRef } from 'react';
import { Empty, Input, Popover } from '@ds/react-arco';
import { IconSearch, IconClose } from '@ds/react-arco/icon';
import { ShellIconButton } from './ShellIconButton';
import { navPages, type NavItem } from '../nav';
export function GlobalSearch({
  items,
  onNavigate,
}: {
  items: NavItem[];
  onNavigate: (key: string) => void;
}) {
  const id = useId();
  const input = useRef<ComponentRef<typeof Input>>(null);
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState(0);
  const matches = navPages(items).filter((item) =>
    item.label.toLowerCase().includes(value.trim().toLowerCase()),
  );
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (
        !event.defaultPrevented &&
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault();
        setExpanded(true);
        requestAnimationFrame(() => input.current?.focus());
      }
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, []);
  const select = (key: string) => {
    setOpen(false);
    setExpanded(false);
    onNavigate(key);
  };
  return (
    <div className={`ds-shell-search ${expanded ? 'is-expanded' : ''}`}>
      <ShellIconButton
        className="ds-shell-search-toggle"
        label="打开全局搜索"
        icon={<IconSearch />}
        onClick={() => {
          setExpanded(true);
          requestAnimationFrame(() => input.current?.focus());
        }}
      />
      <div className="ds-shell-search-field">
        <Popover
          popupVisible={open}
          trigger="click"
          position="bl"
          onVisibleChange={(next) => {
            if (!next) setOpen(false);
          }}
          className="ds-shell-search-popover"
          content={
            <div id={id} role="listbox" aria-label="搜索页面">
              {matches.length ? (
                matches.map((item, index) => (
                  <button
                    key={item.key}
                    type="button"
                    role="option"
                    id={`${id}-${index}`}
                    aria-selected={index === active}
                    onClick={() => select(item.key)}
                  >
                    {item.label}
                  </button>
                ))
              ) : (
                <Empty description="没有找到匹配的页面" />
              )}
            </div>
          }
        >
          <Input
            ref={input}
            aria-label="全局搜索"
            placeholder="搜索页面"
            prefix={<IconSearch aria-hidden="true" />}
            value={value}
            onChange={(text) => {
              setValue(text);
              setActive(0);
              setOpen(true);
            }}
            aria-controls={open ? id : undefined}
            aria-expanded={open}
            aria-autocomplete="list"
            aria-activedescendant={
              open && matches[active] ? `${id}-${active}` : undefined
            }
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault();
                setOpen(false);
                setExpanded(false);
              } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                setOpen(true);
                setActive(
                  (index) =>
                    (index +
                      (event.key === 'ArrowDown' ? 1 : -1) +
                      matches.length) %
                    (matches.length || 1),
                );
              } else if (event.key === 'Enter') {
                event.preventDefault();
                if (open && matches[active]) select(matches[active].key);
                else setOpen(true);
              }
            }}
          />
        </Popover>
        <ShellIconButton
          className="ds-shell-search-close"
          label="关闭全局搜索"
          icon={<IconClose />}
          onClick={() => {
            setExpanded(false);
            setOpen(false);
          }}
        />
      </div>
    </div>
  );
}
