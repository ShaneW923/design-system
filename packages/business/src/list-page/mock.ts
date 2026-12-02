/**
 * 示例数据与模拟接口。复制模板后整个文件替换成业务接口。
 * 示例对象是「客户」，只为让页面看起来真实；字段、状态都是示例，不是规范。
 */
export type Status = 'active' | 'done' | 'error' | 'pending';

export interface Customer {
  id: string;
  name: string;
  status: Status;
  type: string;
  owner: string;
  amount: number;
  source: string;
  createdAt: string;
}

export const statusMeta: Record<Status, { label: string; color: string }> = {
  active: { label: '进行中', color: 'arcoblue' },
  done: { label: '已完成', color: 'green' },
  error: { label: '异常', color: 'red' },
  pending: { label: '待处理', color: 'orange' },
};

export const typeOptions = ['企业客户', '个人客户', '渠道客户'];
export const ownerOptions = ['张三', '李四', '王五', '赵六', '钱七'];
export const sourceOptions = ['官网', '展会', '转介绍', '电话'];

const companies = ['星河', '远航', '云帆', '青松', '海岳', '明德', '启航', '北辰', '长风', '致远'];
const suffix = ['科技有限公司', '贸易有限公司', '信息技术有限公司', '咨询有限公司'];
const statuses: Status[] = ['active', 'done', 'error', 'pending'];

function pad(n: number) {
  return String(n).padStart(2, '0');
}

/** 固定种子生成，刷新页面数据不变 */
export function makeCustomers(n: number): Customer[] {
  return Array.from({ length: n }, (_, i) => {
    const day = 1 + (i % 27);
    return {
      id: `C${String(10001 + i)}`,
      name: `${companies[i % companies.length]}${suffix[(i * 7) % suffix.length]}`,
      status: statuses[(i * 5) % statuses.length],
      type: typeOptions[i % typeOptions.length],
      owner: ownerOptions[(i * 3) % ownerOptions.length],
      amount: ((i * 7919) % 500000) + (i % 3 === 0 ? 0.5 : 0),
      source: sourceOptions[(i * 11) % sourceOptions.length],
      createdAt: `2026-${pad(1 + (i % 11))}-${pad(day)} ${pad(8 + (i % 10))}:${pad((i * 13) % 60)}`,
    };
  });
}

export interface Query {
  status: Status | 'all';
  keyword: string;
  type?: string;
  owner?: string;
  source?: string;
  createdFrom?: string;
  createdTo?: string;
  page: number;
  pageSize: number;
}

/** 模拟后端分页查询：400ms 延迟 */
export function fetchCustomers(all: Customer[], q: Query, opts: { fail?: boolean } = {}): Promise<{ list: Customer[]; total: number }> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (opts.fail) return reject(new Error('网络异常'));
      const rows = all.filter(
        (c) =>
          (q.status === 'all' || c.status === q.status) &&
          (!q.keyword || c.name.includes(q.keyword) || c.id.includes(q.keyword)) &&
          (!q.type || c.type === q.type) &&
          (!q.owner || c.owner === q.owner) &&
          (!q.source || c.source === q.source) &&
          (!q.createdFrom || c.createdAt.slice(0, 10) >= q.createdFrom) &&
          (!q.createdTo || c.createdAt.slice(0, 10) <= q.createdTo),
      );
      resolve({ list: rows.slice((q.page - 1) * q.pageSize, q.page * q.pageSize), total: rows.length });
    }, 400);
  });
}
