import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Descriptions } from '@ds/react-arco';
import { EmptyValue } from '../../blocks/cells/EmptyValue';

export interface InfoField {
  label: string;
  value?: ReactNode;
  span?: number;
}

export function InfoGrid({
  items,
  columns = 3,
  labelPosition = 'top',
  bordered,
  className,
  style,
}: {
  items: InfoField[];
  columns?: 1 | 2 | 3 | 4;
  labelPosition?: 'left' | 'top';
  bordered?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(columns);
  useEffect(() => {
    const update = () => {
      const narrow = window.innerWidth < 768 || (root.current?.clientWidth ?? 0) < 420;
      setCount(labelPosition === 'left' || narrow ? 1 : columns);
    };
    update();
    const observer = new ResizeObserver(update);
    if (root.current) observer.observe(root.current);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [columns, labelPosition]);
  // Descriptions 会把超出剩余列数的 span 截短，先补齐上一行以让长内容独占新行。
  const data: InfoField[] = [];
  let used = 0;
  items.forEach((item) => {
    const span = Math.max(1, Math.min(count, item.span ?? 1));
    if (used && used + span > count) {
      const previous = data[data.length - 1];
      previous.span = (previous.span ?? 1) + count - used;
      used = 0;
    }
    data.push({
      ...item,
      span,
      value:
        item.value === null || item.value === undefined || item.value === '' ? (
          <EmptyValue />
        ) : (
          item.value
        ),
    });
    used = (used + span) % count;
  });
  return (
    <div ref={root} className={className} style={style}>
      <Descriptions
        className={`ds-info-grid ds-info-${labelPosition}`}
        column={count}
        tableLayout="fixed"
        layout={labelPosition === 'top' ? 'vertical' : 'horizontal'}
        border={bordered}
        labelStyle={labelPosition === 'left' ? { width: 88 } : undefined}
        data={data}
      />
    </div>
  );
}
