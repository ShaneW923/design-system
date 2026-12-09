import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Button, Checkbox, Message, Modal, Progress, Select, Tag } from '@ds/react-arco';
import { IconStar, IconStarFill } from '@ds/react-arco/icon';
import { PageContainer } from '../blocks/PageContainer';
import { TableCard } from '../table/TableCard';
import { TableToolbar } from '../blocks/TableToolbar';
import { QuickViews } from '../blocks/QuickViews';
import { QuickFilterBar } from '../blocks/QuickFilterBar';
import { Person } from '../blocks/cells/Person';
import { IconAction } from '../blocks/cells/IconAction';
import { StatusDot } from '../blocks/cells/StatusDot';
import { ModalForm } from '../form/ModalForm';
import { DetailDrawer } from '../detail/DetailDrawer';
import { ListItem } from './blocks/ListItem';
import { ListItemBar } from './blocks/ListItemBar';
import { ListActions } from './blocks/ListActions';
import { ListView } from './blocks/ListView';
import { CompositeListItem } from './blocks/CompositeListItem';
import {
  contractStates,
  contractTypes,
  formatAmount,
  makeContracts,
  type ContractRecord,
} from './data';
import { useListQuery } from './useListQuery';

export interface CompositeListPageProps {
  empty?: boolean;
  loading?: boolean;
  failFirstLoad?: boolean;
  syncUrl?: boolean;
  className?: string;
  style?: CSSProperties;
}
export function CompositeListPage({
  empty,
  loading,
  failFirstLoad,
  syncUrl = true,
  className,
  style,
}: CompositeListPageProps) {
  const [rows, setRows] = useState(() => makeContracts(empty ? 0 : 27));
  const { query, update, clear, selected, setSelected } = useListQuery('contracts_', syncUrl);
  const [error, setError] = useState(failFirstLoad);
  const [openedId, setOpenedId] = useState<string>();
  const [formState, setFormState] = useState<{ visible: boolean; id?: string }>({ visible: false });
  const edited = useMemo(() => rows.find((row) => row.id === formState.id), [rows, formState.id]);
  const initial = useMemo(
    () =>
      edited
        ? {
            id: edited.id,
            name: edited.name,
            type: edited.type,
            partyA: edited.partyA,
            partyB: edited.partyB,
            amount: edited.amount,
            signedAt: edited.signedAt,
            owner: edited.owner,
            note: edited.note,
          }
        : undefined,
    [edited],
  );
  const matching = rows.filter(
    (row) =>
      `${row.name}${row.id}`.includes(query.keyword.trim()) &&
      (!query.type || row.type === query.type),
  );
  const filtered = matching.filter((row) => query.scope === 'all' || row.status === query.scope);
  const maxPage = Math.max(1, Math.ceil(filtered.length / 10));
  const page = Math.min(query.page, maxPage);
  const pageRows = filtered.slice((page - 1) * 10, page * 10);
  const opened = rows.find((row) => row.id === openedId);
  useEffect(() => {
    if (query.page > maxPage) update({ page: maxPage }, false);
  }, [query.page, maxPage]);
  function patch(id: string, values: Partial<ContractRecord>) {
    setRows((all) => all.map((row) => (row.id === id ? { ...row, ...values } : row)));
  }
  function remove(ids: string[]) {
    setRows((all) => all.filter((row) => !ids.includes(row.id)));
    setSelected((all) => all.filter((id) => !ids.includes(id)));
    if (openedId && ids.includes(openedId)) setOpenedId(undefined);
    Message.success(`已删除 ${ids.length} 份合同`);
  }
  function exportSelected() {
    const cell = (value: unknown) => `"${String(value).replaceAll('"', '""')}"`;
    const content = [
      ['合同编号', '合同名称', '金额', '状态'],
      ...rows
        .filter((row) => selected.includes(row.id))
        .map((row) => [row.id, row.name, row.amount.toFixed(2), row.status]),
    ]
      .map((row) => row.map(cell).join(','))
      .join('\n');
    const url = URL.createObjectURL(
      new Blob(['\uFEFF', content], { type: 'text/csv;charset=utf-8;' }),
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = 'contracts.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    Message.success('已导出所选合同');
  }
  const status = (row: ContractRecord) => (
    <StatusDot
      text={row.status}
      status={
        row.status === '已完成' ? 'success' : row.status === '履约中' ? 'processing' : 'default'
      }
    />
  );
  const select = (id: string, checked: boolean) =>
    setSelected((all) => (checked ? [...new Set([...all, id])] : all.filter((key) => key !== id)));
  const selectAll = (checked: boolean) =>
    setSelected((all) =>
      checked
        ? [...new Set([...all, ...pageRows.map((row) => row.id)])]
        : all.filter((id) => !pageRows.some((row) => row.id === id)),
    );
  const selectedOnPage = pageRows.filter((row) => selected.includes(row.id)).length;
  return (
    <PageContainer
      title="合同管理"
      className={`ds-list-page ${className ?? ''}`}
      style={style}
      primaryAction={
        <Button type="primary" onClick={() => setFormState({ visible: true })}>
          新建合同
        </Button>
      }
    >
      <TableCard style={{ borderRadius: 'var(--ds-radius-8)' }}>
        <QuickViews
          value={query.scope}
          onChange={(scope) => update({ scope })}
          items={[
            { key: 'all', label: `全部 ${matching.length}` },
            ...contractStates.map((scope) => ({
              key: scope,
              label: `${scope} ${matching.filter((row) => row.status === scope).length}`,
            })),
          ]}
        />
        <QuickFilterBar
          keyword={query.keyword}
          onSearch={(keyword) => update({ keyword })}
          count={query.type ? 1 : 0}
          panel={
            <Select
              value={query.type || undefined}
              allowClear
              aria-label="合同类型条件"
              placeholder="合同类型"
              options={contractTypes}
              style={{ width: 200 }}
              onChange={(type) => update({ type: type ?? '' })}
            />
          }
        />
        <TableToolbar
          selectedCount={selected.length}
          onClearSelection={() => setSelected([])}
          left={
            <Checkbox
              aria-label="全选本页"
              checked={pageRows.length > 0 && selectedOnPage === pageRows.length}
              indeterminate={selectedOnPage > 0 && selectedOnPage < pageRows.length}
              disabled={!pageRows.length || loading}
              onChange={selectAll}
            >
              全选本页
            </Checkbox>
          }
          batchActions={
            <div className="ds-list-actions">
              <Button size="small" onClick={exportSelected}>
                批量导出
              </Button>
              <Button
                size="small"
                onClick={() =>
                  Modal.confirm({
                    title: `删除选中的 ${selected.length} 份合同？`,
                    content: '删除后不可恢复。',
                    okText: '删除',
                    cancelText: '取消',
                    okButtonProps: { status: 'danger' },
                    onOk: () => remove(selected),
                  })
                }
              >
                批量删除
              </Button>
            </div>
          }
        />
        <ListView
          separated
          loading={loading}
          error={error}
          onRetry={() => setError(false)}
          empty={
            query.keyword || query.scope !== 'all' || query.type ? (
              <>
                <p>没有找到匹配的合同</p>
                <Button onClick={clear}>清空搜索</Button>
              </>
            ) : (
              '还没有合同，先新建一份合同'
            )
          }
          pagination={{
            total: filtered.length,
            current: page,
            pageSize: 10,
            onChange: (next) => update({ page: next }, false),
          }}
          items={pageRows.map((row) => ({
            key: row.id,
            content: (
              <CompositeListItem
                selected={selected.includes(row.id)}
                header={
                  <ListItemBar
                    selection={{
                      checked: selected.includes(row.id),
                      label: `选择 ${row.id}`,
                      onChange: (checked) => select(row.id, checked),
                    }}
                    tags={<Tag size="small">{row.type}</Tag>}
                    items={[
                      {
                        label: '编号',
                        value: <span className="ds-list-number">{row.id}</span>,
                        copyable: true,
                        copyText: row.id,
                      },
                      {
                        label: '签订时间',
                        value: <time className="ds-list-number">{row.signedAt}</time>,
                      },
                      { value: <Person name={row.owner} /> },
                    ]}
                    extra={
                      <IconAction
                        label={row.marked ? `取消标记 ${row.id}` : `标记 ${row.id}`}
                        icon={row.marked ? <IconStarFill /> : <IconStar />}
                        aria-pressed={row.marked}
                        onClick={() => patch(row.id, { marked: !row.marked })}
                      />
                    }
                  />
                }
                columns={[
                  {
                    key: 'name',
                    title: '合同信息',
                    width: 'minmax(0, 3fr)',
                    render: (
                      <ListItem
                        title={row.name}
                        fields={[
                          { label: '甲方', value: row.partyA },
                          { label: '乙方', value: row.partyB },
                        ]}
                        onClick={() => setOpenedId(row.id)}
                      />
                    ),
                  },
                  {
                    key: 'amount',
                    title: '合同金额',
                    width: 'minmax(0, 1.3fr)',
                    align: 'right',
                    render: <span className="ds-list-number">{formatAmount(row.amount)}</span>,
                  },
                  { key: 'status', title: '状态', width: 'minmax(0, 1fr)', render: status(row) },
                  {
                    key: 'progress',
                    title: '履约进度',
                    width: 'minmax(0, 1.3fr)',
                    render: (
                      <>
                        <Progress
                          percent={(row.done / row.total) * 100}
                          size="small"
                          showText={false}
                          color="var(--ds-color-text-link)"
                        />
                        <span className="ds-list-number">
                          {row.done}/{row.total}
                        </span>
                      </>
                    ),
                  },
                  {
                    key: 'actions',
                    title: '操作',
                    width: 'minmax(0, 1.5fr)',
                    render: (
                      <ListActions
                        actions={[
                          { key: 'view', label: '查看', onClick: () => setOpenedId(row.id) },
                          {
                            key: 'edit',
                            label: '编辑',
                            onClick: () => setFormState({ visible: true, id: row.id }),
                          },
                          {
                            key: 'delete',
                            label: '删除',
                            danger: true,
                            confirm: {
                              title: `删除合同「${row.name}」？`,
                              content: '删除后不可恢复。',
                              okText: '删除',
                            },
                            onClick: () => remove([row.id]),
                          },
                        ]}
                      />
                    ),
                  },
                ]}
                footer={
                  <ListItemBar
                    variant="footer"
                    items={[
                      {
                        label: '备注',
                        value: row.note,
                        editable: true,
                        onChange: (note) => patch(row.id, { note }),
                      },
                    ]}
                  />
                }
              />
            ),
          }))}
        />
      </TableCard>
      <ModalForm
        contract
        visible={formState.visible}
        initial={initial}
        onClose={() => setFormState({ visible: false })}
        onSaved={(values) => {
          if (!values) return;
          const fields = {
            name: String(values.name),
            type: String(values.type),
            partyA: String(values.partyA),
            partyB: String(values.partyB),
            amount: Number(values.amount),
            signedAt: String(values.signedAt),
            owner: String(values.owner),
            note: String(values.note ?? ''),
          };
          if (edited) patch(edited.id, fields);
          else {
            setRows((all) => [
              {
                ...fields,
                id: `CT${Date.now()}`,
                status: '待签署',
                done: 0,
                total: 5,
                marked: false,
              },
              ...all,
            ]);
            clear();
          }
        }}
      />
      <DetailDrawer
        visible={Boolean(opened)}
        onClose={() => setOpenedId(undefined)}
        record={
          opened
            ? {
                id: opened.id,
                title: opened.name,
                status: status(opened),
                fields: [
                  { label: '合同类型', value: opened.type },
                  { label: '甲方', value: opened.partyA },
                  { label: '乙方', value: opened.partyB },
                  {
                    label: '合同金额',
                    value: <span className="ds-list-number">{formatAmount(opened.amount)}</span>,
                  },
                  { label: '签订日期', value: opened.signedAt },
                  { label: '负责人', value: <Person name={opened.owner} /> },
                  { label: '备注', value: opened.note },
                ],
              }
            : undefined
        }
      />
    </PageContainer>
  );
}
