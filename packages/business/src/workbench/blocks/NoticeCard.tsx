import { useState, type CSSProperties } from 'react';
import { Tag } from '@ds/react-arco';
import { QuickViews } from '../../blocks/QuickViews';
import { Person } from '../../blocks/cells/Person';
import { ListItem } from '../../list/blocks/ListItem';
import { ListView } from '../../list/blocks/ListView';
import { DetailDrawer } from '../../detail/DetailDrawer';
import { WorkbenchCard, type WorkbenchState } from './WorkbenchCard';
export interface NoticeItem {
  id: string;
  title: string;
  type: string;
  time: string;
  body: string;
  person: string;
  read?: boolean;
}
export function NoticeCard({
  items,
  onRead,
  state,
  onRetry,
  className,
  style,
}: {
  items: NoticeItem[];
  onRead: (id: string) => void;
  state?: WorkbenchState;
  onRetry?: () => void;
  className?: string;
  style?: CSSProperties;
}) {
  const [scope, setScope] = useState('全部');
  const [opened, setOpened] = useState<NoticeItem>();
  const filtered =
    scope === '全部' ? items : items.filter((item) => item.type === scope);
  return (
    <WorkbenchCard
      title="公告与知识"
      state={state}
      onRetry={onRetry}
      className={className}
      style={style}
    >
      <QuickViews
        value={scope}
        onChange={setScope}
        items={['全部', '公告', '通知', '文档'].map((key) => ({
          key,
          label: key,
        }))}
      />
      <ListView
        empty="暂无公告"
        items={filtered.map((item) => ({
          key: item.id,
          content: (
            <ListItem
              title={item.title}
              tags={<Tag size="small">{item.type}</Tag>}
              meta={[
                <span key="time" className="ds-wb-muted ds-wb-number">
                  {item.time}
                </span>,
              ]}
              media={
                item.read ? (
                  <span className="ds-wb-unread is-read" aria-hidden="true" />
                ) : (
                  <span className="ds-wb-unread" role="img" aria-label="未读" />
                )
              }
              onClick={() => {
                setOpened(item);
                onRead(item.id);
              }}
            />
          ),
        }))}
      />
      <DetailDrawer
        visible={Boolean(opened)}
        onClose={() => setOpened(undefined)}
        record={
          opened
            ? {
                id: opened.id,
                title: opened.title,
                fields: [
                  { label: '发布人', value: <Person name={opened.person} /> },
                  { label: '发布时间', value: opened.time },
                  {
                    label: '正文',
                    value: (
                      <div className="ds-article-body">
                        {opened.body.split('\n\n').map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                      </div>
                    ),
                  },
                ],
              }
            : undefined
        }
      />
    </WorkbenchCard>
  );
}
