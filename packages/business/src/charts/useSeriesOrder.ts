import { useRef } from 'react';
/** 保留系列首次出现的顺序，筛选、排序和范围变化不重新分配颜色。 */
export function useSeriesOrder(names: string[]) {
  const order = useRef<string[]>([]);
  names.forEach((name) => {
    if (!order.current.includes(name)) order.current.push(name);
  });
  return order.current;
}
