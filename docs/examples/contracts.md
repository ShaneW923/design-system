# 组合列表案例代码

完整代码共 10 个文件，入口是 `list/CompositeListPage.tsx`。用法、交互和边界数据见[组合列表](../usage/pattern/contracts.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { CompositeListPage } from './examples/list/CompositeListPage';
```

## list/CompositeListPage.tsx

```tsx
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Button, Checkbox, Message, Modal, Progress, Select, Tag } from '@ds/react-arco';
import { IconStar, IconStarFill } from '@ds/react-arco/icon';
import {
  CompositeListItem,
  DetailDrawer,
  IconAction,
  ListActions,
  ListItem,
  ListItemBar,
  ListView,
  PageContainer,
  Person,
  QuickFilterBar,
  QuickViews,
  StatusDot,
  TableCard,
  TableToolbar,
} from '@ds/business';
import { ContractForm } from './ListForms';
import {
  contractStates,
  contractTypes,
  formatAmount,
  makeContracts,
  type ContractRecord,
} from './data';
import { useListQuery } from './useListQuery';
import './list.css';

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
      <ContractForm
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
        currentUser="林一"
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
```

## list/ListForms.tsx

```tsx
/** 合同和公告示例的弹窗表单。 */
import { FormSection, ModalForm } from '@ds/business';
import type { ExampleFormProps } from '../form/exampleForms';
import { saveCustomer } from '../form/fields';
import { ArticleFields } from './ArticleFields';
import { ContractFields } from './ContractFields';

export function ContractForm(props: ExampleFormProps) {
  return (
    <ModalForm {...props} title={props.initial?.id ? '编辑合同' : '新建合同'} onSubmit={saveCustomer}>
      <FormSection card={false}>
        <ContractFields />
      </FormSection>
    </ModalForm>
  );
}

export function ArticleForm(props: ExampleFormProps) {
  return (
    <ModalForm
      {...props}
      title="发布公告"
      submitText="发布"
      successText="已发布"
      errorText="发布失败，请稍后重试"
      onSubmit={saveCustomer}
    >
      <FormSection card={false}>
        <ArticleFields />
      </FormSection>
    </ModalForm>
  );
}
```

## list/data.ts

```ts
export const contractStates = ['待签署', '履约中', '已完成'];
export const contractTypes = ['服务合同', '协作合同', '采购合同'];
export const listPeople = ['林一', '陈二', '周三', '王四'];
export interface ContractRecord {
  id: string;
  name: string;
  type: string;
  partyA: string;
  partyB: string;
  amount: number;
  signedAt: string;
  owner: string;
  note: string;
  status: string;
  done: number;
  total: number;
  marked: boolean;
}
export function makeContracts(count = 27): ContractRecord[] {
  const names = ['平台维护服务', '项目协作支持', '设备采购支持'];
  return Array.from({ length: count }, (_, index) => ({
    id: `CT202612${String(index + 1).padStart(3, '0')}`,
    name: `${names[index % 3]}合同 ${String(index + 1).padStart(2, '0')}`,
    type: contractTypes[index % 3],
    partyA: '协作中心',
    partyB: ['项目服务组', '技术支持组', '运营支持组'][index % 3],
    amount: 12800.5 + index * 2400,
    signedAt: `2026-12-${String((index % 9) + 1).padStart(2, '0')}`,
    owner: listPeople[index % 4],
    note: index % 2 ? '按阶段确认交付，完成后统一归档。' : '请在签署前核对双方信息。',
    status: contractStates[index % 3],
    done: index % 3 === 2 ? 5 : index % 3 === 1 ? 3 : 0,
    total: 5,
    marked: false,
  }));
}
export const formatAmount = (amount: number) =>
  `¥${amount.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
export const articleTypes = ['公告', '制度', '经验分享'];
export interface ArticleRecord {
  id: string;
  title: string;
  type: string;
  body: string;
  summary: string;
  owner: string;
  time: string;
  image?: string;
  views: number;
  likes: number;
  favorites: number;
  comments: number;
  liked: boolean;
  favorited: boolean;
}
export function makeArticles(count = 23): ArticleRecord[] {
  const titles = [
    '本月项目协作与交付安排',
    '文档归档和版本管理规范',
    '如何组织一次有效的阶段评审',
  ];
  const paragraphs = [
    '为便于成员及时了解项目安排，本次集中整理了近期需要关注的协作' +
    '事项、交付节点和资料要求。请结合当前任务核对进度，并在需要支' +
    '持时联系负责人。',
    '第一步，确认本阶段的目标和分工。每个任务应写明负责人、计划完' +
    '成时间与交付内容，相关资料放在统一目录中，便于后续查阅。',
    '第二步，在阶段评审前同步进展与风险。对尚未解决的问题补充背景' +
    '、影响范围与需要协助的事项，避免遗漏关键信息。',
    '第三步，完成验收后整理结论与经验。保留关键决定和版本记录，让' +
    '后续协作可以沿用已确认的流程。',
  ];
  return Array.from({ length: count }, (_, index) => ({
    id: `DOC${1001 + index}`,
    title: `${titles[index % 3]}${index > 2 ? ` · ${index + 1}` : ''}`,
    type: articleTypes[index % 3],
    body: paragraphs.join('\n\n'),
    summary: paragraphs[0],
    owner: listPeople[index % 4],
    time: `2026-12-${String(9 - (index % 9)).padStart(2, '0')} 10:30`,
    image: index % 3 === 2 ? undefined : ['collaboration', 'documents'][index % 2],
    views: 1260 - index * 31,
    likes: 12 + index,
    favorites: 4 + (index % 5),
    comments: index % 6,
    liked: false,
    favorited: false,
  }));
}
```

