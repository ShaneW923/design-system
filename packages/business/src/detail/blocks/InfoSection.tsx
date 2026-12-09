import { useId, useState, type CSSProperties, type ReactNode } from 'react';
import { IconDown, IconRight } from '@ds/react-arco/icon';
import { FormSection } from '../../form/blocks/FormSection';

export function InfoSection({
  title,
  collapsible,
  defaultExpanded = true,
  extra,
  level = 1,
  children,
  className,
  style,
}: {
  title: ReactNode;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  extra?: ReactNode;
  level?: 1 | 2;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const id = useId();
  const label = collapsible ? (
    <button
      type="button"
      className="ds-info-toggle"
      aria-expanded={expanded}
      aria-controls={id}
      onClick={() => setExpanded(!expanded)}
    >
      {expanded ? <IconDown /> : <IconRight />}
      {title}
    </button>
  ) : (
    title
  );
  return (
    <FormSection
      card={false}
      className={`ds-info-section ds-info-level-${level} ${className ?? ''}`}
      style={style}
      title={
        <span className="ds-info-heading">
          {label}
          {extra && <span>{extra}</span>}
        </span>
      }
    >
      <div id={id} hidden={!expanded}>
        {children}
      </div>
    </FormSection>
  );
}
