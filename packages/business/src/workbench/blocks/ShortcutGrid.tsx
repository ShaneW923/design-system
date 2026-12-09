import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Button, Checkbox, Modal } from '@ds/react-arco';
import { IconArrowUp, IconArrowDown, IconApps, IconExclamationCircleFill } from '@ds/react-arco/icon';
import { OverflowTip } from '../../views/blocks/OverflowTip';
import { IconAction } from '../../blocks/cells/IconAction';
export interface ShortcutItem {
  id: string;
  name: string;
  icon?: ReactNode;
  href?: string;
  onClick?: () => void;
}
export function ShortcutGrid({
  items,
  selected,
  onChange,
  editing,
  onEditingChange,
  className,
  style,
}: {
  items: ShortcutItem[];
  selected: string[];
  onChange?: (ids: string[]) => void;
  /** 受控打开编辑；传入后组件不再显示自带的「编辑入口」，由卡片头部放触发按钮。 */
  editing?: boolean;
  onEditingChange?: (editing: boolean) => void;
  className?: string;
  style?: CSSProperties;
}) {
  const [innerEditing, setInnerEditing] = useState(false);
  const controlled = editing !== undefined;
  const open = controlled ? editing : innerEditing;
  const setEditing = (value: boolean) =>
    controlled ? onEditingChange?.(value) : setInnerEditing(value);
  const [draft, setDraft] = useState<string[]>([]);
  useEffect(() => {
    if (open) setDraft([...selected]);
    // 只在打开时取一次当前入口作为草稿。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const drag = useRef<string>();
  const dirty = draft.join('|') !== selected.join('|');
  const move = (id: string, target: number) =>
    setDraft((all) => {
      const next = all.filter((key) => key !== id);
      next.splice(Math.max(0, target), 0, id);
      return next;
    });
  const cancel = () =>
    dirty
      ? Modal.confirm({
          title: '放弃入口调整？',
          content: '已调整的选择和顺序将不会保存。',
          okText: '放弃',
          cancelText: '继续编辑',
          autoFocus: false,
          className: 'ds-wb-discard',
        icon: <IconExclamationCircleFill style={{ color: 'var(--ds-color-text-warning)' }} />,
          style: { maxWidth: 'calc(100vw - 32px)' },
          onOk: () => setEditing(false),
          afterOpen: () =>
            document
              .querySelector<HTMLButtonElement>(
                '.ds-wb-discard .arco-btn-secondary',
              )
              ?.focus(),
        })
      : setEditing(false);
  return (
    <div className={className} style={style}>
      {onChange && !controlled && (
        <div className="ds-wb-edit-entry">
          <Button type="text" size="small" onClick={() => setEditing(true)}>
            编辑入口
          </Button>
        </div>
      )}
      <div className="ds-wb-shortcuts">
        {selected
          .map((id) => items.find((item) => item.id === id))
          .filter(Boolean)
          .map((item) => {
            if (!item) return null;
            const content = (
              <>
                <span className="ds-wb-icon-tile" aria-hidden="true">
                  {item.icon ?? <IconApps />}
                </span>
                <OverflowTip content={item.name}>
                  <span className="ds-wb-shortcut-name">{item.name}</span>
                </OverflowTip>
              </>
            );
            return item.href ? (
              <a key={item.id} href={item.href} target="_self">
                {content}
              </a>
            ) : (
              <button key={item.id} type="button" onClick={item.onClick}>
                {content}
              </button>
            );
          })}
      </div>
      <Modal
        visible={open}
        title="编辑常用入口"
        okText="保存"
        onOk={() => {
          onChange?.(draft);
          setEditing(false);
        }}
        onCancel={cancel}
        style={{ maxWidth: 'calc(100vw - 32px)' }}
        className="ds-wb-shortcut-editor"
      >
        <p className="ds-wb-muted">
          已选 {draft.length} / 12 个，可拖动或用上移、下移调整顺序。
        </p>
        <div className="ds-wb-shortcut-choices">
          {items.map((item) => (
            <Checkbox
              key={item.id}
              checked={draft.includes(item.id)}
              disabled={!draft.includes(item.id) && draft.length >= 12}
              onChange={(checked) =>
                setDraft((all) =>
                  checked
                    ? [...all, item.id]
                    : all.filter((id) => id !== item.id),
                )
              }
            >
              {item.name}
            </Checkbox>
          ))}
        </div>
        <ol className="ds-wb-shortcut-order">
          {draft.map((id, index) => {
            const item = items.find((entry) => entry.id === id);
            return (
              <li
                key={id}
                draggable
                onDragStart={(event) => {
                  drag.current = id;
                  event.dataTransfer.setData('text/plain', id);
                  event.dataTransfer.effectAllowed = 'move';
                }}
                onDragEnd={() => {
                  drag.current = undefined;
                }}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  if (drag.current) move(drag.current, index);
                  drag.current = undefined;
                }}
              >
                <span>
                  {index + 1}. {item?.name}
                </span>
                <span>
                  <IconAction
                    label={`上移${item?.name}`}
                    icon={<IconArrowUp />}
                    disabled={index === 0}
                    onClick={() => move(id, index - 1)}
                  />
                  <IconAction
                    label={`下移${item?.name}`}
                    icon={<IconArrowDown />}
                    disabled={index === draft.length - 1}
                    onClick={() => move(id, index + 1)}
                  />
                </span>
              </li>
            );
          })}
        </ol>
      </Modal>
    </div>
  );
}
