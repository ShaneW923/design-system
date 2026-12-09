import type { CSSProperties, ReactNode } from 'react';
import { Empty } from '@ds/react-arco';
import { PersonAvatar } from '../../blocks/cells/PersonAvatar';
import { PersonGroup } from '../../blocks/cells/PersonGroup';
import { StatusDot } from '../../blocks/cells/StatusDot';

export type ApprovalStatus = '已提交' | '已通过' | '已驳回' | '审批中' | '待审批';
export interface ApprovalNode {
  id: string;
  person: string;
  status: ApprovalStatus;
  time?: string;
  opinion?: ReactNode;
}
const statuses = {
  已提交: 'success',
  已通过: 'success',
  已驳回: 'error',
  审批中: 'processing',
  待审批: 'default',
} as const;

export function ApprovalFlow({
  nodes,
  cc,
  extra,
  className,
  style,
}: {
  nodes: ApprovalNode[];
  cc?: string[];
  extra?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`ds-approval-flow ${className ?? ''}`} style={style}>
      {!nodes.length && <Empty description="暂无审批记录" />}
      <ol>
        {nodes.map((node) => (
          <li key={node.id} aria-current={node.status === '审批中' ? 'step' : undefined}>
            <PersonAvatar name={node.person} />
            <div className="ds-approval-node">
              <div className="ds-detail-row">
                <strong>{node.person}</strong>
                {node.time && <time className="ds-detail-muted">{node.time}</time>}
              </div>
              <StatusDot status={statuses[node.status]} text={node.status} />
              {node.opinion && <blockquote>{node.opinion}</blockquote>}
            </div>
          </li>
        ))}
      </ol>
      {cc?.length ? (
        <div className="ds-approval-cc">
          <span className="ds-detail-muted">抄送</span>
          <PersonGroup names={cc} />
        </div>
      ) : null}
      {extra}
    </div>
  );
}
