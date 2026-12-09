import type { CSSProperties, ReactNode } from 'react';
export interface CompositeListColumn {
  key: string;
  title?: ReactNode;
  width?: string | number;
  align?: 'left' | 'center' | 'right';
  render: ReactNode | (() => ReactNode);
}
export function CompositeListItem({
  header,
  columns,
  footer,
  columnTitles,
  selected,
  className,
  style,
}: {
  header?: ReactNode;
  columns: CompositeListColumn[];
  footer?: ReactNode;
  columnTitles?: boolean | ReactNode[];
  selected?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const grid = {
    gridTemplateColumns: columns
      .map((column) =>
        typeof column.width === 'number' ? `${column.width}px` : (column.width ?? 'minmax(0, 1fr)'),
      )
      .join(' '),
  };
  const title = (column: CompositeListColumn, index: number) =>
    Array.isArray(columnTitles) ? columnTitles[index] : column.title;
  return (
    <article
      className={`ds-composite-item ${className ?? ''}`}
      style={style}
      data-selected={selected || undefined}
    >
      {header}
      {columnTitles && (
        <div className="ds-composite-heading" style={grid}>
          {columns.map((column, index) => (
            <div key={column.key} style={{ textAlign: column.align }}>
              {title(column, index)}
            </div>
          ))}
        </div>
      )}
      <div className="ds-composite-columns" style={grid}>
        {columns.map((column, index) => (
          <div key={column.key} className="ds-composite-cell" style={{ textAlign: column.align }}>
            {title(column, index) && (
              <div className="ds-composite-mobile-label">{title(column, index)}</div>
            )}
            {typeof column.render === 'function' ? column.render() : column.render}
          </div>
        ))}
      </div>
      {footer}
    </article>
  );
}
