import { useState } from 'react';
import {
  ActionBar,
  ActivityLog,
  ApprovalFlow,
  CommentInput,
  CommentList,
  DetailDrawer,
  DetailHeader,
  DetailState,
  InfoGrid,
  InfoSection,
  Person,
  type DetailComment,
  type DetailLoadState,
} from '@ds/business';
import { Button, Message, Tag } from '@ds/react-arco';
import {
  projectActivities,
  projectStages,
} from '../../../../../packages/business/src/detail/projectData';

export const detailFields = [
  { label: '项目名称', value: '协作平台建设项目' },
  { label: '负责人', value: <Person name="林一" /> },
  { label: '合同金额', value: '¥128,000.00' },
  { label: '计划完成', value: '2026-12-31' },
  { label: '项目说明', value: '统一项目协作流程，完善成员分工和阶段交付安排。' },
  { label: '补充材料', value: '' },
];
const action = (label: string) => () => {
  Message.info(`${label}（演示）`);
};
export const demoActions = [
  { key: 'copy', label: '复制链接', onClick: action('复制链接') },
  { key: 'edit', label: '编辑', onClick: action('编辑') },
  { key: 'share', label: '分享', onClick: action('分享') },
  { key: 'delete', label: '删除项目', danger: true, onClick: action('删除项目') },
  { key: 'advance', label: '推进阶段', primary: true, onClick: action('推进阶段') },
];
export function HeaderExamples() {
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <DetailHeader
        title="协作平台建设项目"
        number="P202612001"
        status={<Tag color="arcoblue">进行中</Tag>}
        onBack={action('返回')}
        navigation
        onNext={action('下一条')}
        actions={demoActions}
        meta={detailFields.slice(1, 5)}
        stages={projectStages}
        current={3}
      />
      <DetailHeader
        size="drawer"
        title="阶段评审"
        status={<Tag color="green">已完成</Tag>}
        navigation
        onPrev={action('上一条')}
        extra={
          <Button size="small" onClick={action('分享')}>
            分享
          </Button>
        }
        stages={[...projectStages, '复盘归档', '移交维护', '持续跟进']}
        current={5}
      />
    </div>
  );
}
export function InfoExamples() {
  return (
    <>
      <InfoSection
        title="项目信息"
        collapsible
        extra={
          <Button type="text" size="mini">
            编辑
          </Button>
        }
      >
        <InfoGrid items={detailFields} />
        <InfoSection title="协作信息" level={2} collapsible>
          <InfoGrid labelPosition="left" items={detailFields.slice(1, 4)} />
        </InfoSection>
      </InfoSection>
      <InfoSection title="带边框的信息排列">
        <InfoGrid
          bordered
          columns={2}
          labelPosition="top"
          items={[
            ...detailFields.slice(0, 4),
            { label: '项目说明', value: detailFields[4].value, span: 2 },
          ]}
        />
      </InfoSection>
      <InfoSection title="四列信息排列">
        <InfoGrid columns={4} items={detailFields.slice(0, 4)} />
      </InfoSection>
    </>
  );
}
export function ActivityExample() {
  return <ActivityLog items={projectActivities} filters maxItems={2} />;
}
export function ApprovalExample() {
  return (
    <ApprovalFlow
      cc={['林一', '王四']}
      nodes={[
        { id: '1', person: '林一', status: '已提交', time: '12-09 09:00' },
        {
          id: '2',
          person: '陈二',
          status: '已通过',
          time: '12-09 10:00',
          opinion: '交接安排已确认。',
        },
        {
          id: '3',
          person: '周三',
          status: '已驳回',
          time: '12-09 11:00',
          opinion: '请补充费用说明后再提交。',
        },
        { id: '4', person: '王四', status: '审批中' },
        { id: '5', person: '林一', status: '待审批' },
      ]}
    />
  );
}
export function CommentExample() {
  const [items, setItems] = useState<DetailComment[]>([
    {
      id: 'initial',
      person: '林一',
      role: '负责人',
      time: '2026-12-09 10:30',
      content: '阶段安排已更新。\n请成员确认交付时间。',
    },
  ]);
  return (
    <>
      <CommentList
        items={items}
        currentUser="林一"
        onDelete={(id) => setItems((all) => all.filter((item) => item.id !== id))}
      />
      <CommentInput
        phrases={['收到', '已确认', '辛苦了']}
        onPublish={(content) => {
          setItems((all) => [
            ...all,
            {
              id: String(Date.now()),
              person: '林一',
              content,
              time: new Date().toLocaleString('sv-SE').slice(0, 16),
            },
          ]);
        }}
      />
    </>
  );
}
export function ActionsExample() {
  return <ActionBar actions={demoActions} />;
}
export function DetailStatesExample() {
  const [state, setState] = useState<DetailLoadState>('error');
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Button onClick={() => setState('loading')}>加载状态</Button>
        <Button onClick={() => setState('empty')}>空状态</Button>
        <Button onClick={() => setState('error')}>错误状态</Button>
        <Button onClick={() => setState('ready')}>恢复详情</Button>
      </div>
      <DetailState state={state} onRetry={() => setState('ready')}>
        <InfoGrid items={detailFields} />
      </DetailState>
    </>
  );
}
export function DrawerTry({
  layout = 'single',
  inDoc,
}: {
  layout?: 'single' | 'split' | 'aside';
  inDoc?: boolean;
}) {
  const [index, setIndex] = useState<number | null>(inDoc ? null : 0);
  const records = ['协作平台建设项目', '项目流程优化', '成员培训项目'];
  return (
    <div style={{ padding: inDoc ? 0 : 24 }}>
      <Button onClick={() => setIndex(0)}>打开抽屉详情</Button>
      <DetailDrawer
        layout={layout}
        visible={index !== null}
        record={
          index !== null
            ? {
                kind: 'project',
                id: `P20261200${index + 1}`,
                title: records[index],
                status: <Tag color="arcoblue">进行中</Tag>,
                fields: detailFields.map((field) =>
                  field.label === '项目名称' ? { ...field, value: records[index] } : field,
                ),
              }
            : undefined
        }
        onClose={() => setIndex(null)}
        onPrev={index !== null && index > 0 ? () => setIndex(index - 1) : undefined}
        onNext={
          index !== null && index < records.length - 1 ? () => setIndex(index + 1) : undefined
        }
        actions={demoActions}
      />
    </div>
  );
}
