import { Message } from '@ds/react-arco';
export function exportDashboardCsv(
  rows: (string | number)[][],
  name = 'dashboard',
) {
  const quote = (cell: string | number) =>
    `"${String(cell).replace(/"/g, '""')}"`;
  const content = rows.map((row) => row.map(quote).join(',')).join('\n');
  const url = URL.createObjectURL(
    new Blob(['\uFEFF', content], { type: 'text/csv;charset=utf-8;' }),
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = `${name}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  Message.success('已导出数据');
}
