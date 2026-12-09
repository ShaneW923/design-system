import type { ActivityItem } from './blocks/ActivityLog';
export const projectStages = ['立项', '规划', '执行', '验收', '结项'];
export const projectActivities: ActivityItem[] = [
  {
    id: 'p1',
    time: '2026-12-09 10:30',
    person: '陈二',
    content: '推进到「执行」阶段',
    type: 'change',
  },
  {
    id: 'p2',
    time: '2026-12-09 09:20',
    person: '林一',
    content: '已补充本周的交付安排。',
    type: 'comment',
  },
  {
    id: 'p3',
    time: '2026-12-08 16:00',
    person: '周三',
    content: '上传附件「项目计划.pdf」',
    type: 'change',
  },
  { id: 'p4', time: '2026-12-08 11:20', person: '林一', content: '创建项目', type: 'change' },
];
export const projectMembers = [
  { key: '1', name: '林一', phone: '138****0001', role: '项目负责人' },
  { key: '2', name: '陈二', phone: '139****0002', role: '协作成员' },
];
export const projectExpenses = [
  { key: '1', title: '项目调研', amount: '¥2,400.00', owner: '林一' },
  { key: '2', title: '阶段评审', amount: '¥1,200.00', owner: '陈二' },
];
