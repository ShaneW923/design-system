import { useState, type CSSProperties } from 'react';
import { Button, DatePicker, Select, Tag } from '@ds/react-arco';
import { IconRefresh } from '@ds/react-arco/icon';
import { IconAction } from '../../blocks/cells/IconAction';
import { QuickViews } from '../../blocks/QuickViews';
import { TableCard } from '../../table/TableCard';
import { departments, projects, type DashboardValue } from '../model';
export interface DashboardFilterProps {
  value: DashboardValue;
  onChange: (value: DashboardValue) => void;
  onRefresh?: () => void;
  onExport?: () => void;
  updatedAt?: string;
  className?: string;
  style?: CSSProperties;
}
export function DashboardFilter({
  value,
  onChange,
  onRefresh,
  onExport,
  updatedAt = '12-09 10:30',
  className,
  style,
}: DashboardFilterProps) {
  const [custom, setCustom] = useState(value.range === 'custom');
  return (
    <TableCard
      className={`ds-dashboard-filter ${className ?? ''}`}
      style={style}
    >
      <div className="ds-dashboard-filter-row">
        <QuickViews
          value={value.range}
          maxVisible={5}
          onChange={(range) => {
            setCustom(range === 'custom');
            if (range !== 'custom')
              onChange({
                ...value,
                range: range as DashboardValue['range'],
                from: undefined,
                to: undefined,
              });
          }}
          items={[
            { key: 'today', label: '今天' },
            { key: '7d', label: '近 7 天' },
            { key: '30d', label: '近 30 天' },
            { key: 'quarter', label: '本季度' },
            { key: 'custom', label: '自定义' },
          ]}
        />
        {(custom || value.range === 'custom') && (
          <DatePicker.RangePicker
            aria-label="自定义时间范围"
            value={value.from && value.to ? [value.from, value.to] : undefined}
            onChange={(dates) => {
              if (dates?.length === 2 && dates.every(Boolean))
                onChange({
                  ...value,
                  range: 'custom',
                  from: dates[0],
                  to: dates[1],
                });
            }}
          />
        )}
        <Select
          aria-label="部门"
          placeholder="全部部门"
          allowClear
          value={value.department}
          options={departments}
          onChange={(department) =>
            onChange({
              ...value,
              department,
              filters: value.filters?.filter(
                (f) => f.dimension !== 'department',
              ),
            })
          }
        />
        <Select
          aria-label="项目"
          placeholder="全部项目"
          allowClear
          value={value.project}
          options={projects}
          onChange={(project) =>
            onChange({
              ...value,
              project,
              filters: value.filters?.filter((f) => f.dimension !== 'project'),
            })
          }
        />
        <div className="ds-dashboard-filter-tools">
          <Select
            aria-label="对比方式"
            size="small"
            value={value.compare}
            options={[
              { value: 'previous', label: '环比' },
              { value: 'year', label: '同比' },
            ]}
            onChange={(compare) => onChange({ ...value, compare })}
          />
          <span className="ds-wb-muted ds-text-body-small ds-wb-number">
            数据更新于 {updatedAt}
          </span>
          <IconAction
            label="刷新数据"
            icon={<IconRefresh />}
            onClick={onRefresh}
            disabled={!onRefresh}
          />
          <Button onClick={onExport} disabled={!onExport}>
            导出
          </Button>
        </div>
      </div>
      {!!value.filters?.length && (
        <div className="ds-dashboard-filter-tags" aria-label="已选联动条件">
          {value.filters.map((f) => (
            <Tag
              key={f.dimension}
              closable
              onClose={() =>
                onChange({
                  ...value,
                  filters: value.filters?.filter(
                    (item) => item.dimension !== f.dimension,
                  ),
                })
              }
            >
              {f.dimension === 'department' ? '部门' : '项目'}：{f.value}
            </Tag>
          ))}
        </div>
      )}
    </TableCard>
  );
}
