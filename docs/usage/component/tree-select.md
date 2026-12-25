# 树选择 TreeSelect

从树形结构中选择

- 看效果：https://shanew923.github.io/design-system/#/component/tree-select
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { TreeSelect } from '@ds/react-arco';
```

## 适用

- 从组织结构中跨分支查找或勾选节点时用树选择，能看到上下级关系。

## 不适用

- 按省市逐级选路径时用级联选择，减少同时显示的分支。
- 选项没有层级时用选择器，避免无意义的展开。

## 规则

- 同名节点显示必要的上级信息，多选时说明父子联动方式。

## 示例

### 基本用法

展开部门树后选择一个部门。

```tsx
import { TreeSelect } from '@ds/react-arco';

export const data = [
  {
    key: 'dept',
    title: '产品中心',
    children: [
      { key: 'design', title: '体验设计' },
      { key: 'dev', title: '产品研发' },
    ],
  },
];

export default function Example() {
  return (
    <TreeSelect treeData={data} placeholder="请选择部门" style={{ width: '100%', maxWidth: 300 }} />
  );
}
```

### 尺寸

迷你

```tsx
<TreeSelect treeData={data} size="mini" style={{width:132}} placeholder="部门" />
```

小号

```tsx
<TreeSelect treeData={data} size="small" style={{width:132}} placeholder="部门" />
```

默认

```tsx
<TreeSelect treeData={data} size="default" style={{width:132}} placeholder="部门" />
```

大号

```tsx
<TreeSelect treeData={data} size="large" style={{width:132}} placeholder="部门" />
```

### 勾选多个部门

```tsx
const tree = [
  {
    key: '0',
    title: '总部',
    children: [
      { key: '0-0', title: '产品部' },
      { key: '0-1', title: '销售部' },
    ],
  },
];

<TreeSelect
  allowClear
  placeholder="请选择部门"
  treeData={tree}
  treeProps={{ defaultExpandedKeys: ['0'] }}
  treeCheckable
/>
```

### 搜索节点

```tsx
const tree = [
  {
    key: '0',
    title: '总部',
    children: [
      { key: '0-0', title: '产品部' },
      { key: '0-1', title: '销售部' },
    ],
  },
];

<TreeSelect
  allowClear
  placeholder="请选择部门"
  treeData={tree}
  treeProps={{ defaultExpandedKeys: ['0'] }}
  showSearch
/>
```

### 独立勾选

```tsx
const tree = [
  {
    key: '0',
    title: '总部',
    children: [
      { key: '0-0', title: '产品部' },
      { key: '0-1', title: '销售部' },
    ],
  },
];

<TreeSelect
  allowClear
  placeholder="请选择部门"
  treeData={tree}
  treeProps={{ defaultExpandedKeys: ['0'] }}
  treeCheckable
  treeCheckStrictly
