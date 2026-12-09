import { useState, type CSSProperties } from 'react';
import { Descriptions, Table, type TableProps } from '@ds/react-arco';
import { PageContainer } from '../blocks/PageContainer';
import { QuickFilterBar } from '../blocks/QuickFilterBar';
import { Person } from '../blocks/cells/Person';
import { TableCard } from './TableCard';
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
