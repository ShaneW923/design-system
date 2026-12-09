import type { CSSProperties, ReactNode } from 'react';
import { Button, Input, Popover } from '@ds/react-arco';
import { IconSearch } from '@ds/react-arco/icon';

export interface QuickFilterBarProps {
  count?: number;
  panel?: ReactNode;
  children?: ReactNode;
  extra?: ReactNode;
  keyword?: string;
  onSearch?: (value: string) => void;
  className?: string;
  style?: CSSProperties;
}

/** 筛选面板默认使用 Popover，让用户保持在表格上下文中。 */
export function QuickFilterBar({
  count = 0,
  panel,
  children,
  extra,
  keyword,
  onSearch,
  className,
  style,
}: QuickFilterBarProps) {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 'var(--ds-space-12)',
        marginBottom: 'var(--ds-space-16)',
        ...style,
      }}
    >
      {panel && (
        <Popover trigger="click" title="筛选条件" content={panel}>
          <Button size="small">筛选 · {count} 个条件</Button>
        </Popover>
      )}
      {children}
      <div
        style={{
          marginLeft: 'auto',
          maxWidth: '100%',
          display: 'flex',
          gap: 'var(--ds-space-8)',
        }}
      >
        {extra}
        {onSearch && (
          <Input
            size="small"
            aria-label="搜索"
            placeholder="搜索名称"
            prefix={<IconSearch />}
            allowClear
            value={keyword}
            onChange={onSearch}
            style={{ width: 200, maxWidth: '100%' }}
          />
        )}
      </div>
    </div>
  );
}