## list/useListQuery.ts

```ts
import { useEffect, useState } from 'react';
export interface ListQuery {
  keyword: string;
  scope: string;
  type: string;
  page: number;
}
export function useListQuery(prefix: string, syncUrl: boolean) {
  const read = (): ListQuery => {
    const query = new URLSearchParams(syncUrl ? window.location.search : '');
    const page = Number(query.get(`${prefix}page`));
    return {
      keyword: query.get(`${prefix}q`) ?? '',
      scope: query.get(`${prefix}scope`) ?? 'all',
      type: query.get(`${prefix}type`) ?? '',
      page: Number.isInteger(page) && page > 0 ? page : 1,
    };
  };
  const [query, setQuery] = useState(read);
  const [selected, setSelected] = useState<string[]>([]);
  useEffect(() => {
    if (!syncUrl) return;
    const url = new URL(window.location.href);
    Object.entries({
      q: query.keyword,
      scope: query.scope === 'all' ? '' : query.scope,
      type: query.type,
      page: query.page === 1 ? '' : String(query.page),
    }).forEach(([key, value]) => {
      if (value) url.searchParams.set(`${prefix}${key}`, value);
      else url.searchParams.delete(`${prefix}${key}`);
    });
    window.history.replaceState(null, '', url);
  }, [query, prefix, syncUrl]);
  useEffect(() => {
    if (!syncUrl) return;
    const pop = () => {
      setQuery(read());
      setSelected([]);
    };
    window.addEventListener('popstate', pop);
    return () => window.removeEventListener('popstate', pop);
  }, [prefix, syncUrl]);
  const update = (patch: Partial<ListQuery>, filter = true) => {
    setQuery((current) => ({ ...current, ...patch, ...(filter ? { page: 1 } : {}) }));
    if (filter) setSelected([]);
  };
  const clear = () => update({ keyword: '', scope: 'all', type: '' });
  return { query, update, clear, selected, setSelected };
}
```

## list/list.css

```css
.ds-list-page {
  color: var(--ds-color-text-strong);
}
.ds-list-page .ds-list-spin {
  width: 100%;
}
.ds-list-page .ds-list-bar-field > span {
  max-width: 100%;
}
.ds-article-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: var(--ds-space-16);
  align-items: start;
}
.ds-article-layout > *,
.ds-article-sidebar {
  min-width: 0;
}
.ds-article-sidebar {
  display: grid;
  gap: var(--ds-space-16);
}
.ds-article-sidebar h2 {
  margin: 0 0 var(--ds-space-12);
}
.ds-article-sidebar .ds-list-item {
  padding: var(--ds-space-12) 0;
}
.ds-list-rank {
  width: 20px;
  flex: none;
  color: var(--ds-color-text-medium);
}
@media (max-width: 1000px) {
  .ds-article-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 767px) {
  .ds-list-page {
    padding: var(--ds-space-16) !important;
  }
}
```

## form/exampleForms.tsx

