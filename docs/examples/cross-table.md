# 交叉表格案例代码

完整代码共 1 个文件，入口是 `table/CrossTablePage.tsx`。用法、交互和边界数据见[交叉表格](../usage/pattern/cross-table.md)。

案例不在安装包里，字段和数据都是示例。使用时按下面的路径复制到同一个目录（例如 `src/examples/`），再换成自己的字段和接口，用不到的部分删掉。

```tsx
import { CrossTablePage } from './examples/table/CrossTablePage';
```

## table/CrossTablePage.tsx

```tsx
import { useState, type CSSProperties } from 'react';
import { Space, Table, type TableProps } from '@ds/react-arco';
import { IconArrowUp, IconArrowDown } from '@ds/react-arco/icon';
import { PageContainer, QuickFilterBar, TableCard } from '@ds/business';

interface CrossRecord {
  id: string;
  group: string;
  name: string;
  a: number;
  b: number;
  c: number;
  d: number;
}

const records: CrossRecord[] = Array.from({ length: 8 }, (_, index) => ({
  id: String(index),
  group: index < 4 ? '一组' : '二组',
  name: `项目 ${index + 1}`,
  a: 40 + index,
  b: 35 + index * 2,
  c: 20 + index * 3,
  d: 25 + index,
}));
const numeric: CSSProperties = {
  fontFamily: 'var(--ds-font-family-numeric)',
  fontVariantNumeric: 'tabular-nums',
};

export function CrossTablePage({ className, style }: {
  className?: string;
  style?: CSSProperties;
}) {
  const [keyword, setKeyword] = useState('');
  const data = records.filter((record) => record.name.includes(keyword));

  function groupSpan(record: CrossRecord, index: number) {
    if (index > 0 && data[index - 1].group === record.group) return { rowSpan: 0 };
    return { rowSpan: data.filter((item) => item.group === record.group).length };
  }

  function value(number: number) {
    return <span style={numeric}>{number.toFixed(1)}</span>;
  }

  function total(record: CrossRecord) {
    return record.a + record.b + record.c + record.d;
  }

  function renderDelta(_: unknown, record: CrossRecord) {
    const rising = record.a - record.b >= 0;
    return (
      <span
        style={{
          ...numeric,
          color: rising ? 'var(--ds-color-text-success)' : 'var(--ds-color-text-error)',
        }}
      >
        <Space size={4}>
          {Math.abs(record.a - record.b).toFixed(1)}
          {rising ? <IconArrowUp /> : <IconArrowDown />}
        </Space>
      </span>
    );
  }

  const columns: TableProps<CrossRecord>['columns'] = [
    {
      title: '分组',
      dataIndex: 'group',
      width: 100,
      render: (text, record, index) => ({ children: text, props: groupSpan(record, index) }),
    },
    {
      title: '名称',
      dataIndex: 'name',
      width: 140,
    },
    {
      title: '本期',
      children: [
        {
          title: 'A 组',
          dataIndex: 'a',
          align: 'right',
          width: 150,
          render: value,
        },
        {
          title: 'B 组',
          dataIndex: 'b',
          align: 'right',
          width: 150,
          render: value,
        },
        {
          title: '差值（A-B）',
          dataIndex: 'delta',
          align: 'right',
          width: 170,
          render: renderDelta,
        },
      ],
    },
    {
      title: '上期',
      children: [
        {
          title: 'A 组',
          dataIndex: 'c',
          align: 'right',
          width: 150,
          render: value,
        },
        {
          title: 'B 组',
          dataIndex: 'd',
          align: 'right',
          width: 150,
          render: value,
        },
      ],
    },
    {
      title: '合计',
      dataIndex: 'sum',
      align: 'right',
      width: 150,
      render: (_, record) => <span style={{ ...numeric, fontWeight: 600 }}>{total(record)}</span>,
    },
  ];

  const sums = ['a', 'b', 'delta', 'c', 'd', 'sum'].map((key) => (
    data.reduce((sum, record) => {
      const amount = key === 'delta' ? record.a - record.b
        : key === 'sum' ? total(record) : record[key as 'a' | 'b' | 'c' | 'd'];
      return sum + amount;
    }, 0)
  ));

  function renderSummary() {
    return (
      <Table.Summary>
        <Table.Summary.Row>
          <Table.Summary.Cell colSpan={2}>
            <strong style={{ fontWeight: 600 }}>合计</strong>
          </Table.Summary.Cell>
          {sums.map((number, index) => (
            <Table.Summary.Cell key={index}>
              <div style={{ ...numeric, fontWeight: 600, textAlign: 'right' }}>
                {number.toFixed(1)}
              </div>
            </Table.Summary.Cell>
          ))}
        </Table.Summary.Row>
      </Table.Summary>
    );
  }

  return (
    <PageContainer title="分组对比" className={className} style={style}>
      <TableCard>
        <QuickFilterBar keyword={keyword} onSearch={setKeyword} />
        <Table<CrossRecord>
          rowKey="id"
          columns={columns}
          data={data}
          border={{ cell: true }}
          pagination={false}
          scroll={{ x: 1200 }}
          summary={renderSummary}
        />
      </TableCard>
    </PageContainer>
  );
}
```
