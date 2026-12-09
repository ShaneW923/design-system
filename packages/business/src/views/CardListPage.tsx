import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import {
  Button,
  Empty,
  Input,
  Pagination,
  Popover,
  Select,
  Space,
  Spin,
  Table,
  Tag,
  type TableProps,
} from '@ds/react-arco';
import { IconSearch } from '@ds/react-arco/icon';
import { PageContainer } from '../blocks/PageContainer';
import { TableToolbar } from '../blocks/TableToolbar';
import { QuickViews } from '../blocks/QuickViews';
import { Person } from '../blocks/cells/Person';
import { DetailDrawer } from '../detail/DetailDrawer';
import { TableCard } from '../table/TableCard';
import { RecordCard } from './blocks/RecordCard';
import { CardGrid } from './blocks/CardGrid';
import { ViewSwitch, type ViewType } from './blocks/ViewSwitch';
import {
  approvalColors,
  approvalStates,
  approvalTypes,
  makeApprovals,
  viewPeople,
  type ApprovalRecord,
} from './data';

export interface CardListPageProps {
  grouped?: boolean;
  empty?: boolean;
  loading?: boolean;
  failFirstLoad?: boolean;
  className?: string;
  style?: CSSProperties;
  extra?: ReactNode;
}
export function CardListPage({
  grouped,
  empty,
  loading = false,
  failFirstLoad = false,
  className = '',
  style,
  extra,
}: CardListPageProps) {
  const [data] = useState(() => makeApprovals(empty ? 0 : 57));
  const [view, setView] = useState<ViewType>('card');
  const [type, setType] = useState('all');
  const [keyword, setKeyword] = useState('');
  const [status, setStatus] = useState<string>();
  const [draft, setDraft] = useState<string>();
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(20);
  const [error, setError] = useState(failFirstLoad);
  const [retrying, setRetrying] = useState(false);
  const [opened, setOpened] = useState<ApprovalRecord>();
  const matched = useMemo(
    () =>
      data.filter(
        (row) =>
          (!keyword || `${row.title}${row.id}`.includes(keyword)) &&
          (!status || status === row.status),
      ),
    [data, keyword, status],
  );
  const filtered = matched.filter((row) => type === 'all' || row.type === type);
  const pageRows = filtered.slice((page - 1) * size, page * size);
  const groupedOverview = grouped && type === 'all' && view === 'card';

  function changeType(value: string) {
    setType(value);
    setPage(1);
  }
  function clear() {
    setKeyword('');
    setStatus(undefined);
    setDraft(undefined);
    setType('all');
    setPage(1);
  }
  function retry() {
    setRetrying(true);
    setTimeout(() => {
      setError(false);
      setRetrying(false);
    }, 400);
  }
  function tag(row: ApprovalRecord) {
    return (
      <Tag size="small" color={approvalColors[approvalStates.indexOf(row.status)]}>
        {row.status}
      </Tag>
    );
  }
  function card(row: ApprovalRecord) {
    return (
      <RecordCard
        key={row.id}
        title={row.title}
        fields={row.fields}
        status={tag(row)}
        person={row.owner}
        footer={`处理时间 ${row.processedAt}`}
        onClick={() => setOpened(row)}
      />
    );
  }
  const columns: TableProps<ApprovalRecord>['columns'] = [
    {
      title: '名称',
      dataIndex: 'title',
      width: 180,
      render: (_, row) => (
        <Button type="text" size="small" onClick={() => setOpened(row)}>
          {row.title}
        </Button>
      ),
    },
    { title: '状态', dataIndex: 'status', width: 110, render: (_, row) => tag(row) },
    ...['事项 / 类别', '日期 / 金额', '说明'].map((title, index) => ({
      title,
      dataIndex: `field${index}`,
      width: index === 2 ? 280 : 190,
      render: (_: unknown, row: ApprovalRecord) =>
        `${row.fields[index].label}：${row.fields[index].value}`,
    })),
    { title: '申请人', dataIndex: 'owner', width: 120, render: (value) => <Person name={value} /> },
    { title: '处理时间', dataIndex: 'processedAt', width: 150 },
  ];
  const filterPanel = (
    <Space direction="vertical">
      <Select
        aria-label="审批状态条件"
        placeholder="请选择状态"
        allowClear
        value={draft}
        onChange={setDraft}
        options={approvalStates}
        style={{ width: 200 }}
      />
      <Button
        size="small"
        type="primary"
        onClick={() => {
          setStatus(draft);
          setFilterOpen(false);
          setPage(1);
        }}
      >
        应用筛选
      </Button>
    </Space>
  );
  const emptyContent = error ? (
    <Space direction="vertical">
      加载失败，请稍后重试
      <Button size="small" onClick={retry}>
        重试
      </Button>
    </Space>
  ) : keyword || status || type !== 'all' ? (
    <Space direction="vertical">
      没有找到匹配的记录
      <Button size="small" onClick={clear}>
        清空搜索
      </Button>
    </Space>
  ) : (
    '还没有审批记录'
  );
  return (
    <PageContainer title="审批记录" className={`ds-views ${className}`} style={style}>
      <TableCard>
        <div className="ds-views-toolbar">
          <QuickViews
            value={type}
            onChange={changeType}
            items={[
              { key: 'all', label: `全部 ${matched.length}` },
              ...approvalTypes.map((name) => ({
                key: name,
                label: `${name} ${matched.filter((row) => row.type === name).length}`,
              })),
            ]}
          />
          <div className="ds-views-tools">
            <TableToolbar
              style={{ margin: 0 }}
              left={
                <Input
                  aria-label="搜索记录"
                  placeholder="搜索名称或编号"
                  prefix={<IconSearch />}
                  size="small"
                  value={keyword}
                  allowClear
                  onChange={(value) => {
                    setKeyword(value);
                    setPage(1);
                  }}
                  style={{ width: 180 }}
                />
              }
              advancedFilter={
                <Popover
                  title="筛选条件"
                  trigger="click"
                  popupVisible={filterOpen}
                  onVisibleChange={(visible) => {
                    setDraft(status);
                    setFilterOpen(visible);
                  }}
                  content={filterPanel}
                >
                  <Button size="small">筛选{status ? ' · 1' : ''}</Button>
                </Popover>
              }
            />
            <ViewSwitch views={['list', 'card']} value={view} onChange={setView} />
          </div>
        </div>
        {extra}
        <Spin loading={loading || retrying} style={{ display: 'block' }}>
          {error || !filtered.length ? (
            <div className="ds-views-empty">
              <Empty description={emptyContent} />
            </div>
          ) : view === 'list' ? (
            <Table<ApprovalRecord>
              rowKey="id"
              columns={columns}
              data={pageRows}
              pagination={false}
              scroll={{ x: 1220 }}
            />
          ) : groupedOverview ? (
            <CardGrid
              groups={approvalTypes.map((name) => {
                const rows = filtered.filter((row) => row.type === name);
                return {
                  key: name,
                  title: name,
                  count: rows.length,
                  children: rows.slice(0, 4).map(card),
                  extra: (
                    <Button type="text" size="small" onClick={() => changeType(name)}>
                      查看全部 {rows.length} 条
                    </Button>
                  ),
                };
              })}
            />
          ) : (
            <CardGrid>{pageRows.map(card)}</CardGrid>
          )}
        </Spin>
        {!error && !groupedOverview && filtered.length > 0 && (
          <div className="ds-views-pagination">
            <Pagination
              total={filtered.length}
              current={page}
              pageSize={size}
              sizeCanChange
              showTotal
              onChange={(next, pageSize) => {
                setPage(next);
                setSize(pageSize);
              }}
            />
          </div>
        )}
      </TableCard>
      <DetailDrawer
        visible={Boolean(opened)}
        onClose={() => setOpened(undefined)}
        record={
          opened
            ? {
                id: opened.id,
                title: opened.title,
                status: tag(opened),
                fields: [
                  { label: '记录编号', value: opened.id },
                  ...opened.fields,
                  { label: '申请人', value: <Person name={opened.owner} /> },
                  { label: '处理时间', value: opened.processedAt },
                ],
              }
            : undefined
        }
      />
    </PageContainer>
  );
}
