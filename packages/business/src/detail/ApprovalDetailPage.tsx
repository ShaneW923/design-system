import { useMemo, useState, type CSSProperties } from 'react';
import { Button, Form, Input, Message, Modal, Tabs, Tag } from '@ds/react-arco';
import { Person } from '../blocks/cells/Person';
import { QuickViews } from '../blocks/QuickViews';
import { StickyFooter } from '../form/blocks/StickyFooter';
import { makeApprovals, type ApprovalRecord, approvalColors, approvalStates } from '../views/data';
import { DetailHeader } from './blocks/DetailHeader';
import { InfoGrid } from './blocks/InfoGrid';
import { InfoSection } from './blocks/InfoSection';
import { ApprovalFlow, type ApprovalNode } from './blocks/ApprovalFlow';
import { CommentList, type DetailComment } from './blocks/CommentList';
import { CommentInput } from './blocks/CommentInput';
import { DetailState, type DetailLoadState } from './blocks/DetailState';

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
          <div className="ds-approval-filter">
            <h1 className="ds-text-title-xsmall">审批事项</h1>
            <QuickViews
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
              <div className="ds-approval-content">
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
