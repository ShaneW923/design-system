import type { CSSProperties } from 'react';
import { Button } from '@ds/react-arco';
import { PersonAvatar } from '../../blocks/cells/PersonAvatar';
import { WorkbenchCard } from './WorkbenchCard';
import { MetricGroup } from './MetricGroup';
import type { MetricValueProps } from './MetricValue';
export function UserCard({
  name,
  department,
  role,
  metrics,
  onSettings,
  className,
  style,
}: {
  name: string;
  department: string;
  role: string;
  metrics: MetricValueProps[];
  onSettings?: () => void;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <WorkbenchCard className={className} style={style}>
      <div className="ds-wb-user">
        <PersonAvatar name={name} size={48} />
        <div>
          <h3 className="ds-text-title-xsmall">{name}</h3>
          <p className="ds-wb-muted">
            {department} · {role}
          </p>
        </div>
      </div>
      <MetricGroup card={false} size="small" items={metrics} />
      <Button type="text" onClick={onSettings} disabled={!onSettings}>
        个人设置
      </Button>
    </WorkbenchCard>
  );
}
