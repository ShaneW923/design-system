# 数据穿梭框 Transfer

在两组数据中移动选项

- 看效果：https://shanew923.github.io/design-system/#/component/transfer
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Transfer } from '@ds/react-arco';
```

## 适用

- 批量分配成员且需要对照已选和未选时用穿梭框，便于双向调整。

## 不适用

- 只选少量固定选项时用复选框，减少移动步骤。

## 规则

- 移动前后保留清晰的列表标题和已选数量。

## 示例

### 基本用法

在候选与已选成员间移动人员。

```tsx
import { Transfer } from '@ds/react-arco';

const members = ['林宁', '陈晨', '周晴', '王凡', '赵琳', '郑浩'].map((name) => ({
  key: name,
  value: name,
}));

export default function Example() {
  return (
    <Transfer
      showSearch
      titleTexts={['候选', '已选']}
      dataSource={members}
      defaultTargetKeys={['陈晨', '周晴']}
    />
  );
}
```

### 状态

可选

```tsx
<Transfer titleTexts={["待选","已选"]} dataSource={members} defaultTargetKeys={["周晴"]} />
```

禁用

```tsx
<Transfer disabled titleTexts={["待选","已选"]} dataSource={members} defaultTargetKeys={["周晴"]} />
```

### 搜索成员

```tsx
const members = ['林宁', '陈晨', '周晴', '王凡', '赵琳', '孙羽', '郑浩', '刘茜'];

const people = members.map((value) => ({ key: value, value }));

<Transfer
  titleTexts={['候选', '已选']}
  dataSource={people}
  defaultTargetKeys={['周晴', '陈晨']}
  showSearch
/>
```

### 单向移入

```tsx
const members = ['林宁', '陈晨', '周晴', '王凡', '赵琳', '孙羽', '郑浩', '刘茜'];

const people = members.map((value) => ({ key: value, value }));

<Transfer
  titleTexts={['候选', '已选']}
  dataSource={people}
  defaultTargetKeys={['周晴', '陈晨']}
  oneWay
/>
```

### 精简模式

```tsx
const members = ['林宁', '陈晨', '周晴', '王凡', '赵琳', '孙羽', '郑浩', '刘茜'];

const people = members.map((value) => ({ key: value, value }));

<Transfer
  titleTexts={['候选', '已选']}
  dataSource={people}
  defaultTargetKeys={['周晴', '陈晨']}
  simple
/>
```

### 分页选择

```tsx
const members = ['林宁', '陈晨', '周晴', '王凡', '赵琳', '孙羽', '郑浩', '刘茜'];

const people = members.map((value) => ({ key: value, value }));

<Transfer
  titleTexts={['候选', '已选']}
  dataSource={people}
  defaultTargetKeys={['周晴', '陈晨']}
  pagination={{ pageSize: 3 }}
/>
```

## 属性

### Transfer

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `prefixCls` | `string` | - | 样式类名前缀。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `children` | `(props: TransferCustomListProps) => ReactNode` | - | 自定义列表渲染函数 |
| `dataSource` | `TransferItem[]` | - | 穿梭框数据源，其中一部分会被渲染到左边一栏，targetKeys 中指定的除外 |
| `defaultTargetKeys` | `string[]` | `[]` | 默认的 `targetKeys` |
| `defaultSelectedKeys` | `string[]` | `[]` | 默认的 `selectKeys` |
| `targetKeys` | `string[]` | - | 渲染到右边一栏数据的 key 集合 |
| `selectedKeys` | `string[]` | - | 当前应该有哪些项被选中 |
| `titleTexts` | `Array<TransferListTitle>` | `['Source', 'Target']` | 穿梭框左右栏标题数组。(函数写法 `2.18.0` 开始支持) |
| `operationTexts` | `string[] \| ReactNode[]` | - | 穿梭按钮的文案数组，顺序从上至下 |
| `disabled` | `boolean` | - | 禁用穿梭框 |
| `oneWay` | `boolean` | - | 单向 |
| `simple` | `boolean \| { retainSelectedItems?: boolean; }` | - | 简单模式 |
| `draggable` | `boolean` | - | 列表内条目是否可拖拽 |
| `operationStyle` | `CSSProperties` | - | 穿梭中间操作部分的样式 |
| `virtualListProps` | `AvailableVirtualListProps` | - | 传递虚拟滚动属性。 |
| `render` | `(item: TransferItem) => any` | - | 每行数据渲染函数 |
| `filterOption` | `(inputValue: string, item: TransferItem) => boolean` | `(inputValue, item) => item.value.indexOf(inputValue) !== -1` | 搜索框筛选算法 |
| `onChange` | `(newTargetKeys: string[], direction: 'source' \| 'target', moveKeys: string[]) => void` | - | 选中项在两栏之间转移时的回调 |
| `onSelectChange` | `(leftSelectedKeys: string[], rightSelectedKeys: string[]) => void` | - | 数据项选中状态发生改变的回调 |
| `onSearch` | `(value: string, type?: 'source' \| 'target') => void` | - | 搜索框输入进行搜索时回调函数 |
| `onResetData` | `() => void` | - | 点击重置按钮后的回调 |
| `onDragStart` | `(e: DragEvent<HTMLSpanElement>, item: TransferItem) => void` | - | 节点开始拖拽的回调 |
| `onDragEnd` | `(e: DragEvent<HTMLSpanElement>, item: TransferItem) => void` | - | 节点结束拖拽的回调 |
| `onDragLeave` | `(e: DragEvent<HTMLSpanElement>, item: TransferItem) => void` | - | 节点离开可释放目标上时的回调 |
| `onDragOver` | `(e: DragEvent<HTMLSpanElement>, item: TransferItem) => void` | - | 节点被拖拽至可释放目标上时的回调 |
| `onDrop` | `(info: { e: DragEvent<HTMLSpanElement>; dragItem: TransferItem; dropItem: TransferItem; dropPosition: number; }) => void` | - | 节点在可释放目标上释放时的回调 |
| `searchPlaceholder` | `string \| string[]` | - | 搜索框默认提示文字，通过数组为左右列表传入不同属性 |
| `showSearch` | `boolean \| InputProps \| Array<boolean \| InputProps>` | - | 左右两栏是否显示搜索框，通过数组为左右列表传入不同属性 |
| `showFooter` | `boolean \| ReactNode \| Array<boolean \| ReactNode>` | - | 左右两栏是否显示底部重置按钮，通过数组为左右列表传入不同属性 |
| `pagination` | `boolean \| PaginationProps \| Array<boolean \| PaginationProps>` | - | 是否使用翻页，也可传入 `Pagination` 的配置，通过数组为左右列表传入不同属性 |
| `listStyle` | `CSSProperties \| CSSProperties[]` | - | 左右两栏框的样式，通过数组为左右列表传入不同属性 |
