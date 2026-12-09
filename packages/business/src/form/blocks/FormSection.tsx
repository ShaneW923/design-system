import type { CSSProperties, ReactNode } from 'react';
import { Alert, Card } from '@ds/react-arco';

export interface FormSectionProps {
  id?: string;
  title?: ReactNode;
  description?: ReactNode;
  notice?: string;
  columns?: 1 | 2;
  card?: boolean;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function FormSection({
  id,
  title,
  description,
  notice,
  columns,
  card = true,
  children,
  className,
  style,
}: FormSectionProps) {
  const content = (
    <>
      {notice && (
        <Alert type="info" content={notice} style={{ marginBottom: 'var(--ds-space-16)' }} />
      )}
      {columns ? (
        <div
          className={`ds-form-grid ds-form-grid-${columns}`}
          style={{
            display: 'grid',
            gap: '0 var(--ds-space-24)',
          }}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </>
  );
  const heading = description ? (
    <>
      {title} <span className="ds-form-description">{description}</span>
    </>
  ) : (
    title
  );
  if (card) {
    return (
      <Card id={id} title={heading} bordered={false} className={className} style={style}>
        {content}
      </Card>
    );
  }
  return (
    <section id={id} className={`ds-form-section ${className ?? ''}`} style={style}>
      {title && (
        <h2 className="ds-text-title-xsmall" style={{ margin: '0 0 var(--ds-space-16)' }}>
          {heading}
        </h2>
      )}
      {content}
    </section>
  );
}