```tsx
/** 示例页面用的几张弹窗表单：给 ModalForm 传入各自的字段。 */
import { Form, Input, Select } from '@ds/react-arco';
import type { Customer } from '../list-page/mock';
import {
  editableRowsError,
  EditableTable,
  FormSection,
  ModalForm,
  type ModalFormProps,
} from '@ds/business';
import { BasicFields, memberColumns, saveCustomer } from './fields';

export type ExampleFormProps<T extends object = Record<string, any>> = Omit<
  ModalFormProps<T>,
  'title' | 'children' | 'onSubmit'
>;
const people = ['林一', '陈二', '周三', '王四'];

export function CustomerForm(props: ExampleFormProps<Customer>) {
  return (
    <ModalForm<Customer>
      {...props}
      title={props.initial?.id ? '编辑客户' : '新建客户'}
      onSubmit={(values) => saveCustomer({ ...values })}
    >
      <FormSection card={false}>
        <BasicFields selfName={props.initial?.name} />
      </FormSection>
    </ModalForm>
  );
}

export function ProjectForm(props: ExampleFormProps) {
  return (
    <ModalForm {...props} title={props.initial?.id ? '编辑项目' : '新建项目'} onSubmit={saveCustomer}>
      <FormSection card={false}>
        <Form.Item
          field="name"
          label="项目名称"
          rules={[{ required: true, message: '请输入项目名称' }]}
        >
          <Input placeholder="请输入项目名称" maxLength={80} />
        </Form.Item>
        <Form.Item
          field="owner"
          label="负责人"
          rules={[{ required: true, message: '请选择负责人' }]}
        >
          <Select options={[...new Set([props.initial?.owner ?? people[0], ...people])]} />
        </Form.Item>
      </FormSection>
    </ModalForm>
  );
}

/** 含成员表格的项目表单，用宽抽屉 */
export function ProjectMembersForm(props: ExampleFormProps) {
  return (
    <ModalForm {...props} drawer wide title="新建项目" onSubmit={saveCustomer}>
      <FormSection
        title="项目信息"
        card={false}
        notice="含表格的表单使用宽抽屉，便于录入关联成员。"
      >
        <Form.Item
          label="项目名称"
          field="name"
          rules={[{ required: true, message: '请输入项目名称' }]}
        >
          <Input placeholder="请输入项目名称" />
        </Form.Item>
        <Form.Item label="负责人" field="owner">
          <Select placeholder="请选择负责人" options={['林一', '陈二']} />
        </Form.Item>
      </FormSection>
      <FormSection title="成员" card={false}>
        <Form.Item
          field="members"
          validateTrigger="onCheck"
          rules={[
            {
              validator: (value, callback) =>
                callback(editableRowsError(value, memberColumns, '成员')),
            },
          ]}
        >
          <EditableTable name="成员" columns={memberColumns} />
        </Form.Item>
      </FormSection>
    </ModalForm>
  );
}

export function TaskForm(props: ExampleFormProps) {
  return (
    <ModalForm {...props} title="新建任务" onSubmit={saveCustomer}>
      <FormSection card={false}>
        <Form.Item
          field="name"
          label="任务名称"
          rules={[{ required: true, message: '请输入任务名称' }]}
        >
          <Input placeholder="请输入任务名称" maxLength={80} />
        </Form.Item>
        <Form.Item
          field="taskStatus"
          label="状态"
          rules={[{ required: true, message: '请选择状态' }]}
        >
          <Select
            placeholder="请选择状态"
            options={[
              { value: 'todo', label: '未开始' },
              { value: 'doing', label: '进行中' },
              { value: 'done', label: '已完成' },
              { value: 'overdue', label: '已延期' },
            ]}
          />
        </Form.Item>
        <Form.Item
          field="owner"
          label="负责人"
          rules={[{ required: true, message: '请选择负责人' }]}
        >
          <Select placeholder="请选择负责人" options={people} />
        </Form.Item>
        <Form.Item field="description" label="说明">
          <Input.TextArea placeholder="请输入说明" maxLength={200} />
        </Form.Item>
      </FormSection>
    </ModalForm>
  );
}
```

## form/fields.tsx

