/**
 * 列表页模板（DESIGN.md · business/list-page.md）
 *
 * 复制这个文件夹后：
 *   1. 把 mock.ts 换成业务接口（fetchCustomers → 你的查询接口）
 *   2. 改 columns、筛选条件、文案里的「客户」
 * 下面标了「规则：」的地方对应 DESIGN.md 的规定，改之前先看对应章节。
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  Avatar,
  Button,
  Card,
  Checkbox,
  DatePicker,
  Dropdown,
  Empty,
  Input,
  Link,
  Menu,
  Message,
  Modal,
  Popover,
  Select,
  Space,
  Table,
  Tabs,
  Tag,
  Tooltip,
} from '@ds/react-arco';
import { IconDelete, IconDown, IconExport, IconLineHeight, IconPlus, IconRefresh, IconSearch, IconSettings, IconUp } from '@ds/react-arco/icon';
import { paginationDefaultPageSize, tableDensities, tableDensityOrder, type TableDensity } from '@ds/spec';
import { ModalForm } from '../form/ModalForm';
import { DetailDrawer } from '../detail/DetailDrawer';
import { fetchCustomers, makeCustomers, ownerOptions, sourceOptions, statusMeta, typeOptions, type Customer, type Query, type Status } from './mock';

export interface ListPageProps {
  /** 演示用：示例数据条数；0 = 从没有过数据 */
  total?: number;
  /** 演示用：第一次加载失败 */
  failFirstLoad?: boolean;
  /** 演示用：把筛选条件和页码写进地址栏（Storybook 里可关掉） */
  syncUrl?: boolean;
}

// —— 规则：筛选条件和页码写进页面地址参数，刷新、分享链接、从详情返回时都能保留（behaviors · 列表） ——
const URL_KEYS = ['status', 'keyword', 'type', 'owner', 'source', 'createdFrom', 'createdTo', 'page', 'pageSize'] as const;

function readQuery(): Query {
  const p = new URLSearchParams(window.location.search);
  return {
    status: (p.get('status') as Status | null) ?? 'all',
    keyword: p.get('keyword') ?? '',
    type: p.get('type') ?? undefined,
    owner: p.get('owner') ?? undefined,
    source: p.get('source') ?? undefined,
    createdFrom: p.get('createdFrom') ?? undefined,
    createdTo: p.get('createdTo') ?? undefined,
    page: Number(p.get('page') ?? 1),
    pageSize: Number(p.get('pageSize') ?? paginationDefaultPageSize),
  };
}

function writeQuery(q: Query) {
  const p = new URLSearchParams(window.location.search);
  for (const k of URL_KEYS) {
    const v = q[k];
    const isDefault = v === undefined || v === '' || (k === 'status' && v === 'all') || (k === 'page' && v === 1) || (k === 'pageSize' && v === paginationDefaultPageSize);
    if (isDefault) p.delete(k);
    else p.set(k, String(v));
  }
  window.history.replaceState(null, '', `${window.location.pathname}?${p.toString()}`);
}

const emptyFilters = { keyword: '', type: undefined, owner: undefined, source: undefined, createdFrom: undefined, createdTo: undefined };

