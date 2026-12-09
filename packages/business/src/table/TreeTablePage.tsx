import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Button, Empty, Modal, Select, Space, Table, type TableProps } from '@ds/react-arco';
import { PageContainer } from '../blocks/PageContainer';
import { QuickFilterBar } from '../blocks/QuickFilterBar';
import { TableToolbar } from '../blocks/TableToolbar';
import { StatusDot } from '../blocks/cells/StatusDot';
import { Person } from '../blocks/cells/Person';
import { PersonGroup } from '../blocks/cells/PersonGroup';
import { EmptyValue } from '../blocks/cells/EmptyValue';
import { TableCard } from './TableCard';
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
