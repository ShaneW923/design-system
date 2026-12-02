/**
 * 详情模板 · 抽屉类（DESIGN.md · business/detail-page.md · 抽屉）
 * 在列表里快速查看一条，不离开列表；可以「上一条 / 下一条」连续查看。信息很多、需要深度操作时用详情页。
 */
import { Avatar, Button, Descriptions, Drawer, Space, Tabs, Tag, Timeline, Tooltip } from '@ds/react-arco';
import { IconDown, IconUp } from '@ds/react-arco/icon';
import type { Customer } from '../list-page/mock';
import { activitiesOf, statusLabel } from './data';

export interface DetailDrawerProps {
  customer?: Customer;
  visible: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onEdit?: (c: Customer) => void;
  onDelete?: (c: Customer) => void;
}

const money = (n: number) => `¥${n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function DetailDrawer({ customer, visible, onClose, onPrev, onNext, onEdit, onDelete }: DetailDrawerProps) {
  const s = customer ? statusLabel(customer) : undefined;
  return (
    <Drawer
      width={560}
      visible={visible}
      onCancel={onClose}
      title={
        customer && (
          <Space size={8}>
            <span>{customer.name}</span>
            <Tag size="small" color={s!.color}>{s!.label}</Tag>
          </Space>
        )
      }
      // 底部：危险操作在左侧用次要样式，主要操作「编辑」在最右
      footer={
        customer && (
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Space size={4}>
              <Tooltip content="上一条"><Button size="small" icon={<IconUp />} disabled={!onPrev} onClick={onPrev} aria-label="上一条" /></Tooltip>
              <Tooltip content="下一条"><Button size="small" icon={<IconDown />} disabled={!onNext} onClick={onNext} aria-label="下一条" /></Tooltip>
            </Space>
            <Space size={8}>
              <Button status="danger" onClick={() => onDelete?.(customer)}>删除</Button>
              <Button type="primary" onClick={() => onEdit?.(customer)}>编辑</Button>
            </Space>
          </div>
        )
      }
    >
      {customer && (
        <Tabs defaultActiveTab="info" key={customer.id}>
          <Tabs.TabPane key="info" title="基本信息">
            <Descriptions
              column={1}
              style={{ marginTop: 8 }}
              data={[
                { label: '客户编号', value: customer.id },
                { label: '客户类型', value: customer.type },
                { label: '负责人', value: <Space size={6}><Avatar size={20}>{customer.owner[0]}</Avatar>{customer.owner}</Space> },
                { label: '客户来源', value: customer.source },
                { label: '合同金额', value: money(customer.amount) },
                { label: '创建时间', value: customer.createdAt },
              ]}
            />
          </Tabs.TabPane>
          <Tabs.TabPane key="log" title="动态">
            <Timeline style={{ marginTop: 8 }}>
              {activitiesOf(customer).map((a) => <Timeline.Item key={a.time} label={a.time}>{a.who} {a.what}</Timeline.Item>)}
            </Timeline>
          </Tabs.TabPane>
        </Tabs>
      )}
    </Drawer>
  );
}
