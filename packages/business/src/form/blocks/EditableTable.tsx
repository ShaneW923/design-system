import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  Button,
  Empty,
  Input,
  Message,
  Modal,
  Space,
  Table,
  type TableProps,
} from '@ds/react-arco';
import { IconPlus } from '@ds/react-arco/icon';

export interface EditableRow {
  id: string;
  name?: string;
  role?: string;
}

export function editableRowsError(rows?: EditableRow[]): string | undefined {
  if (!rows?.length) return '请添加成员';
  for (let index = 0; index < rows.length; index++) {
    if (!rows[index].name?.trim()) return `第 ${index + 1} 行姓名未填写`;
    if (!rows[index].role?.trim()) return `第 ${index + 1} 行角色未填写`;
  }
}

export interface EditableTableProps {
  value?: EditableRow[];
  onChange?: (value: EditableRow[]) => void;
  mode?: 'all' | 'row';
  max?: number;
  name?: string;
  className?: string;
  style?: CSSProperties;
  extra?: ReactNode;
  /** Form.Item 校验失败时注入；为 true 时所有空单元格显示错误 */
  error?: boolean;
  /** 配合 Form.Item validateTrigger="onCheck"：提交失败后改动时重新校验整表 */
  onCheck?: () => void;
}

export function EditableTable({
  value = [],
  onChange,
  mode = 'all',
  max = 5,
  name = '成员',
  className,
  style,
  extra,
  error,
  onCheck,
}: EditableTableProps) {
  const [editing, setEditing] = useState<string>();
  const [backup, setBackup] = useState<EditableRow>();
  const saved = useRef(new Set(value.map((row) => row.id)));
  const sequence = useRef(0);
  // 规则：没碰过的单元格不报错，失焦后或提交失败后才显示（behaviors · 表单校验）
  const [touched, setTouched] = useState(() => new Set<string>());

  useEffect(() => {
    if (error) onCheck?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  function touch(row: EditableRow, field: 'name' | 'role') {
    const key = `${row.id}.${field}`;
    if (!touched.has(key)) setTouched(new Set(touched).add(key));
  }

  function update(row: EditableRow, field: 'name' | 'role', text: string) {
    onChange?.(value.map((item) => (item.id === row.id ? { ...item, [field]: text } : item)));
  }

  function start(row: EditableRow) {
    if (editing && editing !== row.id) return void Message.info('请先保存或取消当前行');
    setBackup({ ...row });
    setEditing(row.id);
  }

  function save(row: EditableRow) {
    const rowError = editableRowsError([row]);
    if (rowError) {
      setTouched(new Set(touched).add(`${row.id}.name`).add(`${row.id}.role`));
      Message.error(rowError.replace('第 1 行', `第 ${value.indexOf(row) + 1} 行`));
      return;
    }
    saved.current.add(row.id);
    setEditing(undefined);
    setBackup(undefined);
  }

  function cancel(row: EditableRow) {
    if (saved.current.has(row.id) && backup) {
      onChange?.(value.map((item) => (item.id === row.id ? backup : item)));
    } else {
      onChange?.(value.filter((item) => item.id !== row.id));
    }
    setEditing(undefined);
    setBackup(undefined);
  }

  function remove(row: EditableRow) {
    function commit() {
      onChange?.(value.filter((item) => item.id !== row.id));
      saved.current.delete(row.id);
      if (editing === row.id) setEditing(undefined);
    }
    if (mode === 'row' && saved.current.has(row.id)) {
      Modal.confirm({
        title: `删除${name}？`,
        content: '删除后需要重新填写。',
        okText: '删除',
        onOk: commit,
        okButtonProps: { status: 'danger' },
      });
    } else commit();
  }

  function add() {
    if (editing) return void Message.info('请先保存或取消当前行');
    const row = { id: `row-${Date.now()}-${sequence.current++}` };
    onChange?.([...value, row]);
    if (mode === 'row') {
      setBackup(undefined);
      setEditing(row.id);
    }
  }

  function renderInput(row: EditableRow, field: 'name' | 'role', label: string) {
    if (mode === 'row' && editing !== row.id) return row[field] || '-';
    return (
      <Input
        aria-label={`第 ${value.indexOf(row) + 1} 行${label}`}
        placeholder={`请输入${label}`}
        value={row[field] ?? ''}
        error={!row[field]?.trim() && (error || touched.has(`${row.id}.${field}`))}
        onChange={(text) => update(row, field, text)}
        onBlur={() => touch(row, field)}
      />
    );
  }

  const columns: TableProps<EditableRow>['columns'] = [
    {
      title: '姓名',
      dataIndex: 'name',
      width: 180,
      render: (_, row) => renderInput(row, 'name', '姓名'),
    },
    {
      title: '角色',
      dataIndex: 'role',
      width: 180,
      render: (_, row) => renderInput(row, 'role', '角色'),
    },
    {
      title: '操作',
      dataIndex: 'actions',
      width: mode === 'row' ? 200 : 80,
      render: (_, row) => (
        <Space size={4}>
          {mode === 'row' &&
            (editing === row.id ? (
              <>
                <Button type="text" size="mini" onClick={() => save(row)}>
                  保存
                </Button>
                <Button type="text" size="mini" onClick={() => cancel(row)}>
                  取消
                </Button>
              </>
            ) : (
              <Button type="text" size="mini" onClick={() => start(row)}>
                编辑
              </Button>
            ))}
          <Button type="text" size="mini" status="danger" onClick={() => remove(row)}>
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className={`ds-editable-table ${className ?? ''}`} style={style}>
      <Table
        rowKey="id"
        columns={columns}
        data={value}
        pagination={false}
        scroll={{ x: mode === 'row' ? 560 : 440 }}
        noDataElement={
          <Empty
            description={
              <span style={{ color: 'var(--ds-color-text-medium)' }}>暂无{name}，点击下方添加</span>
            }
          />
        }
      />
      {extra}
      <Button
        type="dashed"
        long
        icon={<IconPlus />}
        disabled={value.length >= max}
        onClick={add}
        style={{ marginTop: 'var(--ds-space-12)' }}
      >
        {value.length >= max ? `已达上限（${max} 个${name}）` : `添加${name}`}
      </Button>
    </div>
  );
}
