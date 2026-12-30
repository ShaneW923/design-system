# 基础表格案例代码

完整代码共 2 个文件，入口是 `table/BasicTablePage.tsx`。用法、交互和边界数据见[基础表格](../usage/pattern/basic-table.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { BasicTablePage } from './examples/table/BasicTablePage';
```

## table/BasicTablePage.tsx

```tsx
import { useMemo, useState, type CSSProperties } from 'react';
import {
  Button, Empty, Input, Message, Modal, Select, Space, Table, Tag, type TableProps,
} from '@ds/react-arco';
import { IconMore, IconPlus, IconSearch, IconStar, IconStarFill, IconPhone } from '@ds/react-arco/icon';
import type { TableDensity } from '@ds/react-arco';
import {
  IconAction,
  PageContainer,
  Person,
  QuickViews,
  TableCard,
  TableToolbar,
} from '@ds/business';
import { makeRecords, owners, statuses, type TableRecord } from './data';

export interface BasicTablePageProps {
  density?: TableDensity;
  zebra?: boolean;
  fixedColumns?: boolean;
  empty?: boolean;
  failFirstLoad?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function BasicTablePage({
  density: initialDensity = 'default',
  zebra = false,
  fixedColumns = false,
  empty = false,
  failFirstLoad = false,
  className,
  style,
}: BasicTablePageProps) {
  const [data, setData] = useState(() => makeRecords(empty ? 0 : 57));
  const [density, setDensity] = useState(initialDensity);
  const [view, setView] = useState('all');
  const [keyword, setKeyword] = useState('');
  const [owner, setOwner] = useState<string>();
  const [draftOwner, setDraftOwner] = useState<string>();
  const [filterOpen, setFilterOpen] = useState(false);
  const [selected, setSelected] = useState<(string | number)[]>([]);
  const [hidden, setHidden] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(20);
  const [error, setError] = useState(failFirstLoad);
  const [loading, setLoading] = useState(false);

  const filtered = useMemo(() => {
    function matchesView(record: TableRecord) {
      return view === 'all'
        || view === 'mine' && record.owner === owners[0]
        || view === 'active' && record.status === statuses[0]
        || view === 'done' && record.status === statuses[1]
        || view === 'star' && record.starred;
    }
    return data.filter((record) => (
      (!keyword || record.name.includes(keyword))
      && (!owner || record.owner === owner)
      && matchesView(record)
    ));
  }, [data, keyword, owner, view]);

  function resetSelection() {
    setPage(1);
    setSelected([]);
  }

  function search(value: string) {
    setKeyword(value);
    resetSelection();
  }

  function changeView(value: string) {
    setView(value);
    resetSelection();
  }

  function openFilter() {
    setDraftOwner(owner);
    setFilterOpen(true);
  }

  function applyFilter() {
    setOwner(draftOwner);
    setFilterOpen(false);
    resetSelection();
  }

  function clearFilters() {
    setKeyword('');
    setOwner(undefined);
    setView('all');
    resetSelection();
  }

  function refresh() {
    setLoading(true);
    setTimeout(() => {
      setError(false);
      setLoading(false);
    }, 350);
  }

  function createProject() {
    Modal.confirm({
      title: '新建项目',
      content: '是否创建一个示例项目？',
      onOk: () => {
        setData((records) => [{
          ...makeRecords(1)[0],
          id: `new-${records.length}`,
          name: `新建项目 ${records.length + 1}`,
        }, ...records]);
        resetSelection();
      },
    });
  }

  function processSelected() {
    Message.success(`已处理 ${selected.length} 项（演示）`);
    setSelected([]);
  }

  function toggleStar(record: TableRecord) {
    setData((records) => records.map((item) => (
      item.id === record.id ? { ...item, starred: !item.starred } : item
    )));
  }

  const columns: TableProps<TableRecord>['columns'] = [
    {
      title: '名称',
      dataIndex: 'name',
      width: 220,
      fixed: fixedColumns ? 'left' : undefined,
    },
    {
      title: '星标',
      dataIndex: 'starred',
      width: 64,
      render: (_, record) => (
        <IconAction
          label={record.starred ? '取消星标' : '星标'}
          icon={record.starred ? <IconStarFill /> : <IconStar />}
          onClick={() => toggleStar(record)}
        />
      ),
    },
    {
      title: '联系',
      dataIndex: 'phone',
      width: 84,
      render: () => (
        <IconAction
          label="联系负责人"
          icon={<IconPhone />}
          onClick={() => Message.info('联系请求已记录（演示）')}
        />
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 120,
      render: (value) => (
        <Tag size="small" color={value === '已完成' ? 'green' : value === '进行中' ? 'arcoblue' : 'gray'}>
          {value}
        </Tag>
      ),
    },
    {
      title: '负责人',
      dataIndex: 'owner',
      width: 150,
      render: (value) => <Person name={value} />,
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      width: 180,
      sorter: (a, b) => a.createdAt.localeCompare(b.createdAt),
    },
    {
      title: '操作',
      dataIndex: 'actions',
      width: 120,
      fixed: fixedColumns ? 'right' : undefined,
      render: (_, record) => (
        <Button
          type="text"
          size="mini"
          onClick={() => Modal.info({ title: record.name, content: `负责人：${record.owner}` })}
        >
          查看
        </Button>
      ),
    },
  ];

  const emptyDescription = error ? (
    <Space direction="vertical">
      加载失败
      <Button size="small" onClick={() => setError(false)}>重试</Button>
    </Space>
  ) : keyword || owner || view !== 'all' ? (
    <Space direction="vertical">
      没有符合条件的结果
      <Button size="small" onClick={clearFilters}>清除筛选</Button>
    </Space>
  ) : '暂无数据';

  const optionalColumns = columns
    .filter((column) => !['name', 'actions'].includes(column.dataIndex!))
    .map((column) => ({ key: column.dataIndex!, title: String(column.title) }));

  return (
    <PageContainer
      title="项目管理"
      className={className}
      style={style}
      primaryAction={
        <Button type="primary" icon={<IconPlus />} onClick={createProject}>新建</Button>
      }
      actions={
        <Button onClick={() => Message.success('已导出当前筛选结果（演示）')}>导出</Button>
      }
      more={
        <IconAction label="更多操作" icon={<IconMore />} onClick={() => Message.info('暂无更多操作')} />
      }
    >
      <TableCard>
        <TableToolbar
          left={
            <Space wrap size={12}>
              <Input
                aria-label="搜索"
                style={{ width: 200 }}
                size="small"
                prefix={<IconSearch />}
                placeholder="搜索名称"
                allowClear
                value={keyword}
                onChange={search}
              />
              <QuickViews
                value={view}
                onChange={changeView}
                items={[
                  { key: 'all', label: '全部' },
                  { key: 'mine', label: '我负责的' },
                  { key: 'active', label: '进行中' },
                  { key: 'done', label: '已完成' },
                  { key: 'star', label: '已星标' },
                ]}
              />
            </Space>
          }
          selectedCount={selected.length}
          onClearSelection={() => setSelected([])}
          batchActions={<Button size="small" onClick={processSelected}>批量处理</Button>}
          advancedFilter={
            <Button size="small" onClick={openFilter}>高级筛选{owner ? ' · 1' : ''}</Button>
          }
          onRefresh={refresh}
          density={density}
          onDensityChange={setDensity}
          columns={optionalColumns}
          hiddenColumns={hidden}
          onHiddenColumnsChange={setHidden}
          style={{ marginTop: 0 }}
        />
        <Table<TableRecord>
          rowKey="id"
          density={density}
          stripe={zebra}
          columns={columns.filter((column) => !hidden.includes(column.dataIndex!))}
          data={error ? [] : filtered}
          loading={loading}
          scroll={{ x: fixedColumns ? 1400 : 1000 }}
          rowSelection={{
            selectedRowKeys: selected,
            onChange: setSelected,
            preserveSelectedRowKeys: true,
            checkCrossPage: true,
            fixed: fixedColumns,
          }}
          pagination={{ current: page, pageSize: size }}
          onChange={(pagination) => {
            setPage(pagination.current ?? 1);
            setSize(pagination.pageSize ?? 20);
          }}
          noDataElement={<Empty description={emptyDescription} />}
        />
      </TableCard>
      <Modal
        title="高级筛选"
        visible={filterOpen}
        onCancel={() => setFilterOpen(false)}
        onOk={applyFilter}
      >
        <Select
          aria-label="负责人条件"
          placeholder="请选择负责人"
          allowClear
          value={draftOwner}
          onChange={setDraftOwner}
          options={owners}
        />
      </Modal>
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
