import { useMemo, useState, type CSSProperties } from 'react';
import { Alert, Link, List, Message, Steps, Table, Tabs, Tag } from '@ds/react-arco';
import { IconCheck, IconInfoCircleFill } from '@ds/react-arco/icon';
import { ModalForm } from '../form/ModalForm';
import { TableCard } from '../table/TableCard';
import { Person } from '../blocks/cells/Person';
import type { Customer } from '../list-page/mock';
import { DetailHeader } from './blocks/DetailHeader';
import { ProjectInfo } from './blocks/ProjectInfo';
import { ActivityDiscussion } from './blocks/ActivityDiscussion';
import { DetailState, type DetailLoadState } from './blocks/DetailState';
import { projectActivities, projectMembers, projectStages } from './projectData';

export interface DetailPageProps {
  /** 兼容原有入口；不传时使用中性项目示例。 */
  customer?: Customer;
  onBack?: () => void;
  variant?: 'default' | 'progress';
  state?: DetailLoadState;
  onRetry?: () => void;
  className?: string;
  style?: CSSProperties;
}
export function DetailPage(props: DetailPageProps) {
  return <DetailPageContent key={props.customer?.id ?? 'project'} {...props} />;
}
function DetailPageContent({
  customer,
  onBack = () => Message.info('返回列表'),
  variant = 'default',
  state = 'ready',
  onRetry,
  className,
  style,
}: DetailPageProps) {
  const [title, setTitle] = useState(customer?.name ?? '协作平台建设项目');
  const [stage, setStage] = useState(3);
  const [editing, setEditing] = useState(false);
  const [activities, setActivities] = useState(projectActivities);
  const [owner, setOwner] = useState(customer?.owner ?? '林一');
  const number = customer?.id ?? 'P202612001';
  const initial = useMemo(() => ({ id: number, name: title, owner }), [number, title, owner]);
  const fields = [
    { label: '项目名称', value: title },
    { label: '项目编号', value: number },
    { label: '项目类型', value: '内部协作' },
    { label: '负责人', value: <Person name={owner} /> },
    { label: '开始日期', value: '2026-12-01' },
    { label: '项目说明', value: '统一项目协作流程，完善成员分工和交付安排。', span: 3 },
  ];
  return (
    <div className={`ds-detail-page ${className ?? ''}`} style={style}>
      <DetailState state={state} onRetry={onRetry}>
        <DetailHeader
          title={title}
          number={number}
          status={
            <Tag color={stage === 5 ? 'green' : 'arcoblue'}>
              {stage === 5 ? '已结项' : '进行中'}
            </Tag>
          }
          onBack={onBack}
          actions={[
            {
              key: 'edit',
              label: '编辑',
              onClick: () => {
                setEditing(true);
              },
            },
            {
              key: 'copy',
              label: '复制链接',
              onClick: async () => {
                try {
                  await navigator.clipboard.writeText(window.location.href);
                  Message.success('已复制链接');
                } catch {
                  Message.error('复制失败，请复制浏览器地址');
                }
              },
            },
            {
              key: 'delete',
              label: '删除项目',
              danger: true,
              confirm: '删除后不可恢复，相关的成员安排和动态也会一起删除。',
              onClick: () => {
                Message.success('已删除');
                onBack();
              },
            },
            {
              key: 'advance',
              label: '推进阶段',
              primary: true,
              disabled: stage === 5,
              onClick: () => {
                setStage((value) => Math.min(5, value + 1));
                setActivities((items) => [
                  {
                    id: `stage-${Date.now()}`,
                    time: new Date().toLocaleString('sv-SE').slice(0, 16),
                    person: owner,
                    content: `推进到「${projectStages[stage]}」阶段`,
                    type: 'change',
                  },
                  ...items,
                ]);
                Message.success('已推进到下一阶段');
              },
            },
          ]}
          meta={[
            { label: '负责人', value: <Person name={owner} /> },
            { label: '项目类型', value: '内部协作' },
            {
              label: '合同金额',
              value: `¥${(customer?.amount ?? 128000).toLocaleString('zh-CN')}`,
            },
            { label: '创建时间', value: '2026-12-01' },
          ]}
          stages={variant === 'progress' ? undefined : projectStages}
          current={stage}
        />
        {variant === 'progress' && (
          <div className="ds-detail-progress">
            <Steps current={stage} size="small">
              {projectStages.map((item, index) => (
                <Steps.Step
                  key={item}
                  title={item}
                  icon={
                    index < stage - 1 ? (
                      <IconCheck style={{ color: 'var(--ds-color-text-link)' }} />
                    ) : undefined
                  }
                  description={index < stage ? `12-0${index + 1} 10:30` : '待处理'}
                />
              ))}
            </Steps>
            <Alert
              type="info"
              icon={<IconInfoCircleFill style={{ color: 'var(--ds-color-text-link)' }} />}
              content={
                stage === 5
                  ? '项目已结项，全部阶段处理完成。'
                  : `项目正在${projectStages[stage - 1]}阶段，距离计划完成还有 22 天。`
              }
            />
          </div>
        )}
        <div className="ds-detail-main">
          <TableCard className="ds-detail-primary" style={{ borderRadius: 'var(--ds-radius-8)' }}>
            <Tabs defaultActiveTab="info">
              <Tabs.TabPane key="info" title="基本信息">
                <ProjectInfo fields={fields} expenses />
              </Tabs.TabPane>
              <Tabs.TabPane key="members" title="成员">
                <div className="ds-detail-table">
                  <Table
                    rowKey="key"
                    density="compact"
                    pagination={false}
                    scroll={{ x: 480 }}
                    columns={[
                      {
                        title: '姓名',
                        dataIndex: 'name',
                        render: (name) => <Person name={name} />,
                      },
                      { title: '手机号', dataIndex: 'phone' },
                      { title: '职务', dataIndex: 'role' },
                    ]}
                    data={projectMembers}
                  />
                </div>
              </Tabs.TabPane>
              <Tabs.TabPane key="files" title="附件">
                <List
                  size="small"
                  dataSource={['项目计划.pdf', '交付清单.pdf']}
                  render={(file) => (
                    <List.Item
                      key={file}
                      actions={[
                        <Link
                          key="download"
                          onClick={() => Message.info('示例附件，接入文件服务后可下载')}
                        >
                          下载
                        </Link>,
                      ]}
                    >
                      {file}
                    </List.Item>
                  )}
                />
              </Tabs.TabPane>
            </Tabs>
          </TableCard>
          <TableCard style={{ borderRadius: 'var(--ds-radius-8)' }}>
            <h2 className="ds-text-title-xsmall" style={{ margin: '0 0 var(--ds-space-16)' }}>
              动态
            </h2>
            <ActivityDiscussion items={activities} />
          </TableCard>
        </div>
      </DetailState>
      <ModalForm
        project
        visible={editing}
        initial={initial}
        onClose={() => setEditing(false)}
        onSaved={(values) => {
          if (typeof values?.name === 'string') setTitle(values.name);
          if (typeof values?.owner === 'string') setOwner(values.owner);
        }}
      />
    </div>
  );
}
