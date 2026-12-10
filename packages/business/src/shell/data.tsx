import {
  IconDashboard,
  IconDesktop,
  IconFolder,
  IconCheckCircle,
  IconBook,
  IconEdit,
  IconSettings,
} from '@ds/react-arco/icon';
import type { NavItem } from './nav';
import type { NotificationItem } from './blocks/NotificationPopover';
export const appNavigation: NavItem[] = [
  {
    key: 'workbench',
    label: '工作台',
    shortLabel: '工作台',
    icon: <IconDashboard />,
    children: [
      { key: '/workbench/personal', label: '个人工作台' },
      { key: '/workbench/team', label: '团队概览' },
    ],
  },
  {
    key: 'projects',
    label: '项目协作',
    shortLabel: '项目',
    icon: <IconFolder />,
    children: [
      { key: '/projects/list', label: '项目管理' },
      { key: '/projects/board', label: '任务看板' },
      { key: '/projects/contracts', label: '合同管理' },
      { key: '/projects/detail', label: '项目详情' },
    ],
  },
  {
    key: 'approvals',
    label: '审批中心',
    shortLabel: '审批',
    icon: <IconCheckCircle />,
    children: [
      { key: '/approvals', label: '审批事项', badge: 3 },
      { key: '/approvals/records', label: '审批记录' },
    ],
  },
  {
    key: 'knowledge',
    label: '知识文档',
    shortLabel: '知识',
    icon: <IconBook />,
    children: [{ key: '/knowledge/articles', label: '公告与知识' }],
  },
  { key: '/form', label: '新建客户', shortLabel: '客户', icon: <IconEdit /> },
  {
    key: 'data',
    label: '数据分析',
    shortLabel: '数据',
    icon: <IconDesktop />,
    children: [
      { key: '/data/overview', label: '数据概览' },
      { key: '/data/analysis', label: '指标分析' },
    ],
  },
  {
    key: '/settings/system/team',
    label: '系统设置',
    shortLabel: '设置',
    icon: <IconSettings />,
  },
  { key: '/security', label: '安全中心', hidden: true },
];
export const makeNotifications = (): NotificationItem[] => [
  {
    id: 'NT001',
    title: '项目评审时间已更新',
    type: '通知',
    time: '2026-12-09 10:30',
    person: '林一',
    body: '项目评审调整为下午两点，请提前查看阶段资料。',
  },
  {
    id: 'NT002',
    title: '协作会议资料已补充',
    type: '通知',
    time: '2026-12-09 09:20',
    person: '周宁',
    read: true,
    body: '相关资料已整理到项目文档，会议前可提前阅读。',
  },
  {
    id: 'NT003',
    title: '请确认任务交接事项',
    type: '待办',
    time: '2026-12-09 09:00',
    person: '陈禾',
    body: '请确认当前任务的负责人和截止时间，并同步处理进度。',
  },
  {
    id: 'NT004',
    title: '本周协作安排',
    type: '公告',
    time: '2026-12-08 18:00',
    body: '各项目负责人请在周五前更新阶段进展与待确认事项。',
  },
];
