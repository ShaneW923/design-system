export interface TableRecord {
  id: string;
  name: string;
  status: string;
  owner: string;
  members: string[];
  createdAt: string;
  due?: string;
  starred: boolean;
  children?: TableRecord[];
}

export const owners = ['林一', '陈二', '周三', '王四'];
export const statuses = ['进行中', '已完成', '未开始'];

export function makeRecords(count = 57): TableRecord[] {
  return Array.from({ length: count }, (_, index) => ({
    id: String(index + 1),
    name: `项目 ${String(index + 1).padStart(2, '0')}`,
    status: statuses[index % 3],
    owner: owners[index % 4],
    members: owners.slice(0, index % 4 + 1),
    createdAt: `2026-12-${String(index % 28 + 1).padStart(2, '0')}`,
    due: index % 2 ? '2026-12-28' : undefined,
    starred: index % 3 === 0,
  }));
}

export const treeRecords: TableRecord[] = makeRecords(8).map((record, index) => ({
  ...record,
  name: `任务组 ${index + 1}`,
  children: makeRecords(3).map((child, childIndex) => ({
    ...child,
    id: `${record.id}-${childIndex + 1}`,
    name: `任务 ${index + 1}-${childIndex + 1}`,
  })),
}));

/** 返回过滤后的行：保留命中子节点的祖先；父行自身命中时保留完整子树。 */
export function filterTree(rows: TableRecord[], match: (record: TableRecord) => boolean): TableRecord[] {
  return rows.flatMap((record) => {
    const children = record.children ? filterTree(record.children, match) : undefined;
    if (match(record)) return [record];
    return children?.length ? [{ ...record, children }] : [];
  });
}
