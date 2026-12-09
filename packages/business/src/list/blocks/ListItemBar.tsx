import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Checkbox, Input, Message, Steps } from '@ds/react-arco';
import { IconCopy, IconEdit } from '@ds/react-arco/icon';
import { IconAction } from '../../blocks/cells/IconAction';
export interface ListBarField {
  label?: string;
  value: ReactNode;
  copyable?: boolean;
  copyText?: string;
  link?: string;
  editable?: boolean;
  onChange?: (value: string) => void;
}
function BarField({ item }: { item: ListBarField }) {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState<ReactNode>(item.value);
  const [draft, setDraft] = useState('');
  const root = useRef<HTMLSpanElement>(null);
  const restoreFocus = useRef(false);
  useEffect(() => {
    if (!editing && restoreFocus.current) {
      root.current?.querySelector<HTMLButtonElement>('[aria-label^="编辑"]')?.focus();
      restoreFocus.current = false;
    }
  }, [editing]);
  useEffect(() => setSaved(item.value), [item.value]);
  const save = () => {
    restoreFocus.current = true;
    setSaved(draft);
    item.onChange?.(draft);
    setEditing(false);
    Message.success('已保存');
  };
  return (
    <span className="ds-list-bar-field" ref={root}>
      {item.label && <span className="ds-list-label">{item.label}：</span>}
      {editing ? (
        <Input
          size="small"
          autoFocus
          value={draft}
          aria-label={`编辑${item.label ?? '内容'}`}
          maxLength={500}
          onChange={setDraft}
          onBlur={() => setEditing(false)}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === 'Enter') {
              event.preventDefault();
              save();
            }
            if (event.key === 'Escape') {
              event.preventDefault();
              restoreFocus.current = true;
              setEditing(false);
            }
          }}
        />
      ) : (
        <>
          {item.link ? (
            <a target="_self" href={item.link} className="ds-list-link">
              {saved}
            </a>
          ) : (
            <span>{saved === null || saved === undefined || saved === '' ? '-' : saved}</span>
          )}
          {item.copyable && (
            <IconAction
              label={`复制${item.label ?? '编号'}`}
              icon={<IconCopy />}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(item.copyText ?? String(saved));
                  Message.success('已复制');
                } catch {
                  Message.error('复制失败，请手动选择编号复制');
                }
              }}
            />
          )}
          {item.editable && (
            <IconAction
              label={`编辑${item.label ?? '内容'}`}
              icon={<IconEdit />}
              onClick={() => {
                setDraft(typeof saved === 'string' ? saved : '');
                setEditing(true);
              }}
            />
          )}
        </>
      )}
    </span>
  );
}
export function ListItemBar({
  items = [],
  variant = 'header',
  selection,
  tags,
  extra,
  title,
  stages,
  current = 1,
  onDetail,
  className,
  style,
}: {
  items?: ListBarField[];
  variant?: 'header' | 'footer';
  selection?: {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label: string;
    disabled?: boolean;
  };
  tags?: ReactNode;
  extra?: ReactNode;
  title?: ReactNode;
  stages?: string[];
  current?: number;
  onDetail?: () => void;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`ds-list-bar ds-list-bar-${variant} ${className ?? ''}`} style={style}>
      <div className="ds-list-bar-items">
        {selection && (
          <Checkbox
            checked={selection.checked}
            onChange={selection.onChange}
            disabled={selection.disabled}
            aria-label={selection.label}
          />
        )}
        {tags}
        {title && <strong>{title}</strong>}
        {items.map((item, index) => (
          <BarField key={`${item.label}-${index}`} item={item} />
        ))}
      </div>
      {stages?.length ? (
        <div className="ds-list-bar-stages" tabIndex={0} aria-label="处理阶段，可横向滚动">
          <Steps
            type="dot"
            size="small"
            current={current}
            customDot={(_, step) => (
              <div className="arco-steps-item-icon">
                <span
                  className="ds-list-stage-dot"
                  aria-hidden="true"
                  style={{
                    background:
                      step.status === 'wait'
                        ? 'var(--ds-color-icon-weak)'
                        : 'var(--ds-color-text-link)',
                  }}
                />
              </div>
            )}
          >
            {stages.map((stage) => (
              <Steps.Step key={stage} title={stage} />
            ))}
          </Steps>
        </div>
      ) : null}
      {(extra || onDetail) && (
        <div className="ds-list-bar-extra">
          {extra}
          {onDetail && (
            <button className="ds-list-link" type="button" onClick={onDetail}>
              查看详情
            </button>
          )}
        </div>
      )}
    </div>
  );
}
