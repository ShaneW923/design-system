import type { ChartDatum } from '../charts/ChartCard';
import type { TodoItem } from './blocks/TodoList';
import type { NoticeItem } from './blocks/NoticeCard';
import type { ScheduleItem } from './blocks/ScheduleCard';
import { dateKey } from './blocks/ScheduleCard';
export const demoToday = new Date(2026, 11, 9, 9, 30);
export const makeTodos = (): TodoItem[] => [
  {
    id: 'T001',
    title: '整理项目评审材料',
    scope: 'todo',
    person: '林一',
    due: '2026-12-09 18:00',
  },
  {
    id: 'T002',
    title: '确认接口联调计划',
    scope: 'todo',
    person: '周宁',
    due: '2026-12-08 18:00',
    overdue: true,
  },
  {
    id: 'T003',
    title: '更新协作规范文档',
    scope: 'todo',
    person: '陈禾',
    due: '2026-12-10 12:00',
  },
  {
    id: 'A001',
    title: '项目资源调整申请',
    scope: 'approval',
    person: '许川',
    due: '2026-12-09 17:00',
    status: '待审批',
  },
  {
    id: 'A002',
    title: '协作会议安排申请',
    scope: 'approval',
    person: '周宁',
    due: '2026-12-10 12:00',
    status: '待审批',
  },
  {
    id: 'C001',
    title: '知识库更新计划',
    scope: 'created',
    person: '林一',
    due: '2026-12-11 18:00',
    status: '进行中',
  },
];
export const makeSchedules = (): ScheduleItem[] => [
  {
    id: 'S001',
    date: dateKey(demoToday),
    start: '10:00',
    minutes: 30,
    title: '项目进度同步',
    type: '会议',
    place: '线上会议',
    people: ['林一', '周宁', '陈禾', '许川'],
  },
  {
    id: 'S002',
    date: dateKey(demoToday),
    start: '14:00',
    minutes: 60,
    title: '协作流程评审',
    type: '评审',
    place: '会议室 A',
    people: ['林一', '陈禾'],
  },
  {
    id: 'S003',
    date: '2026-12-10',
    start: '09:30',
    minutes: 30,
    title: '知识文档共创',
    type: '协作',
    place: '线上文档',
    people: ['周宁', '许川'],
  },
];
export const makeNotices = (): NoticeItem[] => [
  {
    id: 'N001',
    title: '本周项目协作安排',
    type: '公告',
    time: '2026-12-09',
    person: '林一',
    body: '本周将完成项目阶段评审，' +
      '请各负责人更新进度与待确认事项。\n\n' +
      '评审资料统一放入项目文档，便于成员提前阅读。',
  },
  {
    id: 'N002',
    title: '会议室使用安排更新',
    type: '通知',
    time: '2026-12-08',
    person: '周宁',
    body: '会议开始前请确认参与成员与会议方式。\n\n如有时间调整，请同步更新日程。',
  },
  {
    id: 'N003',
    title: '项目文档编写指南',
    type: '文档',
    time: '2026-12-07',
    person: '陈禾',
    read: true,
    body: '文档先说明背景、目标与当前结论。\n\n' +
      '每项决定记录负责人、时间与下一步，方便后续追踪。',
  },
];
export const shortcutNames = [
  '项目管理',
  '任务中心',
  '审批中心',
  '合同管理',
  '知识文档',
  '我的日程',
  '团队成员',
  '公告中心',
  '协作空间',
  '项目归档',
  '文件管理',
  '个人设置',
  '帮助中心',
];
export function trendData(days = 7): ChartDatum[] {
  return Array.from({ length: days }, (_, index) => ({
    category: dateKey(new Date(2026, 11, 9 - days + index + 1)).slice(5),
    series: '完成任务',
    value: 12 + ((index * 7) % 21),
  }));
}
export const projectBars = (range = 7): ChartDatum[] =>
  ['协作平台', '知识空间', '流程优化', '项目归档'].flatMap(
    (category, index) => [
      {
        category,
        series: '已完成',
        value: 18 + index * 7 + (range === 30 ? 24 : 0),
      },
      {
        category,
        series: '进行中',
        value: 9 + index * 2 + (range === 30 ? 5 : 0),
      },
    ],
  );
export const statusData = (range = 7): ChartDatum[] =>
  ['已完成', '进行中', '待处理'].map((category, index) => ({
    category,
    series: '任务',
    value: [82, 46, 32][index] + (range === 30 ? [63, 18, 12][index] : 0),
  }));
export const rankData = ['林一', '周宁', '陈禾', '许川', '叶青'].map(
  (name, index) => ({
    id: `R${index}`,
    name,
    value: 48 - index * 7,
  }),
);
export const projects = ['协作平台', '知识空间', '流程优化', '项目归档'].map(
  (name, index) => ({
    id: `P00${index + 1}`,
    name,
    owner: ['林一', '周宁', '陈禾', '许川'][index],
    status: index === 3 ? '已完成' : '进行中',
    progress: [72, 58, 36, 100][index],
  }),
);