const money = (n: number) => `¥${n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function ListPage({ total = 137, failFirstLoad = false, syncUrl = true }: ListPageProps) {
  const all = useMemo(() => makeCustomers(total), [total]);
  const [query, setQuery] = useState<Query>(() => (syncUrl ? readQuery() : { status: 'all', ...emptyFilters, page: 1, pageSize: paginationDefaultPageSize }));
  // 筛选栏里正在编辑、还没点「查询」的条件
  const [draft, setDraft] = useState(() => ({ ...emptyFilters, ...pickFilters(query) }));
  const [moreOpen, setMoreOpen] = useState(Boolean(query.source || query.createdFrom));
  const [rows, setRows] = useState<Customer[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState<(string | number)[]>([]);
  const [density, setDensity] = useState<TableDensity>('default');
  const [hiddenCols, setHiddenCols] = useState<string[]>(['source']);
  // 新建 / 编辑（弹窗表单）与查看详情（抽屉）
  const [formState, setFormState] = useState<{ visible: boolean; initial?: Customer }>({ visible: false });
  const [detailIndex, setDetailIndex] = useState<number | null>(null);
  const openCreate = () => setFormState({ visible: true });
  const failNext = useRef(failFirstLoad);
  const tableTop = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const fail = failNext.current;
      failNext.current = false;
      const res = await fetchCustomers(all, query, { fail });
      setRows(res.list);
      setCount(res.total);
    } catch {
      setError(true);
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [all, query]);

  useEffect(() => {
    if (syncUrl) writeQuery(query);
    load();
  }, [query, load, syncUrl]);

  /** 规则：筛选条件变化时回到第 1 页，并清空已选（原来的选中项可能已不在结果里） */
  const applyFilters = (patch: Partial<Query>) => {
    setSelected([]);
    setQuery((q) => ({ ...q, ...patch, page: 1 }));
  };
  const search = () => applyFilters(draft);
  /** 规则：「重置」恢复默认值并立即查询 */
  const reset = () => {
    setDraft({ ...emptyFilters });
    applyFilters({ ...emptyFilters });
  };
  const hasFilters = query.status !== 'all' || Object.values(pickFilters(query)).some(Boolean);

  const removeRows = (ids: (string | number)[], title: string) =>
    Modal.confirm({
      // 规则：确认标题带对象和数量，正文写后果，按钮用具体动词（content.md · 确认弹窗）
      title,
      content: '删除后不可恢复。',
      okText: '删除',
      okButtonProps: { status: 'danger' },
      onOk: async () => {
        await new Promise((r) => setTimeout(r, 400));
        setSelected((s) => s.filter((k) => !ids.includes(k)));
        Message.success('已删除');
        load();
      },
    });

  const allColumns = [
    {
      title: '客户名称',
      dataIndex: 'name',
      ellipsis: true,
      width: 240,
      // 点名称在抽屉里查看详情，不离开列表
      render: (v: string, r: Customer) => <Link onClick={() => setDetailIndex(rows.findIndex((x) => x.id === r.id))}>{v}</Link>,
    },
    { title: '客户编号', dataIndex: 'id', width: 110 },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (s: Status) => (
        <Tag size="small" color={statusMeta[s].color}>
          {statusMeta[s].label}
        </Tag>
      ),
    },
    { title: '类型', dataIndex: 'type', width: 100 },
    { title: '来源', dataIndex: 'source', width: 90 },
    {
      title: '负责人',
      dataIndex: 'owner',
      width: 120,
      render: (o: string) => (
        <Space size={6}>
          <Avatar size={20}>{o.slice(0, 1)}</Avatar>
          {o}
        </Space>
      ),
    },
    // 规则：数字、金额右对齐，表头跟随（content.md · 格式）
    { title: '合同金额', dataIndex: 'amount', align: 'right' as const, width: 140, render: money },
    { title: '创建时间', dataIndex: 'createdAt', width: 150 },
    {
      // 规则：操作列文字按钮，最多 3 个，危险操作放最后；横向滚动时固定在右侧
      title: '操作',
      dataIndex: 'op',
      fixed: 'right' as const,
      width: 120,
      render: (_: unknown, r: Customer) => (
        <Space size={4}>
          <Button type="text" size="mini" onClick={() => setFormState({ visible: true, initial: r })}>
            编辑
          </Button>
          <Button type="text" size="mini" status="danger" onClick={() => removeRows([r.id], `删除客户「${r.name}」？`)}>
            删除
          </Button>
        </Space>
      ),
    },
  ];
  const optionalCols = allColumns.filter((c) => !['name', 'op'].includes(c.dataIndex));
  const columns = allColumns.filter((c) => !hiddenCols.includes(c.dataIndex));

  // 规则：空状态区分「从没有过数据」和「筛选后没有结果」；加载失败给「重试」（behaviors · 加载、空、错误）
  const emptyEl = error ? (
    <EmptyState text="加载失败" action={<Button size="small" onClick={load}>重试</Button>} />
  ) : hasFilters ? (
    <EmptyState
      text="没有符合条件的结果"
      action={
        <Button size="small" onClick={() => { setQuery((q) => ({ ...q, status: 'all' })); reset(); }}>
          清除筛选
        </Button>
      }
    />
  ) : (
    <EmptyState
      text="暂无客户"
      // 规则：页面标题旁已有主要按钮「新建客户」，空状态里用次要按钮，避免一屏两个主要按钮
      action={
        <Button size="small" icon={<IconPlus />} onClick={openCreate}>
          新建客户
        </Button>
      }
    />
  );

  return (
    // 规则：页面底 background.secondary，内容区内边距 24；填充式控件放在白色卡片里
    <div style={{ background: 'var(--ds-color-background-secondary)', padding: 24, flex: 1, minHeight: '100%', boxSizing: 'border-box' }}>
      {/* 页面标题 + 页面级主要操作（一个区域只放一个主要按钮） */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1 className="ds-text-title-large" style={{ margin: 0, color: 'var(--ds-color-text-ultrastrong)' }}>
          客户管理
        </h1>
        <Button type="primary" icon={<IconPlus />} onClick={openCreate}>
          新建客户
        </Button>
      </div>

      <Card bordered={false}>
        {/* 状态筛选：胶囊式标签页，条件少，改了就查（behaviors · 列表） */}
        <Tabs type="capsule" activeTab={query.status} onChange={(k) => applyFilters({ status: k as Query['status'] })} style={{ marginBottom: 16 }}>
          <Tabs.TabPane key="all" title="全部" />
          {(Object.keys(statusMeta) as Status[]).map((s) => (
            <Tabs.TabPane key={s} title={statusMeta[s].label} />
          ))}
        </Tabs>

        {/* 筛选栏：小号 28，控件间距 12；条件多，点「查询」或回车才查询；更多条件收起 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <Input
            size="small"
            allowClear
            style={{ width: 240 }}
            prefix={<IconSearch />}
            placeholder="请输入客户名称或编号"
            value={draft.keyword}
            onChange={(v) => setDraft((d) => ({ ...d, keyword: v }))}
            onPressEnter={search}
          />
          <Select size="small" allowClear style={{ width: 160 }} placeholder="请选择类型" options={typeOptions} value={draft.type} onChange={(v) => setDraft((d) => ({ ...d, type: v }))} />
          <Select size="small" allowClear style={{ width: 160 }} placeholder="请选择负责人" options={ownerOptions} value={draft.owner} onChange={(v) => setDraft((d) => ({ ...d, owner: v }))} />
          {moreOpen && (
            <>
              <Select size="small" allowClear style={{ width: 160 }} placeholder="请选择来源" options={sourceOptions} value={draft.source} onChange={(v) => setDraft((d) => ({ ...d, source: v }))} />
              <DatePicker.RangePicker
                size="small"
                style={{ width: 240 }}
                value={draft.createdFrom && draft.createdTo ? [draft.createdFrom, draft.createdTo] : undefined}
                onChange={(v) => setDraft((d) => ({ ...d, createdFrom: v?.[0], createdTo: v?.[1] }))}
              />
            </>
          )}
          <Space size={8}>
            <Button size="small" type="primary" onClick={search}>
              查询
            </Button>
            <Button size="small" onClick={reset}>
              重置
            </Button>
            <Button size="small" type="text" onClick={() => setMoreOpen((o) => !o)} icon={moreOpen ? <IconUp /> : <IconDown />}>
              {moreOpen ? '收起' : '展开'}
            </Button>
          </Space>
        </div>

        {/* 表格工具栏：批量操作勾选后才出现；不依赖选中项的操作常驻 */}
        <div ref={tableTop} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '16px 0 12px', minHeight: 28 }}>
          <Space size={12}>
            {selected.length > 0 && (
              <>
                <span className="ds-text-body-medium" style={{ color: 'var(--ds-color-text-medium)' }}>
                  已选 {selected.length} 项
                </span>
                <Button size="small" type="text" onClick={() => setSelected([])}>
                  取消选择
                </Button>
                <Button size="small" icon={<IconExport />}>
                  导出所选
                </Button>
                <Button size="small" status="danger" icon={<IconDelete />} onClick={() => removeRows(selected, `删除选中的 ${selected.length} 个客户？`)}>
                  批量删除
                </Button>
              </>
            )}
          </Space>
          <Space size={8}>
            <Button size="small" icon={<IconExport />}>
              导出全部
            </Button>
            <Tooltip content="刷新">
              <Button size="small" icon={<IconRefresh />} onClick={load} aria-label="刷新" />
            </Tooltip>
            <Dropdown
              droplist={
                <Menu selectedKeys={[density]} onClickMenuItem={(k) => setDensity(k as TableDensity)}>
                  {tableDensityOrder.map((d) => (
                    <Menu.Item key={d}>{tableDensities[d].label}</Menu.Item>
                  ))}
                </Menu>
              }
            >
              <Tooltip content="密度">
                <Button size="small" icon={<IconLineHeight />} aria-label="密度" />
              </Tooltip>
            </Dropdown>
            <Popover
              trigger="click"
              position="br"
              title="显示的列"
              content={
                <Checkbox.Group
                  direction="vertical"
                  value={optionalCols.map((c) => c.dataIndex).filter((k) => !hiddenCols.includes(k))}
                  options={optionalCols.map((c) => ({ label: c.title, value: c.dataIndex }))}
                  onChange={(shown: string[]) => setHiddenCols(optionalCols.map((c) => c.dataIndex).filter((k) => !shown.includes(k)))}
                />
              }
            >
              <Tooltip content="列设置">
                <Button size="small" icon={<IconSettings />} aria-label="列设置" />
              </Tooltip>
            </Popover>
          </Space>
        </div>

        <Table
          rowKey="id"
          density={density}
          loading={loading}
          columns={columns}
          data={rows}
          scroll={{ x: 1100 }}
          noDataElement={emptyEl}
          rowSelection={{
            type: 'checkbox',
            selectedRowKeys: selected,
            // 规则：翻页后保留已勾选的项，跨页累计
            preserveSelectedRowKeys: true,
            checkCrossPage: true,
            onChange: (keys) => setSelected(keys),
          }}
          pagination={{ current: query.page, pageSize: query.pageSize, total: count }}
          onChange={(p) => {
            setQuery((q) => ({ ...q, page: p.current ?? 1, pageSize: p.pageSize ?? q.pageSize }));
            // 规则：翻页后回到表格顶部
            tableTop.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
          }}
        />
      </Card>

      <ModalForm visible={formState.visible} initial={formState.initial} onClose={() => setFormState({ visible: false })} onSaved={load} />
      <DetailDrawer
        visible={detailIndex !== null}
        customer={detailIndex !== null ? rows[detailIndex] : undefined}
        onClose={() => setDetailIndex(null)}
        onPrev={detailIndex ? () => setDetailIndex((i) => (i ?? 1) - 1) : undefined}
        onNext={detailIndex !== null && detailIndex < rows.length - 1 ? () => setDetailIndex((i) => (i ?? 0) + 1) : undefined}
        onEdit={(c) => setFormState({ visible: true, initial: c })}
        onDelete={(c) => { setDetailIndex(null); removeRows([c.id], `删除客户「${c.name}」？`); }}
      />
    </div>
  );
}

function EmptyState({ text, action }: { text: string; action: ReactNode }) {
  return (
    <Empty
      description={
        <div style={{ display: 'grid', justifyItems: 'center', gap: 12 }}>
          <span>{text}</span>
          {action}
        </div>
      }
    />
  );
}

function pickFilters(q: Query) {
  return { keyword: q.keyword, type: q.type, owner: q.owner, source: q.source, createdFrom: q.createdFrom, createdTo: q.createdTo };
}
