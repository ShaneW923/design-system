# 树形表格案例代码

完整代码共 2 个文件，入口是 `table/TreeTablePage.tsx`。用法、交互和边界数据见[树形表格](../usage/pattern/tree-table.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { TreeTablePage } from './examples/table/TreeTablePage';
```

## table/TreeTablePage.tsx

```tsx
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Button, Empty, Modal, Select, Space, Table, type TableProps } from '@ds/react-arco';
import {
  EmptyValue,
  PageContainer,
  Person,
  PersonGroup,
  QuickFilterBar,
  StatusDot,
  TableCard,
  TableToolbar,
} from '@ds/business';
import { treeRecords, filterTree, makeRecords, statuses, owners, type TableRecord } from './data';

export interface TreeTablePageProps {
  selection?: boolean;
  expandAll?: boolean;
  initialKeyword?: string;
  empty?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function TreeTablePage({
  selection = false,
  expandAll = false,
  initialKeyword = '',
  empty = false,
  className,
  style,
}: TreeTablePageProps) {
  const [records, setRecords] = useState(() => empty ? [] : treeRecords);
  const [keyword, setKeyword] = useState(initialKeyword);
  const [status, setStatus] = useState<string>();
  const [owner, setOwner] = useState<string>();
  const [keys, setKeys] = useState<(string | number)[]>([]);
  const [expanded, setExpanded] = useState<(string | number)[]>(
    expandAll ? records.map((record) => record.id) : [],
  );
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => filterTree(records, (record) => (
    (!keyword || record.name.includes(keyword))
    && (!status || record.status === status)
    && (!owner || record.owner === owner)
  )), [records, keyword, status, owner]);

  useEffect(() => {
    setKeys([]);
    setPage(1);
    const parents = keyword || status || owner ? filtered : expandAll ? records : [];
    setExpanded(parents.filter((record) => record.children?.length).map((record) => record.id));
  }, [filtered, keyword, status, owner, expandAll, records]);

  function clearFilters() {
    setOwner(undefined);
    setStatus(undefined);
    setKeyword('');
  }

  function expandRows() {
    setExpanded(records.map((record) => record.id));
  }

  function createTask() {
    Modal.confirm({
      title: '新建任务',
      content: '是否创建一条示例任务？',
      onOk: () => {
        setRecords((current) => [{
          ...makeRecords(1)[0],
          id: `new-${current.length + 1}`,
          name: `新建任务 ${current.length + 1}`,
        }, ...current]);
        clearFilters();
      },
    });
  }

  const columns: TableProps<TableRecord>['columns'] = [
    ...(!selection ? [{ title: '序号', dataIndex: 'id', width: 100 }] : []),
    {
      title: '任务标题',
      dataIndex: 'name',
      width: 320,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 120,
      render: (value) => (
        <StatusDot
          status={value === '已完成' ? 'success' : value === '进行中' ? 'processing' : 'default'}
          text={value}
        />
      ),
    },
    {
      title: '负责人',
      dataIndex: 'owner',
      width: 140,
      render: (value) => <Person name={value} />,
    },
    {
      title: '团队成员',
      dataIndex: 'members',
      width: 160,
      render: (value) => <PersonGroup names={value} />,
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      width: 160,
      sorter: (a, b) => a.createdAt.localeCompare(b.createdAt),
    },
    {
      title: '截止时间',
      dataIndex: 'due',
      width: 160,
      render: (value) => value ?? <EmptyValue />,
    },
  ];

  return (
    <PageContainer
      title="任务列表"
      className={className}
      style={style}
      primaryAction={<Button type="primary" onClick={createTask}>新建任务</Button>}
    >
      <TableCard>
        <QuickFilterBar
          count={Number(!!status) + Number(!!owner)}
          keyword={keyword}
          onSearch={setKeyword}
          panel={
            <Space direction="vertical">
              <Select
                aria-label="负责人条件"
                placeholder="负责人"
                allowClear
                value={owner}
                onChange={setOwner}
                options={owners}
                style={{ width: 180 }}
              />
              <Button size="small" onClick={clearFilters}>清除筛选</Button>
            </Space>
          }
          extra={
            <Space size={8}>
              <Button size="small" onClick={expandRows}>展开全部</Button>
              <Button size="small" onClick={() => setExpanded([])}>收起全部</Button>
            </Space>
          }
        >
          <Select
            size="small"
            aria-label="状态条件"
            placeholder="状态：全部"
            allowClear
            value={status}
            onChange={setStatus}
            options={statuses}
            style={{ width: 160 }}
          />
        </QuickFilterBar>
        {selection && (
          <TableToolbar
            selectedCount={keys.length}
            onClearSelection={() => setKeys([])}
            batchActions={
              <Button size="small" onClick={() => setKeys([])}>完成批量操作</Button>
            }
          />
        )}
        <Table<TableRecord>
          rowKey="id"
          data={filtered}
          columns={columns}
          scroll={{ x: 1100 }}
          expandedRowKeys={expanded}
          onExpandedRowsChange={setExpanded}
          rowSelection={selection ? {
            selectedRowKeys: keys,
            onChange: setKeys,
            checkStrictly: false,
          } : undefined}
          pagination={{ current: page }}
          onChange={(pagination) => setPage(pagination.current ?? 1)}
          noDataElement={
            <Empty description={keyword || status || owner ? '没有符合条件的结果' : '暂无任务'} />
          }
        />
      </TableCard>
    </PageContainer>
  );
}
```

## table/data.ts

```ts
export interface TableRecord {
  id: string;
  name: string;
  status: string;
  owner: string;
  members: string[];
  createdAt: string;
  due?: string;
  starred: boolean;
  children?: TableRecord[];
}

export const owners = ['林一', '陈二', '周三', '王四'];
export const statuses = ['进行中', '已完成', '未开始'];

export function makeRecords(count = 57): TableRecord[] {
  return Array.from({ length: count }, (_, index) => ({
    id: String(index + 1),
    name: `项目 ${String(index + 1).padStart(2, '0')}`,
    status: statuses[index % 3],
    owner: owners[index % 4],
    members: owners.slice(0, index % 4 + 1),
    createdAt: `2026-12-${String(index % 28 + 1).padStart(2, '0')}`,
    due: index % 2 ? '2026-12-28' : undefined,
    starred: index % 3 === 0,
  }));
}

export const treeRecords: TableRecord[] = makeRecords(8).map((record, index) => ({
  ...record,
  name: `任务组 ${index + 1}`,
  children: makeRecords(3).map((child, childIndex) => ({
    ...child,
    id: `${record.id}-${childIndex + 1}`,
    name: `任务 ${index + 1}-${childIndex + 1}`,
  })),
}));

/** 返回过滤后的行：保留命中子节点的祖先；父行自身命中时保留完整子树。 */
export function filterTree(rows: TableRecord[], match: (record: TableRecord) => boolean): TableRecord[] {
  return rows.flatMap((record) => {
    const children = record.children ? filterTree(record.children, match) : undefined;
    if (match(record)) return [record];
    return children?.length ? [{ ...record, children }] : [];
  });
}
```
