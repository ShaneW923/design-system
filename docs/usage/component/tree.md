# 树 Tree

展开和选择多层级数据

- 看效果：https://shanew923.github.io/design-system/#/component/tree
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Tree } from '@ds/react-arco';
```

## 适用

- 需要反复浏览目录、展开多个部门比较结构时用树，层级关系始终可见。

## 不适用

- 只需把部门填入表单时用树选择，选完释放空间。

## 规则

- 节点使用稳定的唯一键，展开后仍能定位已选项目。

## 示例

### 基本用法

展开组织层级，点击选择部门。

```tsx
import { Tree } from '@ds/react-arco';

const data = [
  {
    key: 'dept',
    title: '产品中心',
    children: [
      { key: 'design', title: '体验设计' },
      { key: 'dev', title: '产品研发' },
    ],
  },
  {
    key: 'ops',
    title: '运营中心',
    children: [
      { key: 'sales', title: '市场运营' },
      { key: 'biz', title: '业务运营' },
    ],
  },
];

export default function Example() {
  return (
    <Tree
      blockNode
      defaultSelectedKeys={['design']}
      defaultExpandedKeys={['dept', 'ops']}
      treeData={data}
    />
  );
}
```

### 选择方式

选择节点

```tsx
<Tree blockNode checkable={false} defaultSelectedKeys={["design"]} defaultExpandedKeys={["dept","ops"]} treeData={data} />
```

勾选节点

```tsx
<Tree blockNode checkable={true} defaultCheckedKeys={["design"]} defaultExpandedKeys={["dept","ops"]} treeData={data} />
```

### 父子联动

```tsx
const departments = [
  {
    key: 'dept',
    title: '产品中心',
    children: [
      { key: 'design', title: '体验设计' },
      { key: 'dev', title: '产品研发' },
    ],
  },
  {
    key: 'ops',
    title: '运营中心',
    children: [
      { key: 'sales', title: '市场运营' },
      { key: 'biz', title: '业务运营' },
    ],
  },
];

<Tree
  blockNode
  defaultExpandedKeys={['dept', 'ops']}
  treeData={departments}
  checkable
  defaultCheckedKeys={['design']}
/>
```

### 独立勾选

```tsx
const departments = [
  {
    key: 'dept',
    title: '产品中心',
    children: [
      { key: 'design', title: '体验设计' },
      { key: 'dev', title: '产品研发' },
    ],
  },
  {
    key: 'ops',
    title: '运营中心',
    children: [
      { key: 'sales', title: '市场运营' },
      { key: 'biz', title: '业务运营' },
    ],
  },
];

<Tree
  blockNode
  defaultExpandedKeys={['dept', 'ops']}
  treeData={departments}
  checkable
  checkStrictly
  defaultCheckedKeys={['dept']}
/>
```

### 层级连线

```tsx
const departments = [
  {
    key: 'dept',
    title: '产品中心',
    children: [
      { key: 'design', title: '体验设计' },
      { key: 'dev', title: '产品研发' },
    ],
  },
  {
    key: 'ops',
    title: '运营中心',
    children: [
      { key: 'sales', title: '市场运营' },
      { key: 'biz', title: '业务运营' },
    ],
  },
];