/>
```

## 属性

### TreeSelect

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `multiple` | `boolean` | - | 是否多选 |
| `defaultValue` | `string \| string[] \| { label: ReactNode; value: string; disabled?: boolean; } \| { label: ReactNode; value: string; disabled?: boolean; }[]` | - | 选择框的默认值 |
| `value` | `string \| string[] \| { label: ReactNode; value: string; disabled?: boolean; } \| { label: ReactNode; value: string; disabled?: boolean; }[]` | - | 选中值 |
| `renderFormat` | `(option: NodeProps \| null, value: string \| LabelValue) => ReactNode` | - | 定制回显内容。返回值将会显示在下拉框内。若 `value` 对应的 `Option` 不存在，则第一个参数是 null |
| `inputValue` | `string` | - | 输入框搜索文本的受控值 |
| `fieldNames` | `TreeProps['fieldNames']` | `DefaultFieldNames` | 指定 key，title，isLeaf，disabled，children 对应的字段 |
| `treeData` | `TreeSelectDataType[]` | - | 数据 |
| `labelInValue` | `boolean` | - | 设置 value 格式。默认是 `string`，设置为 `true` 时候，value 格式为： `{ label: string, value: string }` |
| `unmountOnExit` | `boolean` | - | 是否在隐藏之后销毁 DOM 结构 |
| `treeCheckable` | `boolean` | - | 是否展示复选框 |
| `treeCheckStrictly` | `boolean` | - | 树选项是否严格选中。设置为`true`时候，表示严格选中，不与父节点关联；设置为`false`时候，表示非严格选中，与父节点关联变化 |
| `treeCheckedStrategy` | `all \| parent \| child` | `all` | 定制回显方式 |
| `treeProps` | `Partial<TreeProps>` | - | 可以接受所有 Tree 组件的参数 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以接受所有 Trigger 组件的参数 |
| `triggerElement` | `ReactNode \| ((params: { value: any; }) => ReactNode)` | - | 自定义上方显示元素 |
| `bordered` | `boolean` | `true` | 是否显示边框 |
| `notFoundContent` | `ReactNode` | - | 没有数据时显示的内容 |
| `popupVisible` | `boolean` | - | 控制下拉框的展开收起 |
| `dropdownMenuStyle` | `CSSProperties` | - | 设置下拉框样式 |
| `dropdownRender` | `(dom: ReactNode) => ReactNode` | - | 自定义下拉框展示 |
| `onChange` | `(value: any, extra: { trigger?: NodeProps; checked?: boolean; selected?: boolean; }) => void` | - | 选中值改变的回调 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | - | 弹出框挂载的父节点 |
| `onVisibleChange` | `(visible: boolean) => void` | - | 下拉框收起展开时触发 |
| `filterTreeNode` | `(inputText: any, treeNode: any) => boolean \| void` | - | 根据输入的值筛选数据。接收 `inputText` 和 `treeNode` 两个参数，当 `option` 符合筛选条件时，返回 `true`，反之返回 `false`。treeNode 是树节点。 |
| `loadMore` | `(treeNode: NodeProps, dataRef: any) => void` | - | 动态加载数据 |
| `onSearch` | `(inputValue: string) => void` | - | 自定义搜索方法。未定义的时候将会在已经在数据中进行搜索 |
| `onInputValueChange` | `(value: string, reason: InputValueChangeReason) => void` | - | 输入框搜索文本改变的回调。 |
| `onClear` | `(visible: boolean) => void` | - | 点击清除时触发，参数是当前下拉框的展开状态。 |
| `id` | `string` | - | 元素标识。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `placeholder` | `string` | - | 选择框默认文字。 |
| `showSearch` | `boolean \| { retainInputValue?: boolean; retainInputValueWhileSelect?: boolean; }` | - | 使单选模式可搜索，传入 `{ retainInputValue: true }` 在搜索框聚焦时保留现有内容 传入 `{ retainInputValueWhileSelect: true }` 在多选选择时保留输入框内容。 |
| `size` | `mini \| small \| default \| large` | - | 分别不同尺寸的选择器。对应 `24px`, `28px`, `32px`, `36px` |
| `disabled` | `boolean` | - | 是否为禁用状态。 |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `loading` | `boolean` | - | 是否为加载状态。 |
| `allowClear` | `boolean` | - | 允许清除值。 |
| `maxTagCount` | `number \| 'responsive' \| { count: number \| 'responsive'; render?: (invisibleTagCount: number) => ReactNode; showPopover?: boolean \| Partial<PopoverProps>; }` | - | 最多显示多少个 `tag`，仅在多选或标签模式有效。设置 `responsive` 响应式显示标签数不建议在选项较多时使用，可能存在性能问题， |
| `prefix` | `ReactNode` | - | 前缀。 |
| `suffixIcon` | `ReactNode` | - | 自定义选择框后缀图标。 |
| `arrowIcon` | `ReactNode \| null` | - | 自定义箭头图标，设置为 `null` 不显示箭头图标。 |
| `removeIcon` | `ReactNode \| null` | - | 多选时配置选中项的删除图标。当传入`null`，不显示删除图标。 |
| `clearIcon` | `ReactNode` | - | `allowClear` 时配置清除按钮的图标。 |
| `autoWidth` | `boolean \| { minWidth?: CSSProperties['minWidth']; maxWidth?: CSSProperties['maxWidth']; }` | - | 设置宽度自适应。minWidth 默认为 0，maxWidth 默认为 100% |
| `addBefore` | `ReactNode` | - | 选择框前添加元素 |
| `onClick` | `(e: any) => void` | - | 鼠标点击下拉框时的回调 |
| `onKeyDown` | `(e: any) => void` | - | 键盘输入时的回调 |
| `animation` | `boolean` | `true` | 是否为内部标签变化添加动画。 |
| `renderTag` | `(props: { value: any; label: ReactNode; closable: boolean; onClose: (event: any) => void; }, index: number, values: ObjectValueType[]) => ReactNode` | - | 自定义标签渲染，`props` 为当前标签属性，`index` 为当前标签的顺序，`values` 为所有标签的值. |
| `dragToSort` | `boolean` | - | 是否可以通过拖拽为 Tag 排序 |
