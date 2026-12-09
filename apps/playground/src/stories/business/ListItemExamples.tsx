import { useState } from 'react';
import {
  ArticleListItem,
  CardGrid,
  CardListItem,
  CompositeListItem,
  InfoGrid,
  ListItem,
  ListItemBar,
  ListView,
  Person,
  RecordCard,
  StatusDot,
  ViewSwitch,
  type ViewType,
} from '@ds/business';
import { Button, Message, Table, Tag } from '@ds/react-arco';
import { IconCalendar, IconFile, IconStar } from '@ds/react-arco/icon';
const desc =
  '整理项目阶段安排、协作要求和交付资料，帮助成员快速了解当前进展。更多背景与完整操作说明可在详情中查看。';
const notify = (message: string) => () => {
  Message.info(message);
};
const tags = (
  <>
    <Tag size="small" color="arcoblue">
      协作
    </Tag>
    <Tag size="small" color="green">
      已更新
    </Tag>
  </>
);
export function ListItemMatrix() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
        gap: 16,
      }}
    >
      {(['small', 'large'] as const).flatMap((size) =>
        (['inline', 'below', 'bottom'] as const).flatMap((position) =>
          ['description', 'rating', 'fields', 'meta', 'dates'].map((kind, index) => (
            <div
              key={`${size}-${position}-${kind}`}
              style={{ border: '1px solid var(--ds-color-border-weak)', borderRadius: 8 }}
            >
              <ListItem
                title={`${size === 'small' ? '小图' : '大图'} · ${['说明', '评分', '字段', '短信息', '日期'][index]}`}
                media={{
                  key: index % 2 ? 'documents' : 'collaboration',
                  shape: index % 2 ? 'circle' : 'square',
                }}
                size={size}
                tags={tags}
                tagsPosition={position}
                onClick={notify('已查看内容（演示）')}
                description={kind === 'description' ? desc : undefined}
                rating={kind === 'rating' ? 4.5 : undefined}
                fields={
                  kind === 'fields'
                    ? [
                        { label: '负责人', value: '林一' },
                        { label: '项目组', value: '协作支持组' },
                      ]
                    : undefined
                }
                meta={
                  kind === 'meta'
                    ? [
                        <span key="a">
                          <IconFile /> 3 份资料
                        </span>,
                        <span key="b">
                          <IconCalendar /> 本周更新
                        </span>,
                      ]
                    : undefined
                }
                dateRange={
                  kind === 'dates'
                    ? { start: '2026-12-01', end: '2026-12-31', description: '本阶段安排' }
                    : undefined
                }
              />
            </div>
          )),
        ),
      )}
    </div>
  );
}
export function ListStateExample() {
  const [selected, setSelected] = useState<string[]>([]);
  const [state, setState] = useState('ready');
  const [count, setCount] = useState(0);
  return (
    <>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        {['ready', 'loading', 'empty', 'error'].map((value, index) => (
          <Button key={value} onClick={() => setState(value)}>
            {['恢复列表', '加载状态', '空状态', '错误状态'][index]}
          </Button>
        ))}
        <span>
          已打开 {count} 次 · 已选 {selected.length} 项
        </span>
      </div>
      <ListView
        selectable
        selectedKeys={selected}
        onSelectionChange={setSelected}
        loading={state === 'loading'}
        error={state === 'error'}
        onRetry={() => setState('ready')}
        header={<div style={{ padding: 16 }}>项目资料</div>}
        footer={<div style={{ padding: 16 }}>支持键盘浏览</div>}
        items={
          state === 'empty'
            ? []
            : [
                {
                  key: 'sample-1',
                  content: (
                    <ListItem
                      title="点击或按 Enter 查看"
                      media={{ key: 'missing' }}
                      selected={selected.includes('sample-1')}
                      description={desc}
                      onClick={() => setCount((value) => value + 1)}
                    />
                  ),
                },
                {
                  key: 'sample-2',
                  content: (
                    <ListItem
                      title="没有图片时不占位"
                      href="#item-states"
                      description="标题也可以是链接。"
                    />
                  ),
                },
                {
                  key: 'sample-3',
                  disabled: true,
                  content: (
                    <ListItem
                      title="暂不可操作的记录"
                      disabled
                      media={{ key: 'documents' }}
                      onClick={() => setCount((value) => value + 1)}
                      description="禁用项不响应操作。"
                    />
                  ),
                },
              ]
        }
      />
    </>
  );
}
export function BarExamples() {
  const [note, setNote] = useState('请在评审前确认资料版本。');
  const [marked, setMarked] = useState(false);
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <ListItemBar
        tags={<Tag size="small">服务合同</Tag>}
        items={[
          { label: '编号', value: 'CT202612001', copyable: true },
          { label: '签订时间', value: '2026-12-09' },
          { value: <Person name="林一" /> },
        ]}
        extra={
          <Button
            type="text"
            size="small"
            aria-pressed={marked}
            icon={<IconStar />}
            onClick={() => setMarked(!marked)}
          >
            标记
          </Button>
        }
      />
      <ListItemBar
        variant="footer"
        items={[{ label: '备注', value: note, editable: true, onChange: setNote }]}
      />
      <ListItemBar
        title="处理阶段"
        stages={['草拟', '复核', '签署', '履约', '验收', '归档', '复盘']}
        current={3}
        onDetail={notify('查看详情（演示）')}
      />
    </div>
  );
}
export function CompositeExample({ titles = true }: { titles?: boolean }) {
  return (
    <CompositeListItem
      columnTitles={titles}
      header={
        <ListItemBar
          tags={<Tag size="small">协作合同</Tag>}
          items={[{ label: '编号', value: 'CT202612001', copyable: true }]}
        />
      }
      columns={[
        {
          key: 'main',
          title: '合同信息',
          width: 'minmax(0, 3fr)',
          render: (
            <ListItem
              title="平台维护服务合同"
              media={{ key: 'collaboration' }}
              fields={[
                { label: '甲方', value: '协作中心' },
                { label: '乙方', value: '项目服务组' },
              ]}
            />
          ),
        },
        {
          key: 'amount',
          title: '合同金额',
          align: 'right',
          render: <span className="ds-list-number">¥12,800.50</span>,
        },
        { key: 'state', title: '状态', render: <StatusDot text="履约中" /> },
        {
          key: 'actions',
          title: '操作',
          render: (
            <Button type="text" size="small" onClick={notify('查看合同（演示）')}>
              查看
            </Button>
          ),
        },
      ]}
      footer={
        <ListItemBar
          variant="footer"
          items={[{ label: '备注', value: '按阶段确认交付，完成后统一归档。', editable: true }]}
        />
      }
    />
  );
}
export function CardExamples() {
  return (
    <div style={{ background: 'var(--ds-color-background-secondary)', padding: 16 }}>
      <CardListItem
        title="项目协作支持"
        media={{ key: 'collaboration' }}
        tags={tags}
        fields={[
          { label: '负责人', value: <Person name="林一" /> },
          { label: '计划完成', value: '2026-12-31' },
          { label: '说明', value: desc, span: 3 },
        ]}
        links={[
          { label: '项目详情', onClick: notify('查看项目（演示）') },
          { label: '协作文档', onClick: notify('查看文档（演示）') },
        ]}
        actions={[
          { key: 'share', label: '分享', onClick: notify('分享（演示）') },
          { key: 'archive', label: '归档', onClick: notify('归档（演示）') },
          { key: 'open', label: '查看项目', primary: true, onClick: notify('查看项目（演示）') },
        ]}
      />
      <CardListItem
        title="阶段概览"
        media={{ key: 'missing' }}
        metrics={[
          { label: '本月访问', value: '12,800', unit: '次', trend: 12.5 },
          { label: '待办数量', value: '24', unit: '项', trend: -6.2 },
        ]}
      />
      <CardListItem title="成员安排" tags={<Tag size="small">本周</Tag>}>
        <Table
          density="compact"
          rowKey="key"
          pagination={false}
          scroll={{ x: 400 }}
          columns={[
            { title: '成员', dataIndex: 'name', render: (name) => <Person name={name} /> },
            { title: '任务', dataIndex: 'task' },
            { title: '计划完成', dataIndex: 'date' },
          ]}
          data={[
            { key: '1', name: '林一', task: '阶段评审', date: '2026-12-12' },
            { key: '2', name: '陈二', task: '资料归档', date: '2026-12-15' },
          ]}
        />
      </CardListItem>
    </div>
  );
}
export function ArticleExample({ image = true }: { image?: boolean }) {
  const [liked, setLiked] = useState(false);
  const [favorite, setFavorite] = useState(false);
  return (
    <ArticleListItem
      title="如何组织一次有效的阶段评审"
      tags={<Tag size="small">经验分享</Tag>}
      description={desc}
      person="林一"
      time="2026-12-09 10:30"
      media={image ? { key: 'planning' } : undefined}
      onClick={notify('查看文章（演示）')}
      likes={12 + Number(liked)}
      liked={liked}
      onLike={() => setLiked(!liked)}
      favorites={4 + Number(favorite)}
      favorited={favorite}
      onFavorite={() => setFavorite(!favorite)}
      comments={3}
      onComment={notify('查看评论（演示）')}
    />
  );
}
export function ExistingGridExample() {
  const [view, setView] = useState<ViewType>('list');
  const fields = [
    { label: '负责人', value: '林一' },
    { label: '计划完成', value: '2026-12-31' },
  ];
  return (
    <>
      <ViewSwitch views={['list', 'card']} value={view} onChange={setView} />
      <div style={{ marginTop: 16 }}>
        {view === 'list' ? (
          <ListItem title="阶段评审" fields={fields} />
        ) : (
          <CardGrid>
            {[1, 2].map((id) => (
              <RecordCard key={id} title={`阶段评审 ${id}`} fields={fields} person="林一" />
            ))}
          </CardGrid>
        )}
      </div>
    </>
  );
}
