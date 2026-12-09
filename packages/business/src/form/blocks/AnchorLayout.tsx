import type { CSSProperties, ReactNode } from 'react';
import { Anchor } from '@ds/react-arco';

export interface AnchorLayoutProps {
  items: { id: string; title: string }[];
  scrollContainer?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function AnchorLayout({
  items,
  scrollContainer,
  children,
  className,
  style,
}: AnchorLayoutProps) {
  function select(hash: string) {
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }
  return (
    <div
      className={`ds-anchor-layout ${className ?? ''}`}
      style={{
        display: 'flex',
        gap: 'var(--ds-space-24)',
        alignItems: 'flex-start',
        ...style,
      }}
    >
      <div
        className="ds-form-anchor"
        style={{ width: 160, flex: 'none', position: 'sticky', top: 24 }}
      >
        <Anchor affix={false} lineless={false} scrollContainer={scrollContainer} onSelect={select}>
          {items.map((item) => (
            <Anchor.Link key={item.id} href={`#${item.id}`} title={item.title} />
          ))}
        </Anchor>
      </div>
      {children}
    </div>
  );
}
