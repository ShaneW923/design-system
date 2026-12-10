import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button, Empty, Spin } from '@ds/react-arco';
import {
  WorkbenchCard,
  type WorkbenchState,
} from '../../workbench/blocks/WorkbenchCard';
export function DashboardCardState({
  revision,
  title,
  failFirst,
  empty,
  onClear,
  children,
  className,
  style,
}: {
  revision: string;
  title?: ReactNode;
  failFirst?: boolean;
  empty?: boolean;
  onClear?: () => void;
  children: (state: WorkbenchState, retry: () => void) => ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const failed = useRef(false),
    [retry, setRetry] = useState(0),
    [state, setState] = useState<WorkbenchState>('loading');
  useEffect(() => {
    setState('loading');
    const timer = setTimeout(() => {
      if (failFirst && !failed.current) {
        failed.current = true;
        setState('error');
      } else setState(empty ? 'empty' : 'ready');
    }, 650);
    return () => clearTimeout(timer);
  }, [revision, retry, empty, failFirst]);
  return (
    <div className={`ds-dashboard-card-state ${className ?? ''}`} style={style}>
      <Spin
        loading={state === 'loading'}
        delay={300}
        style={{ display: 'block' }}
      >
        {state === 'empty' ? (
          <WorkbenchCard title={title ?? '暂无数据'}>
            <div className="ds-wb-state">
              <Empty
                description={onClear ? '当前筛选条件下暂无数据' : '暂无数据'}
              />
              {onClear && <Button onClick={onClear}>清空筛选</Button>}
            </div>
          </WorkbenchCard>
        ) : (
          children(state === 'loading' ? 'ready' : state, () =>
            setRetry((n) => n + 1),
          )
        )}
      </Spin>
    </div>
  );
}
