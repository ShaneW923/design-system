import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Button, Input, Message, Modal } from '@ds/react-arco';

export function CommentInput({
  onPublish,
  draft,
  onDraftChange,
  phrases,
  extra,
  className,
  style,
}: {
  onPublish: (content: string) => void | Promise<void>;
  draft?: string;
  onDraftChange?: (value: string) => void;
  phrases?: string[];
  extra?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const [expanded, setExpanded] = useState(false);
  const [localValue, setLocalValue] = useState('');
  const value = draft ?? localValue;
  const setValue = (next: string | ((value: string) => string)) => {
    const resolved = typeof next === 'function' ? next(value) : next;
    setLocalValue(resolved);
    onDraftChange?.(resolved);
  };
  const [loading, setLoading] = useState(false);
  const busy = useRef(false);
  const input = useRef<React.ElementRef<typeof Input.TextArea>>(null);
  const reset = () => {
    setValue('');
    setExpanded(false);
  };
  const cancel = () => {
    if (!value.trim()) return reset();
    Modal.confirm({
      title: '放弃未发布的评论？',
      content: '关闭后，已填写的内容不会保存。',
      okText: '放弃修改',
      cancelText: '继续编辑',
      onOk: reset,
    });
  };
  const publish = async () => {
    if (!value.trim() || busy.current) return;
    busy.current = true;
    setLoading(true);
    try {
      await onPublish(value.trim());
      reset();
      Message.success('已发布');
    } catch {
      Message.error('发布失败，请稍后重试');
    } finally {
      busy.current = false;
      setLoading(false);
    }
  };
  return (
    <div className={`ds-comment-input ${className ?? ''}`} style={style}>
      {expanded || Boolean(value) ? (
        <>
          <Input.TextArea
            ref={input}
            autoFocus
            value={value}
            onChange={setValue}
            maxLength={500}
            showWordLimit
            autoSize={{ minRows: 3, maxRows: 8 }}
            placeholder="写下评论…"
            aria-label="评论内容"
            disabled={loading}
            onKeyDown={(event) => {
              if (
                event.key === 'Enter' &&
                (event.metaKey || event.ctrlKey) &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
                void publish();
              }
            }}
          />
          {phrases?.length ? (
            <div className="ds-comment-phrases">
              {phrases.map((phrase) => (
                <Button
                  key={phrase}
                  size="mini"
                  disabled={loading}
                  onClick={() => {
                    setValue((text) => (text + phrase).slice(0, 500));
                    input.current?.focus();
                  }}
                >
                  {phrase}
                </Button>
              ))}
            </div>
          ) : null}
          <div className="ds-detail-actions">
            {extra}
            <Button onClick={cancel} disabled={loading}>
              取消
            </Button>
            <Button type="primary" disabled={!value.trim()} loading={loading} onClick={publish}>
              发布
            </Button>
          </div>
        </>
      ) : (
        <Input placeholder="写下评论…" aria-label="写下评论" onFocus={() => setExpanded(true)} />
      )}
    </div>
  );
}
