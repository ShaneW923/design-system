import type { CSSProperties } from 'react';
import { Checkbox, Table, Tooltip } from '@ds/react-arco';
import {
  changePermission,
  permissionColumns,
  permissionModules,
  permissionRows,
  type PermissionValue,
} from '../model';
export function PermissionMatrix({
  value = {},
  onChange,
  disabled,
  className,
  style,
}: {
  value: PermissionValue;
  onChange: (value: PermissionValue) => void;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const data = permissionModules.map((module) => ({
    id: module,
    name: module,
    children: permissionRows.filter((r) => r.module === module),
  }));
  type Row = {
    id: string;
    name: string;
    children?: { id: string; name: string }[];
  };
  const ids = (row: Row) => row.children?.map((r) => r.id) ?? [row.id];
  const state = (row: Row, col?: number) =>
    ids(row).flatMap((id) =>
      col === undefined ? (value[id] ?? []) : [value[id]?.[col] ?? false],
    );
  const check = (row: Row, col?: number) => {
    const checks = state(row, col),
      locked =
        disabled ||
        (col !== undefined &&
          col > 0 &&
          !ids(row).some((id) => value[id]?.[0]));
    const label = `${row.name}${col === undefined ? '全部权限' : permissionColumns[col]}`;
    return (
      // 只有不能勾选时才提示原因；可勾选的格子靠表头与行名就能看懂，不弹提示。
      <Tooltip
        disabled={!disabled && !locked}
        content={disabled ? '所有者拥有全部权限' : '请先勾选查看权限'}
      >
        <span>
          <Checkbox
            aria-label={label}
            disabled={locked}
            checked={checks.length > 0 && checks.every(Boolean)}
            indeterminate={checks.some(Boolean) && !checks.every(Boolean)}
            onChange={(checked) =>
              onChange(changePermission(value, ids(row), col ?? 'all', checked))
            }
          />
        </span>
      </Tooltip>
    );
  };
  return (
    <div
      className={`ds-settings-permissions ds-settings-table-scroll ${className ?? ''}`}
      style={style}
    >
      <Table<Row>
        rowKey="id"
        data={data}
        defaultExpandAllRows
        pagination={false}
        density="compact"
        scroll={{ x: 700 }}
        columns={[
          {
            title: '模块 / 权限',
            dataIndex: 'name',
            width: 220,
            render: (_: string, row) => (
              <span className="ds-settings-permission-name">
                {check(row)}
                {row.name}
              </span>
            ),
          },
          ...permissionColumns.map((title, col) => ({
            title,
            width: 90,
            render: (_: unknown, row: Row) => check(row, col),
          })),
        ]}
      />
    </div>
  );
}
