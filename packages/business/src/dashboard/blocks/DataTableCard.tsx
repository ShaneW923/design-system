import { useEffect, useState, type CSSProperties } from 'react';
import { Button, Progress, Table } from '@ds/react-arco';
import { TableCard } from '../../table/TableCard';
import { QuickViews } from '../../blocks/QuickViews';
import { Person } from '../../blocks/cells/Person';
import { MetricValue } from '../../workbench/blocks/MetricValue';
import { Sparkline } from '../../charts/Sparkline';
import { DetailDrawer } from '../../detail/DetailDrawer';
import { aggregateRows, type DataRow } from '../model';
import { exportDashboardCsv } from '../exportCsv';
export interface DataTableCardProps {
  comparison?: string;
  rows: DataRow[];
  title?: string;
  className?: string;
  style?: CSSProperties;
}
export function DataTableCard({
  rows,
  title = '任务明细',
  comparison = '环比',
  className,
  style,
}: DataTableCardProps) {
  const [dimension, setDimension] = useState('department'),
    [page, setPage] = useState(1);
  const [opened, setOpened] = useState<DataRow>();
  const data = aggregateRows(rows, dimension).sort((a, b) => b.value - a.value);
  useEffect(() => {
    setPage(1);
    setOpened(undefined);
  }, [rows, dimension]);
  const total = data.reduce((s, r) => s + r.value, 0);
  return (
    <TableCard
      className={`ds-dashboard-table ${className ?? ''}`}
      style={style}
    >
      <header className="ds-dashboard-table-head">
        <h2 className="ds-text-title-xsmall">{title}</h2>
        <QuickViews
          items={[
            { key: 'department', label: '部门' },
            { key: 'project', label: '项目' },
            { key: 'member', label: '成员' },
          ]}
          value={dimension}
          onChange={setDimension}
        />
        <Button
          onClick={() =>
            exportDashboardCsv(
              [
                ['维度', '完成任务', '占比', comparison],
                ...data.map((r) => [
                  r.name,
                  r.value,
                  r.share.toFixed(1) + '%',
                  r.trend + '%',
                ]),
              ],
              'dashboard-details',
            )
          }
        >
          导出明细
        </Button>
      </header>
      <div className="ds-dashboard-table-scroll">
        <Table<DataRow>
          rowKey="id"
          density="compact"
          data={data}
          scroll={{ x: 820 }}
          pagination={
            data.length > 10
              ? {
                  current: page,
                  pageSize: 10,
                  total: data.length,
                  onChange: setPage,
                }
              : false
          }
          onRow={(row) => ({ onClick: () => setOpened(row) })}
          columns={[
            {
              title:
                dimension === 'member'
                  ? '成员'
                  : dimension === 'project'
                    ? '项目'
                    : '部门',
              dataIndex: 'name',
              width: 150,
              render: (_: string, row) => (
                <button
                  type="button"
                  className="ds-wb-link"
                  onClick={() => setOpened(row)}
                >
                  {dimension === 'member' ? (
                    <Person name={row.name} />
                  ) : (
                    row.name
                  )}
                </button>
              ),
            },
            {
              title: '完成任务',
              dataIndex: 'value',
              width: 110,
              align: 'right',
              sorter: (a, b) => a.value - b.value,
              defaultSortOrder: 'descend',
              render: (v: number) => (
                <span className="ds-wb-number">
                  {v.toLocaleString('zh-CN')}
                </span>
              ),
            },
            {
              title: '占比',
              dataIndex: 'share',
              width: 160,
              render: (v: number) => (
                <div className="ds-dashboard-share">
                  <span>{v.toFixed(1)}%</span>
                  <Progress
                    percent={v}
                    size="small"
                    showText={false}
                    color="var(--ds-color-text-link)"
                  />
                </div>
              ),
            },
            {
              title: '趋势',
              dataIndex: 'values',
              width: 180,
              render: (v: number[], r) => (
                <Sparkline compact values={v} label={`${r.name}完成任务趋势`} />
              ),
            },
            {
              title: comparison,
              dataIndex: 'trend',
              width: 170,
              render: (v: number) => (
                <div className="ds-dashboard-table-trend">
                  <MetricValue
                    label="较上一周期"
                    value=""
                    trend={v}
                    size="small"
                  />
                </div>
              ),
            },
          ]}
          summary={() => (
            <Table.Summary>
              <Table.Summary.Row>
                <Table.Summary.Cell>合计（全部维度）</Table.Summary.Cell>
                <Table.Summary.Cell>
                  <div className="ds-wb-number" style={{ textAlign: 'right' }}>
                    {total.toLocaleString('zh-CN')}
                  </div>
                </Table.Summary.Cell>
                <Table.Summary.Cell>
                  {total ? '100.0%' : '—'}
                </Table.Summary.Cell>
                <Table.Summary.Cell colSpan={2}>
                  完成任务按当前筛选汇总
                </Table.Summary.Cell>
              </Table.Summary.Row>
            </Table.Summary>
          )}
        />
      </div>
      <DetailDrawer
        visible={Boolean(opened)}
        onClose={() => setOpened(undefined)}
        record={
          opened
            ? {
                id: opened.id,
                title: opened.name,
                fields: [
                  { label: '完成任务', value: `${opened.value} 项` },
                  { label: '占比', value: `${opened.share.toFixed(1)}%` },
                  { label: comparison, value: `${opened.trend}%` },
                  {
                    label: '趋势',
                    value: (
                      <Sparkline
                        values={opened.values}
                        label={`${opened.name}任务趋势`}
                      />
                    ),
                  },
                ],
              }
            : undefined
        }
      />
    </TableCard>
  );
}