```tsx
/**
 * 示例对象「客户」的表单字段。复制模板后替换成业务字段。
 * 占位符与必填提示均用「请输入 / 请选择 + 字段名」。
 */
import { Form, Input, InputNumber, Select } from '@ds/react-arco';
import { type EditableColumn } from '@ds/business';
import { makeCustomers, ownerOptions, sourceOptions, typeOptions } from '../list-page/mock';

const existingNames = new Set(makeCustomers(137).map((c) => c.name));

/** 模拟远程校验：名称是否已存在（规则：需要请求接口的校验在失焦时触发） */
export function checkNameExists(name: string, selfName?: string): Promise<boolean> {
  return new Promise((r) => setTimeout(() => r(existingNames.has(name) && name !== selfName), 300));
}

export const nameRules = (selfName?: string) => [
  { required: true, message: '请输入客户名称' },
  { maxLength: 50 },
  {
    validateTrigger: 'onBlur',
    validator: async (value: string | undefined, cb: (msg?: string) => void) => {
      if (value && (await checkNameExists(value, selfName))) return cb('客户名称已存在');
      cb();
    },
  },
];

/** 成员表格的列 */
export const memberColumns: EditableColumn[] = [
  { key: 'name', title: '姓名' },
  { key: 'role', title: '角色' },
];

/** 弹窗表单用的少量字段（≤ 8 个） */
export function BasicFields({ selfName }: { selfName?: string }) {
  return (
    <>
      <Form.Item label="客户名称" field="name" rules={nameRules(selfName)}>
        <Input placeholder="请输入客户名称" />
      </Form.Item>
      <Form.Item
        label="客户类型"
        field="type"
        rules={[{ required: true, message: '请选择客户类型' }]}
      >
        <Select placeholder="请选择客户类型" options={typeOptions} />
      </Form.Item>
      <Form.Item label="负责人" field="owner" rules={[{ required: true, message: '请选择负责人' }]}>
        <Select placeholder="请选择负责人" options={ownerOptions} showSearch />
      </Form.Item>
      <Form.Item label="客户来源" field="source">
        <Select placeholder="请选择客户来源" options={sourceOptions} allowClear />
      </Form.Item>
      <Form.Item label="合同金额" field="amount" rules={[{ type: 'number', min: 0 }]}>
        <InputNumber
          placeholder="请输入合同金额"
          prefix="¥"
          precision={2}
          style={{ width: '100%' }}
        />
      </Form.Item>
    </>
  );
}

/** 模拟保存接口：名称里含「失败」时返回字段错误，含「超时」时返回全局错误 */
export function saveCustomer(values: Record<string, unknown>): Promise<void> {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      const name = String(values.name ?? '');
      if (name.includes('超时')) reject(new Error('网络超时'));
      else resolve();
    }, 600),
  );
}
```

## list/ArticleFields.tsx

```tsx
import { Form, Input, Select } from '@ds/react-arco';
import { articleTypes } from './data';
export function ArticleFields() {
  return (
    <>
      <Form.Item field="name" label="标题" rules={[{ required: true, message: '请输入标题' }]}>
        <Input placeholder="请输入标题" maxLength={80} />
      </Form.Item>
      <Form.Item
        field="category"
        label="分类"
        initialValue="公告"
        rules={[{ required: true, message: '请选择分类' }]}
      >
        <Select options={articleTypes} />
      </Form.Item>
      <Form.Item field="body" label="正文" rules={[{ required: true, message: '请输入正文' }]}>
        <Input.TextArea
          placeholder="请输入正文"
          maxLength={5000}
          showWordLimit
          autoSize={{ minRows: 6, maxRows: 12 }}
        />
      </Form.Item>
    </>
  );
}
```

## list/ContractFields.tsx

