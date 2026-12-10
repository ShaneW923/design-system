import { useState, type ReactNode } from 'react';
import { Button, Table } from '@ds/react-arco';
import {
  WorkbenchCard,
  type WorkbenchCardProps,
} from '../workbench/blocks/WorkbenchCard';
export interface ChartDatum {
  category: string;
  series: string;
  value: number;
}
export interface ChartCardProps extends WorkbenchCardProps {
  data: ChartDatum[];
  summary: string;
  controls?: ReactNode;
  onCategorySelect?: (category: string) => void;
  /** 联动筛选时当前选中的类别：图表保留全部类别，其余类别变淡。 */
  activeCategory?: string;
}
export function ChartCard({
  data,
  summary,
  controls,
  extra,
  children,
  state = 'ready',
  emptyText = '暂无图表数据',
  onCategorySelect,
  activeCategory: _activeCategory,
  ...props
}: ChartCardProps) {
  const [table, setTable] = useState(false);
  return (
    <WorkbenchCard
      {...props}
      state={state === 'ready' && !data.length ? 'empty' : state}
      emptyText={emptyText}
      extra={
        <>
          {controls}
          {extra}
          <Button
            type="text"
            size="small"
            aria-pressed={table}
            onClick={() => setTable((value) => !value)}
          >
            {table ? '查看图表' : '查看数据'}
          </Button>
        </>
      }
    >
      <p className="ds-wb-muted ds-text-body-small ds-chart-summary">
        {summary}
      </p>
      {table ? (
        <div className="ds-chart-table">
          <Table
            density="compact"
            pagination={false}
            rowKey="key"
            data={data.map((row, index) => ({ ...row, key: String(index) }))}
            columns={[
              { title: '类别', dataIndex: 'category' },
              ...(onCategorySelect
                ? [
                    {
                      title: '筛选',
                      render: (_: unknown, row: ChartDatum) => (
                        <Button
                          type="text"
                          size="small"
                          onClick={() => onCategorySelect(row.category)}
                        >
                          只看这一项
                        </Button>
                      ),
                    },
                  ]
                : []),
              { title: '系列', dataIndex: 'series' },
              {
                title: '数值',
                dataIndex: 'value',
                render: (value: number) => (
                  <span className="ds-wb-number">
                    {value.toLocaleString('zh-CN')}
                  </span>
                ),
              },
            ]}
          />
        </div>
      ) : (
        children
      )}
    </WorkbenchCard>
  );
}
