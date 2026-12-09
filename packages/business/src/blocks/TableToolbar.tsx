import { forwardRef, type CSSProperties, type ReactNode } from 'react';
import { Button, Checkbox, Dropdown, Menu, Popover, Space, Tooltip } from '@ds/react-arco';
import { IconRefresh, IconLineHeight, IconSettings } from '@ds/react-arco/icon';
import { tableDensities, tableDensityOrder, type TableDensity } from '@ds/spec';

export interface TableToolbarProps {
  left?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  selectedCount?: number;
  batchActions?: ReactNode;
  onClearSelection?: () => void;
  onRefresh?: () => void;
  advancedFilter?: ReactNode;
  density?: TableDensity;
  onDensityChange?: (value: TableDensity) => void;
  columns?: { key: string; title: string }[];
  hiddenColumns?: string[];
  onHiddenColumnsChange?: (keys: string[]) => void;
  className?: string;
  style?: CSSProperties;
}

export const TableToolbar = forwardRef<HTMLDivElement, TableToolbarProps>(function TableToolbar({
  left,
  actions,
  children,
  selectedCount = 0,
  batchActions,
  onClearSelection,
  onRefresh,
  advancedFilter,
  density,
  onDensityChange,
  columns,
  hiddenColumns = [],
  onHiddenColumnsChange,
  className,
  style,
}, ref) {
  const columnKeys = columns?.map((column) => column.key) ?? [];

  function changeDensity(key: string) {
    onDensityChange?.(key as TableDensity);
  }

  function changeVisibleColumns(shown: string[]) {
    onHiddenColumnsChange?.(columnKeys.filter((key) => !shown.includes(key)));
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 'var(--ds-space-12)',
        flexWrap: 'wrap',
        margin: 'var(--ds-space-16) 0 var(--ds-space-12)',
        minHeight: 28,
        ...style,
      }}
    >
      <Space size={12}>
        {selectedCount > 0 ? (
          <>
            <span className="ds-text-body-medium" style={{ color: 'var(--ds-color-text-medium)' }}>
              已选 {selectedCount} 项
            </span>
            <Button size="small" type="text" onClick={onClearSelection}>
              取消选择
            </Button>
            {batchActions}
          </>
        ) : left}
      </Space>
      <Space size={8}>
        {actions}
        {advancedFilter}
        {onRefresh && (
          <Tooltip content="刷新">
            <Button size="small" aria-label="刷新" icon={<IconRefresh />} onClick={onRefresh} />
          </Tooltip>
        )}
        {onDensityChange && (
          <Dropdown
            trigger="click"
            droplist={
              <Menu selectedKeys={density ? [density] : []} onClickMenuItem={changeDensity}>
                {tableDensityOrder.map((key) => (
                  <Menu.Item key={key}>{tableDensities[key].label}</Menu.Item>
                ))}
              </Menu>
            }
          >
            <Tooltip content="密度">
              <Button size="small" aria-label="密度" icon={<IconLineHeight />} />
            </Tooltip>
          </Dropdown>
        )}
        {columns && onHiddenColumnsChange && (
          <Popover
            trigger="click"
            position="br"
            title="显示的列"
            content={
              <Checkbox.Group
                direction="vertical"
                value={columnKeys.filter((key) => !hiddenColumns.includes(key))}
                options={columns.map((column) => ({ label: column.title, value: column.key }))}
                onChange={changeVisibleColumns}
              />
            }
          >
            <Tooltip content="列设置">
              <Button size="small" aria-label="列设置" icon={<IconSettings />} />
            </Tooltip>
          </Popover>
        )}
        {children}
      </Space>
    </div>
  );
});
