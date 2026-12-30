# 嵌套表格案例代码

完整代码共 2 个文件，入口是 `table/NestedTablePage.tsx`。用法、交互和边界数据见[嵌套表格](../usage/pattern/nested-table.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { NestedTablePage } from './examples/table/NestedTablePage';
```

## table/NestedTablePage.tsx

```tsx
import { useState, type CSSProperties } from 'react';
import { Descriptions, Table, type TableProps } from '@ds/react-arco';
import { PageContainer, Person, QuickFilterBar, TableCard } from '@ds/business';
import { makeRecords, type TableRecord } from './data';

export interface NestedTablePageProps {
  detail?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** 多行可同时展开，便于对照关联记录。 */
export function NestedTablePage({ detail = false, className, style }: NestedTablePageProps) {
  const [keyword, setKeyword] = useState('');
  const [expanded, setExpanded] = useState<(string | number)[]>(['1']);
  const columns: TableProps<TableRecord>['columns'] = [
    {
      title: '名称',
      dataIndex: 'name',
      width: 300,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 150,
    },
    {
      title: '负责人',
      dataIndex: 'owner',
      width: 180,
      render: (value) => <Person name={value} />,
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      width: 180,
    },
  ];
  const childColumns: TableProps<TableRecord>['columns'] = [
    {
      title: '关联任务',
      dataIndex: 'name',
      width: 240,
    },
    {
      title: '负责人',
      dataIndex: 'owner',
      width: 180,
      render: (value) => <Person name={value} />,
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      width: 180,
    },
  ];

  function renderDetails(record: TableRecord) {
    if (detail) {
      return (
        <Descriptions
          column={1}
          layout="vertical"
          data={[
            { label: '名称', value: record.name },
            { label: '负责人', value: <Person name={record.owner} /> },
            { label: '说明', value: '用于查看关联记录的补充信息' },
          ]}
        />
      );
    }
    const children = makeRecords(3).map((child, index) => ({
      ...child,
      id: `${record.id}-${child.id}`,
      name: `${record.name} · 任务 ${index + 1}`,
    }));
    return (
      <Table
        rowKey="id"
        pagination={false}
        scroll={{ x: 700 }}
        columns={childColumns}
        data={children}
      />
    );
  }

  return (
    <PageContainer title="关联项目" className={className} style={style}>
      <TableCard>
        <QuickFilterBar keyword={keyword} onSearch={setKeyword} />
        <Table<TableRecord>
          rowKey="id"
          data={makeRecords(27).filter((record) => record.name.includes(keyword))}
          columns={columns}
          scroll={{ x: 900 }}
          expandedRowKeys={expanded}
          onExpandedRowsChange={setExpanded}
          expandedRowRender={renderDetails}
        />
      </TableCard>
    </PageContainer>
  );
}
```

## table/data.ts

```ts
export interface TableRecord {
  id: string;
  name: string;
  status: string;
  owner: string;
  members: string[];
  createdAt: string;
  due?: string;
  starred: boolean;
  children?: TableRecord[];
}

export const owners = ['林一', '陈二', '周三', '王四'];
export const statuses = ['进行中', '已完成', '未开始'];

export function makeRecords(count = 57): TableRecord[] {
  return Array.from({ length: count }, (_, index) => ({
    id: String(index + 1),
    name: `项目 ${String(index + 1).padStart(2, '0')}`,
    status: statuses[index % 3],
    owner: owners[index % 4],
    members: owners.slice(0, index % 4 + 1),
    createdAt: `2026-12-${String(index % 28 + 1).padStart(2, '0')}`,
    due: index % 2 ? '2026-12-28' : undefined,
    starred: index % 3 === 0,
  }));
}

export const treeRecords: TableRecord[] = makeRecords(8).map((record, index) => ({
  ...record,
  name: `任务组 ${index + 1}`,
  children: makeRecords(3).map((child, childIndex) => ({
    ...child,
    id: `${record.id}-${childIndex + 1}`,
    name: `任务 ${index + 1}-${childIndex + 1}`,
  })),
}));

/** 返回过滤后的行：保留命中子节点的祖先；父行自身命中时保留完整子树。 */
export function filterTree(rows: TableRecord[], match: (record: TableRecord) => boolean): TableRecord[] {
  return rows.flatMap((record) => {
    const children = record.children ? filterTree(record.children, match) : undefined;
    if (match(record)) return [record];
    return children?.length ? [{ ...record, children }] : [];
  });
}
```
