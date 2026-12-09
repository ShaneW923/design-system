import { useEffect, useState, type CSSProperties } from 'react';
import { Button, Empty, Tag } from '@ds/react-arco';
import { PageContainer } from '../blocks/PageContainer';
import { TableCard } from '../table/TableCard';
import { QuickViews } from '../blocks/QuickViews';
import { QuickFilterBar } from '../blocks/QuickFilterBar';
import { Person } from '../blocks/cells/Person';
import { DetailDrawer } from '../detail/DetailDrawer';
import { ModalForm } from '../form/ModalForm';
import { ListView } from './blocks/ListView';
import { ListItem } from './blocks/ListItem';
import { ArticleListItem } from './blocks/ArticleListItem';
import { articleTypes, makeArticles, type ArticleRecord } from './data';
import { useListQuery } from './useListQuery';
export interface ArticleListPageProps {
  empty?: boolean;
  loading?: boolean;
  failFirstLoad?: boolean;
  syncUrl?: boolean;
  className?: string;
  style?: CSSProperties;
}
export function ArticleListPage({
  empty,
  loading,
  failFirstLoad,
  syncUrl = true,
  className,
  style,
}: ArticleListPageProps) {
  const [rows, setRows] = useState(() => makeArticles(empty ? 0 : 23));
  const { query, update, clear } = useListQuery('articles_', syncUrl);
  const [error, setError] = useState(failFirstLoad);
  const [openedId, setOpenedId] = useState<string>();
  const [publishing, setPublishing] = useState(false);
  const matching = rows.filter((row) => `${row.title}${row.body}`.includes(query.keyword.trim()));
  const filtered = matching.filter((row) => query.scope === 'all' || row.type === query.scope);
  const maxPage = Math.max(1, Math.ceil(filtered.length / 10));
  const page = Math.min(query.page, maxPage);
  const pageRows = filtered.slice((page - 1) * 10, page * 10);
  const opened = rows.find((row) => row.id === openedId);
  useEffect(() => {
    if (query.page > maxPage) update({ page: maxPage }, false);
  }, [maxPage, query.page]);
  const toggle = (id: string, key: 'liked' | 'favorited', counter: 'likes' | 'favorites') => {
    setRows((all) =>
      all.map((row) =>
        row.id === id
          ? { ...row, [key]: !row[key], [counter]: row[counter] + (row[key] ? -1 : 1) }
          : row,
      ),
    );
  };
  return (
    <PageContainer
      title="公告与知识"
      className={`ds-list-page ${className ?? ''}`}
      style={style}
      primaryAction={
        <Button type="primary" onClick={() => setPublishing(true)}>
          发布公告
        </Button>
      }
    >
      <div className="ds-article-layout">
        <TableCard style={{ borderRadius: 'var(--ds-radius-8)' }}>
          <QuickViews
            value={query.scope}
            onChange={(scope) => update({ scope })}
            items={[
              { key: 'all', label: `全部 ${matching.length}` },
              ...articleTypes.map((scope) => ({
                key: scope,
                label: `${scope} ${matching.filter((row) => row.type === scope).length}`,
              })),
            ]}
          />
          <QuickFilterBar keyword={query.keyword} onSearch={(keyword) => update({ keyword })} />
          <ListView
            loading={loading}
            error={error}
            onRetry={() => setError(false)}
            empty={
              query.keyword || query.scope !== 'all' ? (
                <>
                  <p>没有找到匹配的文档</p>
                  <Button onClick={clear}>清空搜索</Button>
                </>
              ) : (
                '还没有文档，先发布一篇公告'
              )
            }
            pagination={{
              current: page,
              total: filtered.length,
              pageSize: 10,
              onChange: (next) => update({ page: next }, false),
            }}
            items={pageRows.map((row) => ({
              key: row.id,
              content: (
                <ArticleListItem
                  title={row.title}
                  tags={
                    <Tag size="small" color={row.type === '公告' ? 'arcoblue' : 'gray'}>
                      {row.type}
                    </Tag>
                  }
                  description={row.summary}
                  person={row.owner}
                  time={row.time}
                  media={row.image ? { key: row.image, alt: `${row.type}配图` } : undefined}
                  onClick={() => setOpenedId(row.id)}
                  likes={row.likes}
                  liked={row.liked}
                  onLike={() => toggle(row.id, 'liked', 'likes')}
                  favorites={row.favorites}
                  favorited={row.favorited}
                  onFavorite={() => toggle(row.id, 'favorited', 'favorites')}
                  comments={row.comments}
                  onComment={() => setOpenedId(row.id)}
                />
              ),
            }))}
          />
        </TableCard>
        <aside className="ds-article-sidebar">
          <TableCard style={{ borderRadius: 'var(--ds-radius-8)' }}>
            <h2 className="ds-text-title-xsmall">热门文档</h2>
            <ListView
              items={[...rows]
                .sort((a, b) => b.views - a.views)
                .slice(0, 3)
                .map((row, index) => ({
                  key: row.id,
                  content: (
                    <ListItem
                      title={row.title}
                      onClick={() => setOpenedId(row.id)}
                      media={<span className="ds-list-rank ds-list-number">{index + 1}</span>}
                      meta={[
                        <span className="ds-list-number" key="views">
                          {row.views} 次阅读
                        </span>,
                      ]}
                    />
                  ),
                }))}
            />
          </TableCard>
          <TableCard style={{ borderRadius: 'var(--ds-radius-8)' }}>
            <h2 className="ds-text-title-xsmall">我的收藏</h2>
            {rows.some((row) => row.favorited) ? (
              <ListView
                items={rows
                  .filter((row) => row.favorited)
                  .map((row) => ({
                    key: row.id,
                    content: <ListItem title={row.title} onClick={() => setOpenedId(row.id)} />,
                  }))}
              />
            ) : (
              <Empty description="还没有收藏，点击文档下方的收藏按钮添加" />
            )}
          </TableCard>
        </aside>
      </div>
      <ModalForm
        article
        visible={publishing}
        onClose={() => setPublishing(false)}
        onSaved={(values) => {
          if (!values) return;
          const body = String(values.body ?? '');
          setRows((all) => [
            {
              id: `DOC${Date.now()}`,
              title: String(values.name),
              type: String(values.category),
              body,
              summary: body.split('\n')[0],
              owner: '林一',
              time: new Date().toLocaleString('sv-SE').slice(0, 16),
              views: 0,
              likes: 0,
              favorites: 0,
              comments: 0,
              liked: false,
              favorited: false,
            },
            ...all,
          ]);
          clear();
        }}
      />
      <DetailDrawer
        visible={Boolean(opened)}
        onClose={() => setOpenedId(undefined)}
        record={
          opened
            ? {
                id: opened.id,
                title: opened.title,
                status: <Tag size="small">{opened.type}</Tag>,
                fields: [
                  { label: '作者', value: <Person name={opened.owner} /> },
                  { label: '发布时间', value: opened.time },
                  {
                    label: '正文',
                    value: (
                      <div className="ds-text-body-medium ds-article-body">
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
    </PageContainer>
  );
}