```tsx
import { DatePicker, Form, Input, InputNumber, Select } from '@ds/react-arco';
import { contractTypes, listPeople } from './data';
export interface ContractValues {
  partyA: string;
  partyB: string;
  signedAt: string;
  note: string;
}
export function ContractFields() {
  return (
    <>
      <Form.Item
        field="name"
        label="合同名称"
        rules={[{ required: true, message: '请输入合同名称' }]}
      >
        <Input placeholder="请输入合同名称" maxLength={80} />
      </Form.Item>
      <Form.Item
        field="type"
        label="合同类型"
        rules={[{ required: true, message: '请选择合同类型' }]}
      >
        <Select placeholder="请选择合同类型" options={contractTypes} />
      </Form.Item>
      <Form.Item field="partyA" label="甲方" rules={[{ required: true, message: '请输入甲方' }]}>
        <Input placeholder="请输入甲方" maxLength={80} />
      </Form.Item>
      <Form.Item field="partyB" label="乙方" rules={[{ required: true, message: '请输入乙方' }]}>
        <Input placeholder="请输入乙方" maxLength={80} />
      </Form.Item>
      <Form.Item
        field="amount"
        label="合同金额"
        rules={[{ required: true, message: '请输入合同金额' }]}
      >
        <InputNumber placeholder="请输入合同金额" min={0} precision={2} style={{ width: '100%' }} />
      </Form.Item>
      <Form.Item
        field="signedAt"
        label="签订日期"
        rules={[{ required: true, message: '请选择签订日期' }]}
      >
        <DatePicker format="YYYY-MM-DD" style={{ width: '100%' }} />
      </Form.Item>
      <Form.Item field="owner" label="负责人" rules={[{ required: true, message: '请选择负责人' }]}>
        <Select placeholder="请选择负责人" options={listPeople} />
      </Form.Item>
      <Form.Item field="note" label="备注">
        <Input.TextArea placeholder="请输入备注" maxLength={500} showWordLimit />
      </Form.Item>
    </>
  );
}
```

## list-page/mock.ts

```ts
import { type ListQuery } from '@ds/business';

/**
 * 示例数据与模拟接口，接入时换成业务接口。
 * 示例对象是「客户」，只为让页面看起来真实；字段、状态都是示例，不是规范。
 */
export type Status = 'active' | 'done' | 'error' | 'pending';

export interface Customer {
  id: string;
  name: string;
  status: Status;
  type: string;
  owner: string;
  amount: number;
  source: string;
  createdAt: string;
}

export const statusMeta: Record<Status, { label: string; color: string }> = {
  active: { label: '进行中', color: 'arcoblue' },
  done: { label: '已完成', color: 'green' },
  error: { label: '异常', color: 'red' },
  pending: { label: '待处理', color: 'orange' },
};

export const typeOptions = ['企业客户', '个人客户', '渠道客户'];
export const ownerOptions = ['张三', '李四', '王五', '赵六', '钱七'];
export const sourceOptions = ['官网', '展会', '转介绍', '电话'];

const companies = ['星河', '远航', '云帆', '青松', '海岳', '明德', '启航', '北辰', '长风', '致远'];
const suffix = ['科技有限公司', '贸易有限公司', '信息技术有限公司', '咨询有限公司'];
const statuses: Status[] = ['active', 'done', 'error', 'pending'];

function pad(n: number) {
  return String(n).padStart(2, '0');
}

/** 固定种子生成，刷新页面数据不变 */
export function makeCustomers(n: number): Customer[] {
  return Array.from({ length: n }, (_, i) => {
    const day = 1 + (i % 27);
    return {
      id: `C${String(10001 + i)}`,
      name: `${companies[i % companies.length]}${suffix[(i * 7) % suffix.length]}`,
      status: statuses[(i * 5) % statuses.length],
      type: typeOptions[i % typeOptions.length],
      owner: ownerOptions[(i * 3) % ownerOptions.length],
      amount: ((i * 7919) % 500000) + (i % 3 === 0 ? 0.5 : 0),
      source: sourceOptions[(i * 11) % sourceOptions.length],
      createdAt: `2026-${pad(1 + (i % 11))}-${pad(day)} ${pad(8 + (i % 10))}:${pad((i * 13) % 60)}`,
    };
  });
}

/** 模拟后端分页查询：400ms 延迟 */
export function fetchCustomers(
  all: Customer[],
  { page, pageSize, keyword, status, filters }: ListQuery,
): Promise<{ list: Customer[]; total: number }> {
  const { type, owner, source, createdFrom, createdTo } = filters;
  const rows = all.filter(
    (c) =>
      (!status || c.status === status) &&
      (!keyword || c.name.includes(keyword) || c.id.includes(keyword)) &&
      (!type || c.type === type) &&
      (!owner || c.owner === owner) &&
      (!source || c.source === source) &&
      (!createdFrom || c.createdAt.slice(0, 10) >= createdFrom) &&
      (!createdTo || c.createdAt.slice(0, 10) <= createdTo),
  );
  const list = rows.slice((page - 1) * pageSize, page * pageSize);
  return new Promise((resolve) => setTimeout(() => resolve({ list, total: rows.length }), 400));
}
```
