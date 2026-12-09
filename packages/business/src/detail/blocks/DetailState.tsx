import type { CSSProperties, ReactNode } from 'react';
import { Alert, Button, Empty, Spin } from '@ds/react-arco';
export type DetailLoadState = 'ready' | 'loading' | 'empty' | 'error';
export function DetailState({
  state = 'ready',
  onRetry,
  children,
  className,
  style,
}: {
  state?: DetailLoadState;
  onRetry?: () => void;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  if (state === 'ready') return <>{children}</>;
  return (
    <div className={`ds-detail-state ${className ?? ''}`} style={style} aria-live="polite">
      {state === 'loading' && (
        <>
          <Spin loading />
          <p className="ds-detail-muted">加载中…</p>
        </>
      )}
      {state === 'empty' && <Empty description="暂无详情" />}
      {state === 'error' && (
        <Alert
          type="error"
          title="详情加载失败"
          content={
            <>
              <p>请稍后重试。</p>
              <Button onClick={onRetry} disabled={!onRetry}>
                重试
              </Button>
            </>
          }
        />
      )}
    </div>
  );
}