<Tree blockNode defaultExpandedKeys={['dept', 'ops']} treeData={departments} showLine />
```

## 属性

### Tree

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `height` | `number` | - | 容器高度。 |
| `size` | `mini \| small \| default \| large` | - | 不同尺寸 |
| `blockNode` | `boolean` | - | 是否节点占据一行 |
| `autoExpandParent` | `boolean` | `true` | 是否自动展开父节点 |
| `multiple` | `boolean` | - | 是否支持多选 |
| `checkable` | `boolean` | - | 是否在节点前添加选框 |
| `draggable` | `boolean` | - | 是否可拖拽 |
| `animation` | `boolean` | `true` | 是否开启展开收起的节点动画。 |
| `allowDrop` | `AllowDrop` | `() => true` | 是否允许拖拽时放置在该节点。 (`dragNode` in `2.23.0`) |
| `selectable` | `boolean` | `true` | 是否可以选择 |
| `checkStrictly` | `boolean` | - | 是否取消父子节点关联 |
| `checkedStrategy` | `all \| parent \| child` | `all` | 定制回填方式 <br/> all: 返回所有选中的节点  <br/> parent: 父子节点都选中时只返回父节点 <br/> child: 只返回子节点 |
| `defaultSelectedKeys` | `string[]` | - | 默认选中的树节点 |
| `selectedKeys` | `string[]` | - | 选中的树节点。（受控） |
| `defaultCheckedKeys` | `string[]` | - | 默认选中复选框的树节点 |
| `checkedKeys` | `string[]` | - | 选中复选框的树节点。（受控） |
| `halfCheckedKeys` | `string[]` | - | 半选状态的节点.仅在 checkable 且 checkStrictly 时生效 |
| `defaultExpandedKeys` | `string[]` | - | 默认展开的节点。 |
| `expandedKeys` | `string[]` | - | 展开的节点，(受控)。 |
| `treeData` | `TreeDataType[]` | - | 可以通过传入`treeData`,生成对应的树结构 |
| `fieldNames` | `FieldNamesType` | - | 指定 key，title，isLeaf，disabled，children 对应的字段 |
| `icons` | `((nodeProps: NodeProps) => { dragIcon?: ReactNode; switcherIcon?: ReactNode; loadingIcon?: ReactNode; }) \| { dragIcon?: ReactNode; switcherIcon?: ReactNode; loadingIcon?: ReactNode; }` | `FieldNamesType` | 定制节点图标 |
| `virtualListProps` | `AvailableVirtualListProps` | - | 传递虚拟列表属性，传入此参数以开启虚拟滚动 |
| `renderExtra` | `(props: NodeProps) => ReactNode` | - | 渲染额外节点 |
| `renderTitle` | `(props: NodeProps) => ReactNode` | - | 自定义 title 的渲染 |
| `showLine` | `boolean` | - | 是否展示连接线 |
| `actionOnClick` | `ActionOnClick \| ActionOnClick[]` | - | 点击节点时对应的操作，可以是选中，复选选中，展开/收起 |
| `loadMore` | `(node: NodeInstance) => Promise<void>` | - | 异步加载数据的回调，返回一个 `Promise`。 |
| `onSelect` | `(selectedKeys: string[], extra: { selected: boolean; selectedNodes: NodeInstance[]; node: NodeInstance; e: Event; }) => void` | - | 点击树节点的回调 |
| `onCheck` | `(checkedKeys: string[], extra: { node: NodeInstance; checkedNodes: NodeInstance[]; checked: boolean; halfCheckedKeys: string[]; halfCheckedNodes: NodeInstance[]; e: Event; }) => void` | - | 点击树节点复选框的回调 |
| `onExpand` | `(expandedKeys: string[], exra?: { expanded: boolean; node: NodeInstance; expandedNodes: NodeInstance[]; }) => void` | - | 点击展开/关闭的回调 |
| `onDragStart` | `(e: DragEvent<HTMLSpanElement>, node: NodeInstance) => void` | - | 节点开始拖拽的回调 |
| `onDragEnd` | `(e: DragEvent<HTMLSpanElement>, node: NodeInstance) => void` | - | 节点结束拖拽的回调 |
| `onDragOver` | `(e: DragEvent<HTMLSpanElement>, node: NodeInstance) => void` | - | 节点被拖拽至可释放目标上时的回调 |
| `onDragLeave` | `(e: DragEvent<HTMLSpanElement>, node: NodeInstance) => void` | - | 节点离开可释放目标上时的回调 |
| `onDrop` | `(info: { e: DragEvent<HTMLSpanElement>; dragNode: NodeInstance \| null; dropNode: NodeInstance \| null; dropPosition: number; }) => void` | - | 节点在可释放目标上释放时的回调 |
| `filterNode` | `(node: NodeProps) => boolean` | - | 按条件筛选节点。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `onMouseDown` | `(e: any) => void` | - | 按下鼠标时触发。 |

### Tree.Node

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `title` | `string \| ReactNode` | - | 该节点显示的标题 |
| `selectable` | `boolean` | `true` | 是否允许选中 |
| `disabled` | `boolean` | - | 是否禁用节点 |
| `disableCheckbox` | `boolean` | - | 是否禁用复选框 |
| `icon` | `ReactNode` | - | 该节点个性化显示的图标 |
| `checkable` | `boolean` | - | 是否显示多选框 |
| `isLeaf` | `boolean` | - | 是否是叶子节点。动态加载时有效 |
| `icons` | `TreeProps['icons']` | - | 定制节点图标，优先级高于 Tree。同时设置 Tree 上的 icons 属性时候，将会进行合并。 |
| `draggable` | `boolean` | - | 当前节点是否可拖拽 |
