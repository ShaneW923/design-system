import { useState } from 'react';
import { Button, DatePicker, Select, Table } from '@ds/react-arco';
import { TableCard } from '../table/TableCard';
import { QuickFilterBar } from '../blocks/QuickFilterBar';
import { Person } from '../blocks/cells/Person';
import { StatusDot } from '../blocks/cells/StatusDot';
import { DetailDrawer } from '../detail/DetailDrawer';
import { exportDashboardCsv as exportCsv } from '../dashboard/exportCsv';
export const settingsLogs = Array.from({ length: 22 }, (_, i) => ({
  id: `LOG${i + 1}`,
  time: `2026-12-${String(10 - (i % 8)).padStart(2, '0')} 10:30`,
  person: ['林一', '周宁', '陈禾'][i % 3],
  action: ['修改成员', '修改权限', '更新团队'][i % 3],
  object: ['成员资料', '成员权限', '团队信息'][i % 3],
  ip: '192.168.1.***',
  result: i % 9 ? '成功' : '失败',
  before: (i % 3 === 0
    ? { 部门: '研发', 角色: '成员' }
    : i % 3 === 1
      ? { 模块: '数据分析', 权限: '查看' }
      : { 团队名称: '协作团队', 简介: '团队协作' }) as Record<string, string>,
  after: (i % 3 === 0
    ? { 部门: '设计', 角色: i % 2 ? '成员' : '管理员' }
    : i % 3 === 1
      ? { 模块: '数据分析', 权限: '查看、编辑' }
      : { 团队名称: '协作团队', 简介: '让团队协作更清晰' }) as Record<
    string,
    string
  >,
})).sort((a, b) => b.time.localeCompare(a.time));
export function LogSettings() {
  const [dates, setDates] = useState<string[]>([]),
    [action, setAction] = useState<string>();
  const [person, setPerson] = useState<string>(),
    [page, setPage] = useState(1);
  const [opened, setOpened] = useState<(typeof settingsLogs)[number]>();
  const rows = settingsLogs.filter(
    (r) =>
      (!action || r.action === action) &&
      (!person || r.person === person) &&
      (!dates[0] || r.time.slice(0, 10) >= dates[0]) &&
      (!dates[1] || r.time.slice(0, 10) <= dates[1]),
  );
  const filtersChanged = (action: () => void) => {
    action();
    setPage(1);
  };
  return (
    <TableCard className="ds-settings-logs">
      <QuickFilterBar>
        <DatePicker.RangePicker
          aria-label="日志时间范围"
          value={dates}
          onChange={(v) => filtersChanged(() => setDates(v))}
        />
        <Select
          aria-label="操作类型"
          placeholder="全部操作"
          allowClear
          value={action}
          options={['修改成员', '修改权限', '更新团队']}
          onChange={(v) => filtersChanged(() => setAction(v))}
        />
        <Select
          aria-label="操作人"
          placeholder="全部操作人"
          allowClear
          value={person}
          options={['林一', '周宁', '陈禾']}
          onChange={(v) => filtersChanged(() => setPerson(v))}
        />
        <Button
          onClick={() =>
            exportCsv(
              [
                ['时间', '操作人', '操作类型', '对象', 'IP', '结果'],
                ...rows.map((r) => [
                  r.time,
                  r.person,
                  r.action,
                  r.object,
                  r.ip,
                  r.result,
                ]),
              ],
              'settings-logs',
            )
          }
        >
          导出日志
        </Button>
      </QuickFilterBar>
      <div className="ds-settings-table-scroll">
        <Table
          rowKey="id"
          data={rows}
          density="compact"
          scroll={{ x: 820 }}
          pagination={{
            current: page,
            pageSize: 10,
            total: rows.length,
            onChange: setPage,
          }}
          noDataElement={
            <>
              <p>当前筛选条件下暂无数据</p>
              <Button
                onClick={() => {
                  setDates([]);
                  setAction(undefined);
                  setPerson(undefined);
                  setPage(1);
                }}
              >
                清空筛选
              </Button>
            </>
          }
          onRow={(row) => ({ onClick: () => setOpened(row) })}
          columns={[
            { title: '时间', dataIndex: 'time', width: 170 },
            {
              title: '操作人',
              dataIndex: 'person',
              width: 100,
              render: (v: string) => <Person name={v} />,
            },
            { title: '操作类型', dataIndex: 'action', width: 110 },
            {
              title: '对象',
              dataIndex: 'object',
              width: 110,
              render: (v: string, row) => (
                <button
                  type="button"
                  className="ds-wb-link"
                  onClick={() => setOpened(row)}
                >
                  {v}
                </button>
              ),
            },
            { title: 'IP', dataIndex: 'ip', width: 130 },
            {
              title: '结果',
              dataIndex: 'result',
              width: 90,
              render: (v: string) => (
                <StatusDot
                  text={v}
                  status={v === '成功' ? 'success' : 'error'}
                />
              ),
            },
          ]}
        />
      </div>
      <DetailDrawer
        visible={Boolean(opened)}
        onClose={() => setOpened(undefined)}
        record={
          opened
            ? {
                id: opened.id,
                title: '操作详情',
                fields: [
                  { label: '操作人', value: opened.person },
                  { label: '时间', value: opened.time },
                  { label: '结果', value: opened.result },
                  {
                    label: '变更对比',
                    value:
                      opened.result === '失败' ? (
                        '操作失败，未产生变更。'
                      ) : (
                        <div className="ds-settings-log-diff">
                          <table>
                            <thead>
                              <tr>
                                <th>字段</th>
                                <th>变更前</th>
                                <th>变更后</th>
                              </tr>
                            </thead>
                            <tbody>
                              {Object.keys(opened.before).map((key) => (
                                <tr
                                  key={key}
                                  className={
                                    opened.before[key] !== opened.after[key]
                                      ? 'is-changed'
                                      : ''
                                  }
                                >
                                  <th>{key}</th>
                                  <td>{opened.before[key]}</td>
                                  <td>{opened.after[key]}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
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
