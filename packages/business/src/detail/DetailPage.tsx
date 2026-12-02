/**
 * 详情页模板 · 页面类（DESIGN.md · business/detail-page.md）
 * 查看一个对象的全部信息与相关记录。结构：页头（返回 + 标题 + 状态 + 操作）→ 关键信息 + 阶段条 → 主区（标签页）+ 右侧动态。
 */
import { useState } from 'react';
import {
  Avatar, Button, Card, Descriptions, Dropdown, Input, Link, List, Menu, Message, Modal, PageHeader, Space, Steps, Table, Tabs, Tag, Timeline,
} from '@ds/react-arco';
import { IconMore } from '@ds/react-arco/icon';
import { makeCustomers, type Customer } from '../list-page/mock';
import { ModalForm } from '../form/ModalForm';
import { activitiesOf, contactsOf, stageOf, stages, statusLabel } from './data';

const money = (n: number) => `¥${n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function DetailPage({ customer = makeCustomers(3)[2], onBack = () => Message.info('返回列表') }: { customer?: Customer; onBack?: () => void }) {
  const [editing, setEditing] = useState(false);
  const [stage, setStage] = useState(stageOf(customer));
  const s = statusLabel(customer);

  const remove = () =>
    Modal.confirm({
      title: `删除客户「${customer.name}」？`,
      content: '删除后不可恢复，相关的联系人和动态也会一起删除。',
      okText: '删除',
      okButtonProps: { status: 'danger' },
      onOk: () => new Promise<void>((r) => setTimeout(() => { Message.success('已删除'); onBack(); r(); }, 500)),
    });

  return (
    <div style={{ background: 'var(--ds-color-background-secondary)', flex: 1, minHeight: '100%' }}>
      {/* 页头区：白底；标题 title-large；危险操作收进「更多」；主要操作只有一个 */}
      <div style={{ background: 'var(--ds-color-background-primary)', padding: '16px 24px 20px', borderBottom: '1px solid var(--ds-color-border-weak)' }}>
        <PageHeader
          style={{ padding: 0 }}
          title={customer.name}
          subTitle={<Space size={8}><span>{customer.id}</span><Tag size="small" color={s.color}>{s.label}</Tag></Space>}
          backIcon
          onBack={onBack}
          extra={
            <Space size={8}>
              <Dropdown droplist={<Menu onClickMenuItem={(k) => (k === 'delete' ? remove() : Message.info('已复制链接'))}><Menu.Item key="copy">复制链接</Menu.Item><Menu.Item key="delete">删除</Menu.Item></Menu>} position="br">
                <Button icon={<IconMore />} aria-label="更多" />
              </Dropdown>
              <Button onClick={() => setEditing(true)}>编辑</Button>
              <Button type="primary" disabled={stage >= stages.length - 1} onClick={() => { setStage((x) => x + 1); Message.success('已推进到下一阶段'); }}>
                推进阶段
              </Button>
            </Space>
          }
        />
        <Descriptions
          column={4}
          tableLayout="fixed"
          labelStyle={{ width: 72 }}
          style={{ marginTop: 16 }}
          data={[
            { label: '负责人', value: <Space size={6}><Avatar size={20}>{customer.owner[0]}</Avatar>{customer.owner}</Space> },
            { label: '客户类型', value: customer.type },
            { label: '合同金额', value: money(customer.amount) },
            { label: '创建时间', value: customer.createdAt },
          ]}
        />
        {/* 阶段条：箭头式步骤条（步骤条用法 · 详情页头部） */}
        <Steps type="arrow" current={stage + 1} size="small" style={{ marginTop: 4 }}>
          {stages.map((t) => <Steps.Step key={t} title={t} />)}
        </Steps>
      </div>

      <div style={{ padding: 24, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        {/* 主区：线条式标签页做内容分区 */}
        <Card bordered={false} style={{ flex: 1, minWidth: 0 }} bodyStyle={{ paddingTop: 8 }}>
          <Tabs defaultActiveTab="info">
            <Tabs.TabPane key="info" title="基本信息">
              {/* 信息分组：分组标题用 title-small；无边框描述列表，三列 */}
              <h3 className="ds-text-title-small" style={{ margin: '8px 0 12px' }}>客户信息</h3>
              <Descriptions column={3} tableLayout="fixed" labelStyle={{ width: 88 }} data={[
                { label: '客户名称', value: customer.name },
                { label: '客户编号', value: customer.id },
                { label: '客户来源', value: customer.source },
                { label: '客户类型', value: customer.type },
                { label: '所属行业', value: '-' },
                { label: '官网', value: <Link href="#">example.com</Link> },
              ]} />
              <h3 className="ds-text-title-small" style={{ margin: '16px 0 12px' }}>合同信息</h3>
              <Descriptions column={3} tableLayout="fixed" labelStyle={{ width: 88 }} data={[
                { label: '合同金额', value: money(customer.amount) },
                { label: '签约日期', value: '-' },
                { label: '合同有效期', value: '-' },
              ]} />
            </Tabs.TabPane>
            <Tabs.TabPane key="contacts" title="联系人">
              <Table
                rowKey="key"
                density="compact"
                pagination={false}
                columns={[
                  { title: '姓名', dataIndex: 'name' },
                  { title: '手机号', dataIndex: 'phone' },
                  { title: '职务', dataIndex: 'role' },
                  { title: '操作', dataIndex: 'op', width: 100, render: () => <Button type="text" size="mini">编辑</Button> },
                ]}
                data={contactsOf(customer)}
              />
            </Tabs.TabPane>
            <Tabs.TabPane key="files" title="附件">
              <List
                size="small"
                dataSource={['报价单.pdf', '营业执照.png']}
                render={(f) => <List.Item key={f} actions={[<Link key="d">下载</Link>]}>{f}</List.Item>}
              />
            </Tabs.TabPane>
          </Tabs>
        </Card>

        {/* 右侧：动态（操作记录 + 评论） */}
        <Card bordered={false} title="动态" style={{ width: 360, flex: 'none' }}>
          <Input.TextArea placeholder="写下评论，@ 提及同事" autoSize={{ minRows: 2 }} />
          <div style={{ textAlign: 'right', margin: '8px 0 16px' }}>
            <Button size="small" type="primary" onClick={() => Message.success('已发布')}>发布</Button>
          </div>
          <Timeline>
            {activitiesOf(customer).map((a) => (
              <Timeline.Item key={a.time} label={a.time}>{a.who} {a.what}</Timeline.Item>
            ))}
          </Timeline>
        </Card>
      </div>

      <ModalForm visible={editing} initial={customer} onClose={() => setEditing(false)} />
    </div>
  );
}
