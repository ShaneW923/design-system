import type { CSSProperties, ReactNode } from 'react';
export interface WorkbenchGridItem {
  key: string;
  span: 3 | 4 | 6 | 8 | 12;
  content: ReactNode;
}
export function WorkbenchGrid({
  items,
  className,
  style,
}: {
  items: WorkbenchGridItem[];
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`ds-wb-grid ${className ?? ''}`} style={style}>
      {items.map((item) => (
        <div
          key={item.key}
          className={`ds-wb-grid-item ds-wb-span-${item.span}`}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
