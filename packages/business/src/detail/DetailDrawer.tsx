import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Drawer, Tabs, Tag } from '@ds/react-arco';
import { IconClose } from '@ds/react-arco/icon';
import { IconAction } from '../blocks/cells/IconAction';
import { Person } from '../blocks/cells/Person';
import type { Customer } from '../list-page/mock';
import { activitiesOf, statusLabel } from './data';
import { DetailHeader } from './blocks/DetailHeader';
import { ActionBar, type DetailAction } from './blocks/ActionBar';
import { ActivityDiscussion } from './blocks/ActivityDiscussion';
import type { ActivityItem } from './blocks/ActivityLog';
import { ProjectInfo } from './blocks/ProjectInfo';
import { InfoGrid, type InfoField } from './blocks/InfoGrid';
import { InfoSection } from './blocks/InfoSection';
import { DetailState, type DetailLoadState } from './blocks/DetailState';
import { projectActivities, projectStages } from './projectData';

export interface DetailDrawerRecord {
  id: string;
  title: string;
  status?: ReactNode;
  fields: InfoField[];
  kind?: 'project';
  activities?: ActivityItem[];
  stages?: string[];
  current?: number;
}
export interface DetailDrawerProps {
  record?: DetailDrawerRecord;
  customer?: Customer;
  visible: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onEdit?: (c: Customer) => void;
  onDelete?: (c: Customer) => void;
  layout?: 'single' | 'split' | 'aside';
  actions?: DetailAction[];
  state?: DetailLoadState;
  onRetry?: () => void;
  extra?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function DetailDrawer({
  customer,
  visible,
  onClose,
  onPrev,
  onNext,
  onEdit,
  onDelete,
  record,
  layout = 'single',
  actions,
  state = 'ready',
  onRetry,
  extra,
  className,
  style,
}: DetailDrawerProps) {
  const [comments, setComments] = useState<Record<string, ActivityItem[]>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  // 关闭动画保留最后一条，避免抽屉内容先消失。
  const last = useRef<{ record?: DetailDrawerRecord; customer?: Customer }>();
  if (record || customer) last.current = { record, customer };
  const activeCustomer = customer ?? (!record ? last.current?.customer : undefined);
  const detail = record ?? (!customer ? last.current?.record : undefined);
  const c = activeCustomer;
  const status = c ? statusLabel(c) : undefined;
  const fields =
    detail?.fields ??
    (c
      ? [
          { label: '客户编号', value: c.id },
          { label: '客户类型', value: c.type },
          { label: '负责人', value: <Person name={c.owner} /> },
          { label: '客户来源', value: c.source },
          {
            label: '合同金额',
            value: `¥${c.amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}`,
          },
          { label: '创建时间', value: c.createdAt },
        ]
      : []);
  const id = detail?.id ?? c?.id;
  const activity =
    detail?.activities ??
    (c
      ? activitiesOf(c).map((item, index) => ({
          id: String(index),
          time: item.time,
          person: item.who,
          content: item.what,
          type: 'change' as const,
        }))
      : detail?.kind === 'project'
        ? projectActivities
        : []);
  const footerActions: DetailAction[] =
    actions ??
    (c
      ? [
          ...(onDelete
            ? [
                {
                  key: 'delete',
                  label: '删除',
                  danger: true,
                  confirm: false,
                  onClick: () => onDelete(c),
                },
              ]
            : []),
          ...(onEdit
            ? [{ key: 'edit', label: '编辑', primary: true, onClick: () => onEdit(c) }]
            : []),
        ]
      : []);
  const discussion = (
    <ActivityDiscussion
      key={id}
      items={activity}
      comments={comments[id ?? ''] ?? []}
      onCommentsChange={(next) => setComments((all) => ({ ...all, [id ?? '']: next }))}
      draft={drafts[id ?? ''] ?? ''}
      onDraftChange={(value) => setDrafts((all) => ({ ...all, [id ?? '']: value }))}
    />
  );
  const header = (
    <DetailHeader
      size="drawer"
      title={detail?.title ?? c?.name ?? '详情'}
      number={id}
      status={detail?.status ?? (status && <Tag color={status.color}>{status.label}</Tag>)}
      navigation
      onPrev={onPrev}
      onNext={onNext}
      extra={
        <>
          {extra}
          <IconAction label="关闭" icon={<IconClose />} onClick={onClose} />
        </>
      }
      meta={
        layout !== 'split'
          ? undefined
          : // 第一个字段是名称 / 编号，已在标题行出现，关键信息从第二个开始
            fields.slice(1, 4).map((field) => ({
              label: field.label,
              value: field.value,
            }))
      }
      stages={
        layout === 'single'
          ? undefined
          : (detail?.stages ?? (detail?.kind === 'project' ? projectStages : undefined))
      }
      current={detail?.current ?? 3}
    />
  );
  // 三栏时第 2～4 个字段常驻右侧属性栏，主区不再重复
  const asideFields: InfoField[] = fields.slice(1, 4);
  const mainFields =
    layout === 'aside'
      ? fields.filter((field: InfoField) => !asideFields.includes(field))
      : fields;
  const info = (
    <>
      {c ? (
        <InfoSection title="客户信息" collapsible>
          <InfoGrid items={fields} labelPosition="left" />
        </InfoSection>
      ) : detail?.kind !== 'project' ? (
        <InfoSection title="基本信息" collapsible>
          <InfoGrid items={mainFields} labelPosition={layout === 'aside' ? 'top' : 'left'} />
        </InfoSection>
      ) : (
        <ProjectInfo
          fields={mainFields}
          columns={layout === 'aside' ? 3 : 1}
          labelPosition={layout === 'aside' ? 'top' : 'left'}
          expenses={layout === 'aside'}
        />
      )}
      {layout === 'aside' && (
        <InfoSection title="评论与动态" className="ds-drawer-discussion">
          {discussion}
        </InfoSection>
      )}
    </>
  );
  // 双栏 / 三栏的动态另有位置，主区只剩信息，不套单页签的标签页
  const content = (
    <div className="ds-drawer-primary">
      {layout !== 'single' ? (
        info
      ) : (
        <Tabs key={id} defaultActiveTab="info">
          <Tabs.TabPane key="info" title="基本信息">
            {info}
          </Tabs.TabPane>
          <Tabs.TabPane key="log" title="动态">
            {discussion}
          </Tabs.TabPane>
        </Tabs>
      )}
    </div>
  );
  return (
    <Drawer
      className={`ds-detail-drawer ${className ?? ''}`}
      style={style}
      width={`min(${layout === 'single' ? 560 : 960}px, 100vw)`}
      visible={visible}
      onCancel={onClose}
      closable={false}
      title={null}
      escToExit
      footer={
        <ActionBar
          actions={
            footerActions.length
              ? footerActions
              : [{ key: 'close', label: '关闭', onClick: onClose }]
          }
        />
      }
    >
      {(layout !== 'aside' || state !== 'ready' || !id) && header}
      <DetailState state={!id && state === 'ready' ? 'empty' : state} onRetry={onRetry}>
        <div className={`ds-drawer-layout ds-drawer-layout-${layout}`}>
          {layout === 'aside' ? (
            <div className="ds-drawer-left">
              {header}
              {content}
            </div>
          ) : (
            content
          )}
          {layout === 'split' && <aside className="ds-drawer-side">{discussion}</aside>}
          {layout === 'aside' && (
            <aside className="ds-drawer-side ds-drawer-aside">
              <InfoSection title="属性">
                <InfoGrid items={asideFields} columns={1} />
              </InfoSection>
              {detail?.kind === 'project' && (
                <InfoSection title="记录信息">
                  <InfoGrid
                    items={[
                      { label: '创建人', value: <Person name="林一" /> },
                      { label: '更新时间', value: '2026-12-09 10:30' },
                    ]}
                    columns={1}
                  />
                </InfoSection>
              )}
            </aside>
          )}
        </div>
      </DetailState>
    </Drawer>
  );
}
