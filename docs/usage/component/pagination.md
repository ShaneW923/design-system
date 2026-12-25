# 分页 Pagination

用页码按钮浏览数据和调整每页条数

- 看效果：https://shanew923.github.io/design-system/#/component/pagination
- 尺寸、颜色和改动：[pagination.md](../../components/pagination.md)

## 引用

```tsx
import { Pagination } from '@ds/react-arco';
```

## 适用

- 记录较多且需要定位到特定页时用分页，用户可返回先前位置。

## 不适用

- 少量连续动态用列表直接展示，避免额外翻页。

## 示例

### 基本用法

每页显示二十条记录，点击页码切换。

```tsx
import { Pagination } from '@ds/react-arco';

export default function Example() {
  return <Pagination size="small" total={96} defaultPageSize={20} />;
}
```

### 形式

常规

```tsx
<Pagination simple={false} size="small" total={96} defaultPageSize={20} defaultCurrent={2} />
```

简洁

```tsx
<Pagination simple={true} size="small" total={96} defaultPageSize={20} defaultCurrent={2} />
```

### 表格下方

```tsx
import { Table } from '@ds/react-arco';

const pagedRows = Array.from({ length: 500 }, (_, index) => ({
  key: String(index),
  name: `项目 ${index + 1}`,
  owner: '张三',
}));

<Table
  columns={[
    { title: '名称', dataIndex: 'name' },
    { title: '负责人', dataIndex: 'owner' },
  ]}
  data={pagedRows}
  pagination={{ sizeOptions: [10, 20, 50, 100] }}
  scroll={{ y: 200 }}
/>
```

### 少量数据

```tsx
import { Pagination, Space } from '@ds/react-arco';

<Space direction="vertical" size={24}>
  <Pagination total={60} />
  <Pagination total={10} />
</Space>
```

## 属性

### Pagination

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `pageItemStyle` | `CSSProperties` | - | 分页按钮样式 |
| `activePageItemStyle` | `CSSProperties` | - | 被选中的分页按钮样式 |
| `current` | `number` | - | 当前页 |
| `pageSize` | `number` | - | 每页数据条数 |
| `total` | `number` | - | 数据总数 |
| `defaultCurrent` | `number` | - | 当前页默认值 |
| `defaultPageSize` | `number` | `20` | 默认每页数据条数 |
| `disabled` | `boolean` | - | 是否禁用 |
| `hideOnSinglePage` | `boolean` | - | 是否在只有一页的情况下隐藏 |
| `itemRender` | `(page: number, type: 'page' \| 'more' \| 'prev' \| 'next', originElement: ReactNode) => ReactNode` | - | 定制分页按钮的结构 |
| `size` | `mini \| small \| default \| large` | `small` | 分页器尺寸 |
| `showTotal` | `boolean \| ((total: number, range: number[]) => ReactNode)` | - | 是否显示数据总数 |
| `sizeCanChange` | `boolean` | - | 是否可以改变每页条数 |
| `sizeOptions` | `number[]` | `[10,20,50,100]` | 每页可以显示数据条数 |
| `bufferSize` | `number` | `2` | `current` 页与 `...` 之间的页码个数 |
| `onChange` | `(pageNumber: number, pageSize: number) => void` | - | 变化时的回调 |
| `onPageSizeChange` | `(size: number, current: number) => void` | - | pageSize 变化时的回调 |
| `pageSizeChangeResetCurrent` | `boolean` | `true` | `pageSize` 改变的时候重置当前页码为 `1` |
| `simple` | `boolean` | - | 是否应用精简分页模式 |
| `showJumper` | `boolean` | - | 是否显示快速跳转到某页，在 `simple` 模式下默认为 true |
| `showMore` | `boolean` | - | 是否显示更多页码提示（当尚无法计算数据总数时可以使用） |
| `selectProps` | `Partial<SelectProps>` | - | 用于配置弹出框的属性 |
| `icons` | `{ prev?: ReactNode; next?: ReactNode; more?: ReactNode; }` | - | 设置分页器的图标 |
| `mini` | `boolean` | - | 是否使用迷你尺寸。 |
