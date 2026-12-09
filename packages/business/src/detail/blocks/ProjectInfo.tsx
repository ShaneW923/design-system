import type { CSSProperties } from 'react';
import { Table } from '@ds/react-arco';
import { Person } from '../../blocks/cells/Person';
import { InfoSection } from './InfoSection';
import { InfoGrid, type InfoField } from './InfoGrid';
import { projectExpenses } from '../projectData';

/** 项目示例分组，页面和抽屉共享；业务接入时可替换字段。 */
export function ProjectInfo({
  fields,
  columns = 3,
  labelPosition = 'top',
  expenses,
  className,
  style,
}: {
  fields: InfoField[];
  columns?: 1 | 2 | 3;
  labelPosition?: 'left' | 'top';
  expenses?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      <InfoSection title="基本信息" collapsible>
        <InfoGrid items={fields} columns={columns} labelPosition={labelPosition} />
      </InfoSection>
      <InfoSection title="协作安排" collapsible>
        <InfoGrid
          labelPosition={labelPosition}
          columns={columns}
          items={[
            { label: '协作成员', value: <Person name="陈二" /> },
            { label: '计划完成', value: '2026-12-31' },
            { label: '备注', value: '每周五同步项目进度，阶段交付后共同验收。', span: columns },
          ]}
        />
        {expenses && (
          <InfoSection title="费用明细" level={2}>
            <div className="ds-detail-table">
              <Table
                rowKey="key"
                density="compact"
                pagination={false}
                columns={[
                  { title: '费用项目', dataIndex: 'title' },
                  { title: '金额', dataIndex: 'amount' },
                  { title: '经办人', dataIndex: 'owner', render: (name) => <Person name={name} /> },
                ]}
                data={projectExpenses}
                scroll={{ x: 400 }}
              />
            </div>
          </InfoSection>
        )}
      </InfoSection>
    </div>
  );
}
