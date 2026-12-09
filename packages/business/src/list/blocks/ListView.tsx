import type { CSSProperties, ReactNode } from 'react';
import { Alert, Button, Checkbox, Empty, Pagination, Spin } from '@ds/react-arco';
export interface ListViewProps {
  items: { key: string; content: ReactNode; disabled?: boolean }[];
  selectable?: boolean;
  selectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  separated?: boolean;
  header?: ReactNode;
  footer?: ReactNode;
  loading?: boolean;
  empty?: ReactNode;
  error?: boolean;
  onRetry?: () => void;
  pagination?: {
    total: number;
    current: number;
    pageSize: number;
    onChange: (page: number) => void;
  };
  className?: string;
  style?: CSSProperties;
}
export function ListView({
  items,
  selectable,
  selectedKeys = [],
  onSelectionChange,
  separated,
  header,
  footer,
  loading,
  empty = '暂无记录',
  error,
  onRetry,
  pagination,
  className,
  style,
}: ListViewProps) {
  return (
    <section
      className={`ds-list-view ${separated ? 'ds-list-separated' : ''} ${className ?? ''}`}
      style={style}
    >
      {header}
      <Spin loading={loading} style={{ display: 'block' }}>
        <div role="list" aria-busy={loading || undefined}>
          {error ? (
            <div className="ds-list-state">
              <Alert
                type="error"
                title="加载失败，请稍后重试"
                content={
                  <Button onClick={onRetry} disabled={!onRetry}>
                    重试
                  </Button>
                }
              />
            </div>
          ) : !items.length ? (
            <div className="ds-list-state">
              <Empty description={empty} />
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} role="listitem" className="ds-list-view-row">
                {selectable && (
                  <Checkbox
                    aria-label={`选择 ${item.key}`}
                    disabled={loading || item.disabled}
                    checked={selectedKeys.includes(item.key)}
                    onChange={(checked) =>
                      onSelectionChange?.(
                        checked
                          ? [...new Set([...selectedKeys, item.key])]
                          : selectedKeys.filter((key) => key !== item.key),
                      )
                    }
                  />
                )}
                <div className="ds-list-row-content">{item.content}</div>
              </div>
            ))
          )}
        </div>
      </Spin>
      {footer}
      {pagination && !error && pagination.total > 0 && (
        <div className="ds-list-pagination">
          <Pagination {...pagination} showTotal disabled={loading} />
        </div>
      )}
    </section>
  );
}
