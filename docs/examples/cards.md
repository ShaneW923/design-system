# 卡片列表案例代码

完整代码共 3 个文件，入口是 `views/CardListPage.tsx`。用法、交互和边界数据见[卡片列表](../usage/pattern/cards.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { CardListPage } from './examples/views/CardListPage';
```

## views/CardListPage.tsx

```tsx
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
import {
  CardGrid,
  DetailDrawer,
  PageContainer,
  Person,
  QuickViews,
  RecordCard,
  TableCard,
  TableToolbar,
  ViewSwitch,
  type ViewType,
} from '@ds/business';
import {
  approvalColors,
  approvalStates,
  approvalTypes,
  makeApprovals,
  viewPeople,
  type ApprovalRecord,
} from './data';
import './views.css';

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
    <PageContainer title="审批记录" className={`ds-views ds-part-status-large ds-part-card-compact-mobile ${className}`} style={style}>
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
            <div className="ds-views-empty ds-part-empty-readable">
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
        currentUser="林一"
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
```

## views/data.ts

```ts
import { type KanbanColumnData } from '@ds/business';
export const viewPeople = ['林一', '陈二', '周三', '王四'];
export const approvalTypes = ['请假', '出差', '报销'];
export const approvalStates = ['待提交', '审批中', '已通过', '已驳回'];
export const approvalColors = ['gray', 'arcoblue', 'green', 'red'];
export interface ApprovalRecord {
  id: string;
  title: string;
  type: string;
  status: string;
  owner: string;
  processedAt: string;
  fields: { label: string; value: string }[];
}
export function makeApprovals(count = 57): ApprovalRecord[] {
  return Array.from({ length: count }, (_, index) => {
    const type = approvalTypes[index % 3];
    const day = String((index % 20) + 1).padStart(2, '0');
    const fields =
      type === '请假'
        ? [
            { label: '请假类型', value: '年假' },
            { label: '开始日期', value: `2026-12-${day}` },
            { label: '请假事由', value: '处理个人事务，已完成工作交接' },
          ]
        : type === '出差'
          ? [
              { label: '出差地点', value: ['上海', '杭州', '苏州'][index % 3] },
              { label: '出差日期', value: `2026-12-${day}` },
              { label: '出差事由', value: '项目沟通与阶段评审' },
            ]
          : [
              { label: '报销类型', value: '差旅费用' },
              { label: '报销金额', value: `¥${(index + 1) * 120}.00` },
              { label: '报销事由', value: '项目出差期间的交通与住宿费用' },
            ];
    return {
      id: `A${1001 + index}`,
      title: `${type}申请 ${String(index + 1).padStart(2, '0')}`,
      type,
      status: approvalStates[index % 4],
      owner: viewPeople[index % 4],
      processedAt: `12-${day} 16:38`,
      fields,
    };
  });
}
export const taskColumns: KanbanColumnData[] = [
  { id: 'todo', title: '未开始', status: 'default' },
  { id: 'doing', title: '进行中', status: 'processing' },
  { id: 'done', title: '已完成', status: 'success' },
  { id: 'overdue', title: '已延期', status: 'error' },
];
export interface BoardTask {
  id: string;
  title: string;
  columnId: string;
  description: string;
  priority: '高' | '中' | '低';
  owner: string;
  type: string;
  people: string[];
  done: number;
  total: number;
  comments: number;
  attachments: number;
}
export function makeTasks(): BoardTask[] {
  const names = [
    '成员培训',
    '项目文档',
    '预算录入',
    '规则配置',
    '进度提醒',
    '权限核对',
    '费用汇总',
    '报表导出',
    '方案评审',
    '数据校验',
    '交接确认',
    '单元测试',
  ];
  return names.map((title, index) => ({
    id: `T${index + 1}`,
    title,
    columnId: index < 2 ? 'todo' : index < 7 ? 'doing' : index < 11 ? 'done' : 'overdue',
    description: `完善${title}的操作流程，整理本阶段需要确认的内容，与成员协作完成。`,
    priority: (['高', '中', '低'] as const)[index % 3],
    owner: viewPeople[index % 4],
    type: ['设计', '开发', '协作'][index % 3],
    people: [viewPeople[index % 4], viewPeople[(index + 1) % 4]],
    done: index < 7 ? 6 : index < 11 ? 12 : 3,
    total: 12,
    comments: index % 4,
    attachments: index % 3,
  }));
}
```

## views/views.css

```css
.ds-views {
  min-width: 0;
  color: var(--ds-color-text-strong);
}
.ds-views-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ds-space-12);
  align-items: center;
  margin-bottom: var(--ds-space-16);
}
.ds-views-tools {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ds-space-8);
  align-items: center;
  margin-left: auto;
}
.ds-views-pagination {
  margin-top: var(--ds-space-16);
}
.ds-views-description {
  color: var(--ds-color-text-medium);
  margin: 0 0 var(--ds-space-16);
}
.ds-views-empty {
  padding: var(--ds-space-32);
  color: var(--ds-color-text-medium);
}
@media (max-width: 767px) {
  .ds-views > div {
    max-width: 100%;
  }
  .ds-views-tools {
    margin-left: 0;
    max-width: 100%;
  }
}
```
