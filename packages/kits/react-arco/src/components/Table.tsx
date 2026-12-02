import { forwardRef, type ReactElement, type Ref } from 'react';
import { Table as ArcoTable, type PaginationProps, type TableProps as ArcoTableProps } from '@arco-design/web-react';
import { paginationDefaultPageSize, paginationJumperThreshold, paginationPageSizes, type TableDensity } from '@ds/spec';

type TableInstance = Parameters<NonNullable<Parameters<typeof ArcoTable>[0]['ref']> & ((i: never) => void)>[0];

export type TableProps<T = any> = ArcoTableProps<T> & {
  /**
   * 表格密度（规范 · 表格）：紧凑 38 / 适中 46（默认）/ 宽松 54。
   * 也可以直接用组件库的 size：small、mini → 紧凑，default、middle → 适中。
   */
  density?: TableDensity;
};

const densitySize: Record<TableDensity, ArcoTableProps['size']> = {
  compact: 'small',
  default: 'default',
  loose: 'default',
};

/**
 * 分页默认值（规范 · 分页）：统一小号 28、共 N 条、每页 10 / 20 / 50 / 100（默认 20）、超过 10 页显示跳转。
 * 业务传入的 pagination 参数优先。
 */
function withPaginationDefaults<T>(pagination: ArcoTableProps<T>['pagination'], data: T[] | undefined): ArcoTableProps<T>['pagination'] {
  if (pagination === false) return false;
  const own: PaginationProps = typeof pagination === 'object' ? pagination : {};
  const total = own.total ?? data?.length ?? 0;
  const pageSize = own.pageSize ?? own.defaultPageSize ?? paginationDefaultPageSize;
  return {
    size: 'small',
    showTotal: true,
    sizeCanChange: true,
    sizeOptions: [...paginationPageSizes],
    defaultPageSize: paginationDefaultPageSize,
    showJumper: Math.ceil(total / pageSize) > paginationJumperThreshold,
    ...own,
  };
}

function TableInner<T>({ density, size, className, pagination, ...rest }: TableProps<T>, ref: Ref<TableInstance>) {
  const cls = [density === 'loose' ? 'ds-table-loose' : '', className].filter(Boolean).join(' ') || undefined;
  return (
    <ArcoTable<T>
      {...(rest as ArcoTableProps<T>)}
      ref={ref as never}
      size={size ?? (density ? densitySize[density] : undefined)}
      className={cls}
      pagination={withPaginationDefaults(pagination, rest.data)}
    />
  );
}

/** 套件表格：Arco Table + density 参数；其余参数与 Arco 相同 */
export const Table = Object.assign(
  forwardRef(TableInner) as <T = any>(props: TableProps<T> & { ref?: Ref<TableInstance> }) => ReactElement,
  { Summary: ArcoTable.Summary },
);
