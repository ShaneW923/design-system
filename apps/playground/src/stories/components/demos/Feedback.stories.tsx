import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Alert, Button, Descriptions, Drawer, Form, Input, Message, Modal, Notification, Popconfirm, Progress, Result, Skeleton, Space, Spin, Watermark,
} from '@ds/react-arco';
import { useState } from 'react';
import { DemoPage, Example } from '../../../components/DemoPage';

const meta: Meta = { title: '基础组件/反馈' };
export default meta;

export const AlertDemo: StoryObj = {
  name: '警告提示 Alert',
  render: () => (
    <DemoPage title="警告提示 Alert" desc="页面级、持续存在的提示，放在内容区顶部（behaviors · 反馈方式）。" follow="">
      <Example title="四种类型">
        <div style={{ display: 'grid', gap: 8, maxWidth: 600 }}>
          <Alert type="info" content="数据每 10 分钟更新一次。" />
          <Alert type="success" content="配置已生效。" />
          <Alert type="warning" content="还有 3 项配置未完成。" />
          <Alert type="error" title="暂无权限" content="你没有查看此页面的权限，请联系管理员。" closable />
        </div>
      </Example>
    </DemoPage>
  ),
};

function DrawerTry() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>打开抽屉</Button>
      <Drawer width={480} title="{对象}详情" visible={open} okText="保存" onOk={() => setOpen(false)} onCancel={() => setOpen(false)}>
        <Descriptions column={1} data={[{ label: '名称', value: '{对象}名称' }, { label: '负责人', value: '张三' }, { label: '创建时间', value: '2026-11-27 14:30' }]} />
      </Drawer>
    </>
  );
}

export const DrawerDemo: StoryObj = {
  name: '抽屉 Drawer',
  render: () => (
    <DemoPage title="抽屉 Drawer" follow="modal">
      <Example title="从右侧滑出"><DrawerTry /></Example>
    </DemoPage>
  ),
};

export const MessageDemo: StoryObj = {
  name: '全局提示 Message',
  render: () => (
    <DemoPage title="全局提示 Message" desc="操作结果的轻提示，3 秒自动消失；里面不放按钮和链接。" follow="">
      <Example title="点按钮试试">
        <Space>
          <Button onClick={() => Message.success('已保存')}>成功</Button>
          <Button onClick={() => Message.error('保存失败，请稍后重试')}>失败</Button>
          <Button onClick={() => Message.warning('还有未填写的必填项')}>警告</Button>
          <Button onClick={() => Message.info('已复制')}>信息</Button>
        </Space>
      </Example>
    </DemoPage>
  ),
};

function ModalTry() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Space>
        <Button type="primary" onClick={() => setOpen(true)}>新建{'{对象}'}</Button>
        <Button
          status="danger"
          onClick={() =>
            Modal.confirm({
              title: '删除{对象}「{名称}」？',
              content: '删除后不可恢复。',
              okText: '删除',
              okButtonProps: { status: 'danger' },
              onOk: () => new Promise<void>((r) => setTimeout(() => { Message.success('已删除'); r(); }, 600)),
            })
          }
        >
          删除
        </Button>
      </Space>
      <Modal
        title="新建{对象}"
        visible={open}
        okText="保存"
        onOk={() => new Promise<void>((r) => setTimeout(() => { setOpen(false); Message.success('已创建'); r(); }, 600))}
        onCancel={() => setOpen(false)}
      >
        <Form layout="vertical">
          <Form.Item label="名称" required><Input placeholder="请输入名称" /></Form.Item>
        </Form>
      </Modal>
    </>
  );
}

export const ModalDemo: StoryObj = {
  name: '对话框 Modal',
  render: () => (
    <DemoPage title="对话框 Modal" follow="modal">
      <Example title="弹窗表单 / 确认弹窗" desc="「保存」「删除」会显示加载状态 0.6 秒；确认弹窗打开时焦点在「取消」上。">
        <ModalTry />
      </Example>
    </DemoPage>
  ),
};

export const NotificationDemo: StoryObj = {
  name: '通知提醒框 Notification',
  render: () => (
    <DemoPage title="通知提醒框 Notification" desc="结果需要用户看完或处理时用通知，不自动关闭。" follow="">
      <Example title="点按钮试试">
        <Space>
          <Button onClick={() => Notification.success({ title: '导入完成', content: '成功 98 条，失败 2 条。', duration: 0 })}>导入完成</Button>
          <Button onClick={() => Notification.info({ title: '导出任务已完成', content: '文件已生成，可前往下载中心查看。', duration: 0 })}>导出完成</Button>
          <Button onClick={() => Notification.error({ title: '同步失败', content: '与外部系统的连接已断开。', duration: 0 })}>同步失败</Button>
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const PopconfirmDemo: StoryObj = {
  name: '气泡确认框 Popconfirm',
  render: () => (
    <DemoPage title="气泡确认框 Popconfirm" desc="单条、影响小、可以恢复的操作用气泡确认；不可恢复用确认弹窗。" follow="">
      <Example title="移到回收站">
        <Popconfirm title="将「{名称}」移到回收站？" okText="移到回收站" onOk={() => { Message.success('已移到回收站'); }}>
          <Button>移到回收站</Button>
        </Popconfirm>
      </Example>
    </DemoPage>
  ),
};

export const ProgressDemo: StoryObj = {
  name: '进度条 Progress',
  render: () => (
    <DemoPage title="进度条 Progress" follow="">
      <Example title="线形 / 环形">
        <div style={{ maxWidth: 400, display: 'grid', gap: 8 }}>
          <Progress percent={40} />
          <Progress percent={100} status="success" />
          <Progress percent={60} status="error" />
        </div>
        <Space size={24} style={{ marginTop: 16 }}>
          <Progress type="circle" percent={70} />
          <Progress type="circle" size="small" percent={30} />
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const ResultDemo: StoryObj = {
  name: '结果页 Result',
  render: () => (
    <DemoPage title="结果页 Result" follow="">
      <Example title="成功 / 无权限">
        <Space size={48} align="start">
          <Result status="success" title="提交成功" subTitle="审批结果会通过通知告诉你" extra={<Button type="primary">返回列表</Button>} />
          <Result status="403" title="暂无权限查看" subTitle="请联系管理员" extra={<Button>返回首页</Button>} />
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const SpinDemo: StoryObj = {
  name: '加载中 Spin',
  render: () => (
    <DemoPage title="加载中 Spin" desc="加载图标延迟 300ms 出现，接口很快返回时不闪（套件默认）。" follow="">
      <Example title="区域加载">
        <Spin loading tip="加载中" style={{ display: 'block' }}>
          <div style={{ height: 120, background: 'var(--ds-color-fill-tertiary)', borderRadius: 8 }} />
        </Spin>
      </Example>
    </DemoPage>
  ),
};

export const SkeletonDemo: StoryObj = {
  name: '骨架屏 Skeleton',
  render: () => (
    <DemoPage title="骨架屏 Skeleton" desc="页面第一次打开时用。" follow="">
      <Example title="文字 + 图片"><Skeleton animation image text={{ rows: 3 }} style={{ maxWidth: 480 }} /></Example>
    </DemoPage>
  ),
};

export const WatermarkDemo: StoryObj = {
  name: '水印 Watermark',
  render: () => (
    <DemoPage title="水印 Watermark" follow="">
      <Example title="内部资料">
        <Watermark content="内部资料 张三"><div style={{ height: 200 }} /></Watermark>
      </Example>
    </DemoPage>
  ),
};
