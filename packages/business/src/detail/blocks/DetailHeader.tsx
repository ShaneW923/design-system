import type { CSSProperties, ReactNode } from 'react';
import { PageHeader, Steps } from '@ds/react-arco';
import { IconLeft, IconRight } from '@ds/react-arco/icon';
import { IconAction } from '../../blocks/cells/IconAction';
import { ActionBar, type DetailAction } from './ActionBar';

export interface DetailHeaderProps {
  title: ReactNode;
  size?: 'page' | 'drawer';
  status?: ReactNode;
  number?: string;
  onBack?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  navigation?: boolean;
  extra?: ReactNode;
  actions?: DetailAction[];
  meta?: { label: string; value: ReactNode }[];
  stages?: string[];
  /** 与套件 Steps 一致，从 1 开始。 */
  current?: number;
  className?: string;
  style?: CSSProperties;
}

export function DetailHeader({
  title,
  size = 'page',
  status,
  number,
  onBack,
  onPrev,
  onNext,
  navigation,
  extra,
  actions,
  meta,
  stages,
  current = 1,
  className,
  style,
}: DetailHeaderProps) {
  return (
    <header
      className={`ds-detail-header ds-detail-header-${size} ${className ?? ''}`}
      style={style}
    >
      <PageHeader
        backIcon={onBack ? true : false}
        onBack={onBack}
        title={
          <div className="ds-detail-title">
            <span className={size === 'page' ? 'ds-text-title-large' : 'ds-text-title-xsmall'}>
              {title}
            </span>
            {status}
            {number && <span className="ds-detail-muted">{number}</span>}
            {(navigation || onPrev || onNext) && (
              <span className="ds-detail-navigation">
                <IconAction
                  label="上一条"
                  icon={<IconLeft />}
                  onClick={onPrev}
                  disabled={!onPrev}
                />
                <IconAction
                  label="下一条"
                  icon={<IconRight />}
                  onClick={onNext}
                  disabled={!onNext}
                />
              </span>
            )}
          </div>
        }
        extra={
          extra || actions?.length ? (
            <div className="ds-detail-header-extra">
              {extra}
              {actions?.length ? <ActionBar actions={actions} /> : null}
            </div>
          ) : null
        }
      />
      {meta?.length ? (
        <dl className="ds-detail-meta">
          {meta.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {stages?.length ? (
        <div className="ds-detail-stages" tabIndex={0} aria-label="项目阶段，可横向滚动">
          <Steps type="arrow" size="small" current={current}>
            {stages.map((stage) => (
              <Steps.Step key={stage} title={stage} />
            ))}
          </Steps>
        </div>
      ) : null}
    </header>
  );
}
