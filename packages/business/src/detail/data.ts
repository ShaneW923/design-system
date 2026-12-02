/** 详情页示例数据：由列表的示例客户补出联系人、动态等。复制模板后替换成业务接口。 */
import { statusMeta, type Customer } from '../list-page/mock';

export const stages = ['初步接触', '需求确认', '方案报价', '签约'];

export function stageOf(c: Customer) {
  return { active: 0, pending: 1, error: 2, done: 3 }[c.status];
}

export function contactsOf(c: Customer) {
  return [
    { key: '1', name: '陈经理', phone: '138****0001', role: '采购负责人' },
    { key: '2', name: '刘工', phone: '139****0002', role: '技术对接' },
  ].map((x) => ({ ...x, customer: c.id }));
}

export function activitiesOf(c: Customer) {
  return [
    { time: '2026-11-28 09:12', who: c.owner, what: '推进到「方案报价」' },
    { time: '2026-11-27 15:00', who: '李四', what: '上传了附件「报价单.pdf」' },
    { time: '2026-11-27 14:30', who: c.owner, what: `创建了客户「${c.name}」` },
  ];
}

export const statusLabel = (c: Customer) => statusMeta[c.status];
