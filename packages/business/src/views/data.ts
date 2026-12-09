import type { KanbanColumnData } from './blocks/KanbanColumn';
export const viewPeople = ['林一', '陈二', '周三', '王四'];
export const approvalTypes = ['请假', '出差', '报销'];
export const approvalStates = ['待提交', '审批中', '已通过', '已驳回'];
export const approvalColors = ['gray', 'arcoblue', 'green', 'red'];
export interface ApprovalRecord {
  id: string;
  title: string;
  type: string;
  status: string;
  owner: string;
  processedAt: string;
  fields: { label: string; value: string }[];
}
export function makeApprovals(count = 57): ApprovalRecord[] {
  return Array.from({ length: count }, (_, index) => {
    const type = approvalTypes[index % 3];
    const day = String((index % 20) + 1).padStart(2, '0');
    const fields =
      type === '请假'
        ? [
            { label: '请假类型', value: '年假' },
            { label: '开始日期', value: `2026-12-${day}` },
            { label: '请假事由', value: '处理个人事务，已完成工作交接' },
          ]
        : type === '出差'
          ? [
              { label: '出差地点', value: ['上海', '杭州', '苏州'][index % 3] },
              { label: '出差日期', value: `2026-12-${day}` },
              { label: '出差事由', value: '项目沟通与阶段评审' },
            ]
          : [
              { label: '报销类型', value: '差旅费用' },
              { label: '报销金额', value: `¥${(index + 1) * 120}.00` },
              { label: '报销事由', value: '项目出差期间的交通与住宿费用' },
            ];
    return {
      id: `A${1001 + index}`,
      title: `${type}申请 ${String(index + 1).padStart(2, '0')}`,
      type,
      status: approvalStates[index % 4],
      owner: viewPeople[index % 4],
      processedAt: `12-${day} 16:38`,
      fields,
    };
  });
}
export const taskColumns: KanbanColumnData[] = [
  { id: 'todo', title: '未开始', status: 'default' },
  { id: 'doing', title: '进行中', status: 'processing' },
  { id: 'done', title: '已完成', status: 'success' },
  { id: 'overdue', title: '已延期', status: 'error' },
];
export interface BoardTask {
  id: string;
  title: string;
  columnId: string;
  description: string;
  priority: '高' | '中' | '低';
  owner: string;
  type: string;
  people: string[];
  done: number;
  total: number;
  comments: number;
  attachments: number;
}
export function makeTasks(): BoardTask[] {
  const names = [
    '成员培训',
    '项目文档',
    '预算录入',
    '规则配置',
    '进度提醒',
    '权限核对',
    '费用汇总',
    '报表导出',
    '方案评审',
    '数据校验',
    '交接确认',
    '单元测试',
  ];
  return names.map((title, index) => ({
    id: `T${index + 1}`,
    title,
    columnId: index < 2 ? 'todo' : index < 7 ? 'doing' : index < 11 ? 'done' : 'overdue',
    description: `完善${title}的操作流程，整理本阶段需要确认的内容，与成员协作完成。`,
    priority: (['高', '中', '低'] as const)[index % 3],
    owner: viewPeople[index % 4],
    type: ['设计', '开发', '协作'][index % 3],
    people: [viewPeople[index % 4], viewPeople[(index + 1) % 4]],
    done: index < 7 ? 6 : index < 11 ? 12 : 3,
    total: 12,
    comments: index % 4,
    attachments: index % 3,
  }));
}
