import type { CSSProperties } from 'react';
import { Empty, Progress } from '@ds/react-arco';
import { Person } from '../../blocks/cells/Person';
export interface RankItem {
  id: string;
  name: string;
  value: number;
}
export function RankList({
  items,
  unit = '项',
  avatar = true,
  className,
  style,
}: {
  items: RankItem[];
  unit?: string;
  /** 名称是人员时显示头像；项目、部门等非人员名称传 false。 */
  avatar?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const max = Math.max(1, ...items.map((item) => item.value));
  return items.length ? (
    <ol className={`ds-wb-ranks ${className ?? ''}`} style={style}>
      {items.map((item, index) => (
        <li key={item.id}>
          <span className={`ds-wb-rank ${index < 3 ? 'ds-wb-rank-top' : ''}`}>
            {index + 1}
          </span>
          <div>
            <div className="ds-wb-rank-line">
              {avatar ? (
                <Person name={item.name} />
              ) : (
                <span className="ds-wb-rank-name">{item.name}</span>
              )}
              <span className="ds-wb-number">
                {item.value.toLocaleString('zh-CN')} {unit}
              </span>
            </div>
            <Progress
              percent={Math.round((item.value / max) * 100)}
              size="small"
              showText={false}
              color="var(--ds-color-chart-categorical-1)"
              aria-label={`${item.name} ${item.value} ${unit}`}
            />
          </div>
        </li>
      ))}
    </ol>
  ) : (
    <Empty description="暂无排名" />
  );
}
