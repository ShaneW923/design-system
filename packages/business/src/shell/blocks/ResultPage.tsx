import type { CSSProperties } from 'react';
import { Button, Result } from '@ds/react-arco';
import {
  IconLock,
  IconSearch,
  IconExclamationCircle,
} from '@ds/react-arco/icon';
export function ResultPage({
  status,
  onHome,
  onRetry,
  className,
  style,
}: {
  status: '403' | '404' | '500';
  onHome?: () => void;
  onRetry?: () => void;
  className?: string;
  style?: CSSProperties;
}) {
  const title =
    status === '403'
      ? '暂无权限查看，请联系管理员'
      : status === '404'
        ? '页面不存在'
        : '页面加载失败，请稍后重试';
  return (
    <div className={`ds-shell-result ${className ?? ''}`} style={style}>
      <Result
        status={null}
        icon={
          <span className="ds-shell-result-icon" aria-hidden="true">
            {status === '403' ? (
              <IconLock />
            ) : status === '404' ? (
              <IconSearch />
            ) : (
              <IconExclamationCircle />
            )}
          </span>
        }
        title={<h1 className="ds-shell-result-title">{title}</h1>}
        subTitle={status}
        extra={
          <Button
            type="primary"
            onClick={status === '500' ? onRetry : onHome}
            disabled={status === '500' ? !onRetry : !onHome}
          >
            {status === '500' ? '重试' : '返回首页'}
          </Button>
        }
      />
    </div>
  );
}
