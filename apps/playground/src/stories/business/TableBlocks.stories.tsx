import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  PageContainer,
  TableToolbar,
  QuickViews,
  QuickFilterBar,
  StatusDot,
  Person,
  PersonGroup,
  IconAction,
  EmptyValue,
} from '@ds/business';
import { Button, Card, Select, Space, Table } from '@ds/react-arco';
import { IconStar } from '@ds/react-arco/icon';
import type { TableDensity } from '@ds/spec';
import { Demo, DocPage } from '../../components/DocPage';
import {
  RecordExample,
  GridExample,
  SwitchExample,
  ColumnExample,
  TaskExample,
  DragExample,
  DragStateExample,
} from './ViewBlockExamples';
export default { title: '业务组件/表格/区块' } satisfies Meta;
function ToolbarDemo() {
  const [density, setDensity] = useState<TableDensity>('default');
  const [hidden, setHidden] = useState<string[]>([]);
  const [keys, setKeys] = useState<(string | number)[]>([]);
  const columns = [
    { title: '名称', dataIndex: 'name' },
    { title: '负责人', dataIndex: 'owner' },
  ];
  return (
    <>
      <TableToolbar
        left="项目列表"
        selectedCount={keys.length}
        onClearSelection={() => setKeys([])}
        batchActions={
          <Button size="small" onClick={() => setKeys([])}>
            完成批量操作
          </Button>
        }
        density={density}
        onDensityChange={setDensity}
        columns={columns.map((c) => ({ key: c.dataIndex, title: c.title }))}
        hiddenColumns={hidden}
        onHiddenColumnsChange={setHidden}
      />
      <Table
        density={density}
        rowKey="id"
        columns={columns.filter((c) => !hidden.includes(c.dataIndex))}
        data={[
          { id: '1', name: '项目 01', owner: '林一' },
          { id: '2', name: '项目 02', owner: '陈二' },
        ]}
        pagination={false}
        rowSelection={{ selectedRowKeys: keys, onChange: setKeys }}
      />
    </>
  );
}
function ViewsDemo() {
  const [value, setValue] = useState('all');
  return (
    <QuickViews
      items={[
        { key: 'all', label: '全部' },
        { key: 'mine', label: '我负责的' },
        { key: 'active', label: '进行中' },
        { key: 'done', label: '已完成' },
        { key: 'star', label: '已星标' },
      ]}
      value={value}
      onChange={setValue}
    />
  );
}
function FilterDemo() {
  const [keyword, setKeyword] = useState('');
  const [status, setStatus] = useState<string>();
  return (
    <QuickFilterBar
      count={status ? 1 : 0}
      keyword={keyword}
      onSearch={setKeyword}
      panel={
        <Select
          aria-label="面板状态"
          placeholder="状态"
          allowClear
          value={status}
          onChange={setStatus}
          options={['进行中', '已完成']}
          style={{ width: 160 }}
        />
      }
    >
      <Select
        aria-label="快捷状态"
        placeholder="状态：全部"
        allowClear
        value={status}
        onChange={setStatus}
        options={['进行中', '已完成']}
        style={{ width: 160 }}
      />
    </QuickFilterBar>
  );
}
export const Page: StoryObj = {
  name: '区块',
  render: () => (
    <DocPage
      title="区块"
      desc="页面容器、筛选与工具栏可独立组合，单元格使用统一的人、状态和空值展示。"
      usage={[
        '选择后工具栏显示批量操作；取消选择恢复常规内容。',
        '密度与列设置作用于当前表格。',
        '筛选面板默认用浮层展开，保留表格上下文。',
      ]}
    >
      <Demo title="页面容器">
        <PageContainer title="项目管理" primaryAction={<Button type="primary">新建项目</Button>}>
          <Card bordered={false}>内容区</Card>
        </PageContainer>
      </Demo>
      <Demo title="表格工具栏">
        <ToolbarDemo />
      </Demo>
      <Demo title="快捷视图">
        <ViewsDemo />
      </Demo>
      <Demo title="快捷筛选">
        <FilterDemo />
      </Demo>
      <Demo title="状态点">
        <StatusDot status="success" text="已完成" />
      </Demo>
      <Demo title="负责人">
        <Person name="林一" />
      </Demo>
      <Demo title="成员组">
        <PersonGroup names={['林一', '陈二', '周三', '王四', '李五']} />
      </Demo>
      <Demo title="图标操作">
        <IconAction label="星标" icon={<IconStar />} />
      </Demo>
      <Demo title="空值">
        <Space>
          截止时间
          <EmptyValue />
        </Space>
      </Demo>
      <Demo id="record-card" title="记录卡片">
        <RecordExample />
      </Demo>
      <Demo id="card-grid" title="卡片网格">
        <GridExample />
      </Demo>
      <Demo id="view-switch" title="视图切换">
        <SwitchExample />
      </Demo>
      <Demo id="kanban-column" title="看板空列">
        <ColumnExample />
      </Demo>
      <Demo id="task-card" title="任务卡片">
        <TaskExample />
      </Demo>
      <Demo id="kanban-drag" title="看板移动">
        <DragExample />
      </Demo>
      <Demo id="kanban-drag-state" title="拖拽中示意">
        <DragStateExample />
      </Demo>
    </DocPage>
  ),
};
