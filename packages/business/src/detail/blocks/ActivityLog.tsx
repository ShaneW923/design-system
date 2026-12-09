import { useState, type CSSProperties, type ReactNode } from 'react';
import { Button, Empty, Timeline } from '@ds/react-arco';
import { QuickViews } from '../../blocks/QuickViews';
import { Person } from '../../blocks/cells/Person';

export interface ActivityItem {
  id: string;
  time: string;
  person: string;
  content: ReactNode;
  type?: 'comment' | 'change';
}

export function ActivityLog({
  items,
  groupByDate = true,
  filters,
  maxItems,
  extra,
  className,
  style,
}: {
  items: ActivityItem[];
  groupByDate?: boolean;
  filters?: boolean;
  maxItems?: number;
  extra?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const [filter, setFilter] = useState('all');
  const [all, setAll] = useState(false);
  const filtered = items.filter((item) => filter === 'all' || item.type === filter);
  const shown = maxItems && !all ? filtered.slice(0, maxItems) : filtered;
  const groups = new Map<string, ActivityItem[]>();
  shown.forEach((item) => {
    const date = groupByDate ? item.time.slice(0, 10) : '';
    groups.set(date, [...(groups.get(date) ?? []), item]);
  });
  const dateLabel = (date: string) => {
    const day = new Date(`${date}T12:00:00`);
    const weekday = ['日', '一', '二', '三', '四', '五', '六'][day.getDay()];
    return `${date.slice(5)} 星期${weekday}`;
  };
  return (
    <div className={`ds-activity-log ${className ?? ''}`} style={style}>
      {filters && (
        <QuickViews
          items={[
            { key: 'all', label: '全部' },
            { key: 'comment', label: '评论' },
            { key: 'change', label: '变更' },
          ]}
          value={filter}
          onChange={setFilter}
        />
      )}
      {extra}
      {!shown.length && <Empty description="暂无动态" />}
      {[...groups].map(([date, entries]) => (
        <section key={date}>
          {date && <div className="ds-activity-date">{dateLabel(date)}</div>}
          <Timeline>
            {entries.map((item) => (
              <Timeline.Item key={item.id} dotColor="var(--ds-color-icon-info)">
                <div className="ds-activity-entry">
                  <time className="ds-detail-muted">
                    {groupByDate ? item.time.slice(11) : item.time}
                  </time>
                  <div>
                    <Person name={item.person} />
                    <div className="ds-activity-content">{item.content}</div>
                  </div>
                </div>
              </Timeline.Item>
            ))}
          </Timeline>
        </section>
      ))}
      {maxItems && !all && filtered.length > maxItems && (
        <Button type="text" onClick={() => setAll(true)}>
          查看全部
        </Button>
      )}
    </div>
  );
}
