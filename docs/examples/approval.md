# 审批详情案例代码

完整代码共 3 个文件，入口是 `detail/ApprovalDetailPage.tsx`。用法、交互和边界数据见[审批详情](../usage/pattern/approval.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { ApprovalDetailPage } from './examples/detail/ApprovalDetailPage';
```

## detail/ApprovalDetailPage.tsx

```tsx
import { useMemo, useState, type CSSProperties } from 'react';
import { Button, Form, Input, Message, Modal, Tabs, Tag } from '@ds/react-arco';
import {
  ApprovalFlow,
  type ApprovalNode,
  CommentInput,
  CommentList,
  type DetailComment,
  DetailHeader,
  type DetailLoadState,
  DetailState,
  InfoGrid,
  InfoSection,
  Person,
  QuickViews,
  StickyFooter,
} from '@ds/business';
import { makeApprovals, type ApprovalRecord, approvalColors, approvalStates } from '../views/data';
import './detail.css';

export interface ApprovalDetailPageProps {
  initial?: ApprovalRecord[];
  state?: DetailLoadState;
  onRetry?: () => void;
  className?: string;
  style?: CSSProperties;
}
export function ApprovalDetailPage({
  initial,
  state = 'ready',
  onRetry,
  className,
  style,
}: ApprovalDetailPageProps) {
  const [records, setRecords] = useState(() => initial ?? makeApprovals(12));
  const [selected, setSelected] = useState<string | undefined>(
    () =>
      (
        (initial ?? makeApprovals(12)).find((item) => item.status === '审批中') ??
        (initial ?? makeApprovals(12))[0]
      )?.id,
  );
  const [view, setView] = useState('all');
  const [search, setSearch] = useState('');
  const [rejectId, setRejectId] = useState<string>();
  const [form] = Form.useForm();
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [opinions, setOpinions] = useState<Record<string, string>>({});
  const [comments, setComments] = useState<Record<string, DetailComment[]>>({});
  const [processed, setProcessed] = useState<string[]>(() =>
    (initial ?? makeApprovals(12))
      .filter((item) => item.status === '已通过' || item.status === '已驳回')
      .map((item) => item.id),
  );
  const pending = (item: ApprovalRecord) => item.status === '审批中';
  const filtered = useMemo(
    () =>
      records.filter(
        (item) =>
          (view === 'all' || (view === 'pending' ? pending(item) : processed.includes(item.id))) &&
          `${item.title}${item.owner}${item.id}`
            .toLowerCase()
            .includes(search.trim().toLowerCase()),
      ),
    [records, view, search, processed],
  );
  const active = filtered.find((item) => item.id === selected);
  const select = (id: string) => setSelected(id);
  const process = (id: string, status: string, opinion?: string) => {
    const index = filtered.findIndex((item) => item.id === id);
    const next = [...filtered.slice(index + 1), ...filtered.slice(0, index)].find(
      (item) => item.id !== id && pending(item),
    );
    setRecords((items) => items.map((item) => (item.id === id ? { ...item, status } : item)));
    setProcessed((items) => [...items, id]);
    setOpinions((items) => ({ ...items, [id]: opinion ?? '同意申请' }));
    setSelected(next?.id ?? (view === 'pending' ? undefined : id));
    Message.success(status === '已通过' ? '已同意' : '已驳回');
  };
  const nodes: ApprovalNode[] = active
    ? [
        {
          id: 'submit',
          person: active.owner,
          status: '已提交',
          time: `2026-${active.processedAt}`,
        },
        {
          id: 'review',
          person: '林一',
          status: active.status === '待提交' ? '待审批' : (active.status as ApprovalNode['status']),
          time: pending(active) ? undefined : `2026-${active.processedAt}`,
          opinion: opinions[active.id],
        },
        ...(pending(active) ? [{ id: 'next', person: '周三', status: '待审批' as const }] : []),
      ]
    : [];
  return (
    <div className={`ds-approval-page ${className ?? ''}`} style={style}>
      <DetailState state={state} onRetry={onRetry}>
        <aside className="ds-approval-list" aria-label="审批列表">
          <div className="ds-approval-filter ds-part-tabs-wrap">
            <h1 className="ds-text-title-xsmall">审批事项</h1>
            <QuickViews
              className="ds-approval-views"
              value={view}
              onChange={(key) => {
                setView(key);
              }}
              items={[
                { key: 'all', label: '全部' },
                { key: 'pending', label: '待我审批' },
                { key: 'done', label: '我已审批' },
              ]}
            />
            <Input.Search
              value={search}
              onChange={setSearch}
              allowClear
              placeholder="搜索审批"
              aria-label="搜索审批"
            />
          </div>
          {!filtered.length && (
            <div className="ds-detail-state">
              <p>{search ? '没有找到匹配的审批' : '暂无审批事项'}</p>
              {search && <Button onClick={() => setSearch('')}>清空搜索</Button>}
            </div>
          )}
          <div role="list">
            {filtered.map((item) => (
              <div key={item.id} role="listitem">
                <button
                  className="ds-approval-list-item"
                  type="button"
                  onClick={() => select(item.id)}
                  aria-pressed={active?.id === item.id}
                >
                  <span className="ds-detail-row">
                    <span>
                      <Tag size="small">{item.type}</Tag> {item.title}
                    </span>
                    <Tag size="small" color={approvalColors[approvalStates.indexOf(item.status)]}>
                      {item.status}
                    </Tag>
                  </span>
                  <span className="ds-detail-row ds-detail-muted">
                    <Person name={item.owner} />
                    <time>{item.processedAt}</time>
                  </span>
                </button>
              </div>
            ))}
          </div>
        </aside>
        <main className="ds-approval-detail">
          {active ? (
            <>
              <DetailHeader
                title={active.title}
                size="drawer"
                number={active.id}
                status={
                  <Tag color={approvalColors[approvalStates.indexOf(active.status)]}>
                    {active.status}
                  </Tag>
                }
                meta={[
                  { label: '申请人', value: <Person name={active.owner} /> },
                  { label: '申请类型', value: active.type },
                  { label: '申请时间', value: `2026-${active.processedAt}` },
                ]}
              />
              <div className="ds-approval-content ds-part-tabs-gap">
                <Tabs key={active.id} defaultActiveTab="info">
                  <Tabs.TabPane key="info" title="审批详情">
                    <InfoSection title="申请信息">
                      <InfoGrid items={active.fields} columns={2} />
                    </InfoSection>
                    <InfoSection title="审批流程">
                      <ApprovalFlow nodes={nodes} cc={['陈二', '王四']} />
                    </InfoSection>
                  </Tabs.TabPane>
                  <Tabs.TabPane key="records" title="审批记录">
                    <ApprovalFlow nodes={nodes} />
                  </Tabs.TabPane>
                  <Tabs.TabPane key="comments" title="评论">
                    <CommentList
                      items={comments[active.id] ?? []}
                      currentUser="林一"
                      onDelete={(id) => {
                        setComments((all) => ({
                          ...all,
                          [active.id]: all[active.id].filter((item) => item.id !== id),
                        }));
                      }}
                    />
                    <CommentInput
                      key={active.id}
                      draft={drafts[active.id] ?? ''}
                      onDraftChange={(value) =>
                        setDrafts((all) => ({ ...all, [active.id]: value }))
                      }
                      onPublish={(content) => {
                        const comment = {
                          id: String(Date.now()),
                          person: '林一',
                          content,
                          time: new Date().toLocaleString('sv-SE').slice(0, 16),
                        };
                        setComments((all) => ({
                          ...all,
                          [active.id]: [...(all[active.id] ?? []), comment],
                        }));
                      }}
                    />
                  </Tabs.TabPane>
                </Tabs>
              </div>
              {pending(active) && (
                <StickyFooter>
                  <Button
                    onClick={() => {
                      form.resetFields();
                      setRejectId(active.id);
                    }}
                  >
                    驳回
                  </Button>
                  <Button type="primary" onClick={() => process(active.id, '已通过')}>
                    同意
                  </Button>
                </StickyFooter>
              )}
            </>
          ) : (
            <div className="ds-detail-state">选择左侧一条审批查看详情</div>
          )}
        </main>
      </DetailState>
      <Modal
        title="驳回申请"
        visible={Boolean(rejectId)}
        okText="确认驳回"
        cancelText="取消"
        okButtonProps={{ status: 'danger' }}
        onCancel={() => {
          if (!form.getFieldValue('opinion')?.trim()) return setRejectId(undefined);
          Modal.confirm({
            title: '放弃未保存的修改？',
            content: '关闭后，已填写的内容不会保存。',
            okText: '放弃修改',
            cancelText: '继续编辑',
            onOk: () => setRejectId(undefined),
          });
        }}
        onOk={async () => {
          await form.validate();
          if (rejectId) process(rejectId, '已驳回', form.getFieldValue('opinion').trim());
          setRejectId(undefined);
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            field="opinion"
            label="驳回意见"
            rules={[
              {
                required: true,
                message: '请输入驳回意见',
                validator: (value, callback) =>
                  callback(value?.trim() ? undefined : '请输入驳回意见'),
              },
            ]}
          >
            {/* 意见必填，打开即聚焦输入框；空意见无法确认，不会误操作 */}
            <Input.TextArea
              autoFocus
              placeholder="请说明驳回原因"
              maxLength={500}
              showWordLimit
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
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

## detail/detail.css

```css
.ds-detail-page {
  flex: 1;
  min-width: 0;
  background: var(--ds-color-background-secondary);
}
.ds-detail-main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  align-items: start;
  padding: var(--ds-space-24);
  gap: var(--ds-space-16);
}
.ds-detail-main > *,
.ds-detail-primary {
  min-width: 0;
}
.ds-detail-progress {
  margin: var(--ds-space-24) var(--ds-space-24) 0;
}
.ds-detail-progress .ds-detail-progress-steps {
  margin-bottom: var(--ds-space-16);
}
.ds-detail-table {
  overflow-x: auto;
}
@media (max-width: 1000px) {
  .ds-detail-main {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 767px) {
  .ds-detail-main {
    padding: var(--ds-space-16);
  }
  .ds-detail-progress {
    margin: var(--ds-space-16) var(--ds-space-16) 0;
  }
}
.ds-approval-page {
  display: flex;
  flex: 1;
  min-height: 100%;
  min-width: 0;
  align-items: stretch;
  background: var(--ds-color-background-primary);
}
.ds-approval-list {
  width: 320px;
  flex: none;
  border-right: 1px solid var(--ds-color-border-weak);
}
.ds-approval-filter {
  padding: var(--ds-space-16);
  border-bottom: 1px solid var(--ds-color-border-weak);
}
.ds-approval-filter h1 {
  margin: 0 0 var(--ds-space-16);
}
.ds-approval-filter > .ds-approval-views {
  margin-bottom: var(--ds-space-12);
}
.ds-approval-list-item {
  display: block;
  width: 100%;
  padding: var(--ds-space-16);
  border: 0;
  border-bottom: 1px solid var(--ds-color-border-weak);
  background: transparent;
  color: var(--ds-color-text-strong);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.ds-approval-list-item > span + span {
  margin-top: var(--ds-space-12);
}
.ds-approval-list-item:hover {
  background: var(--ds-color-fill-secondary-hover);
}
.ds-approval-list-item[aria-pressed='true'] {
  background: var(--ds-color-fill-selected);
}
.ds-approval-list-item:focus-visible {
  outline: 2px solid var(--ds-color-border-focus);
  outline-offset: -2px;
}
.ds-approval-detail {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.ds-approval-content {
  padding: var(--ds-space-24);
  flex: 1;
}
@media (max-width: 767px) {
  .ds-approval-page {
    flex-direction: column;
  }
  .ds-approval-list {
    width: 100%;
    border-right: 0;
  }
  .ds-approval-list > [role='list'] {
    max-height: 280px;
    overflow-y: auto;
  }
  .ds-approval-content {
    padding: var(--ds-space-16);
  }
}

.ds-approval-list,
.ds-approval-list-item {
  box-sizing: border-box;
}
.ds-approval-page {
  height: 100dvh;
  min-height: 0;
  flex: none;
}
.ds-approval-list {
  overflow-y: auto;
}
.ds-approval-detail {
  min-height: 0;
}
.ds-approval-content {
  overflow-y: auto;
}
.ds-approval-detail > div:last-child {
  flex-shrink: 0;
}
@media (max-width: 767px) {
  .ds-approval-page {
    height: auto;
    min-height: 100%;
  }
  .ds-approval-list {
    overflow: visible;
  }
  .ds-approval-content {
    overflow: visible;
  }
}
```
