# 级联选择 Cascader

按层级选择关联选项

- 看效果：https://shanew923.github.io/design-system/#/component/cascader
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Cascader } from '@ds/react-arco';
```

## 适用

- 省市区等需要逐级缩小范围时用级联选择，选项随上一级变化。

## 不适用

- 单层固定选项用选择器，减少展开次数。
- 需跨分支比较或勾选部门时用树选择，同时显示多个分支。

## 规则

- 上级变化后清除不再有效的下级选项。

## 示例

### 基本用法

先选省份再选城市。

```tsx
import { Cascader } from '@ds/react-arco';

export const options = [
  {
    label: '浙江',
    value: 'zj',
    children: [
      { label: '杭州', value: 'hz' },
      { label: '宁波', value: 'nb' },
    ],
  },
  {
    label: '广东',
    value: 'gd',
    children: [
      { label: '深圳', value: 'sz' },
      { label: '广州', value: 'gz' },
    ],
  },
];

export default function Example() {
  return (
    <Cascader options={options} placeholder="请选择省市" style={{ width: '100%', maxWidth: 300 }} />
  );
}
```

### 尺寸

迷你

```tsx
<Cascader options={options} size="mini" style={{width:132}} placeholder="省市" />
```

小号

```tsx
<Cascader options={options} size="small" style={{width:132}} placeholder="省市" />
```

默认

```tsx
<Cascader options={options} size="default" style={{width:132}} placeholder="省市" />
```

大号

```tsx
<Cascader options={options} size="large" style={{width:132}} placeholder="省市" />
```

### 任意层级

```tsx
const regions = [
  {
    value: 'gd',
    label: '广东',
    children: [
      {
        value: 'sz',
        label: '深圳',
        children: [
          { value: 'ns', label: '南山区' },
          { value: 'ft', label: '福田区' },
        ],
      },
      { value: 'gz', label: '广州', children: [{ value: 'th', label: '天河区' }] },
    ],
  },
  {
    value: 'zj',
    label: '浙江',
    children: [{ value: 'hz', label: '杭州', children: [{ value: 'xh', label: '西湖区' }] }],
  },
];

<Cascader
  allowClear
  options={regions}
  placeholder="请选择地区"
  changeOnSelect
/>
```

### 多选地区

```tsx
const regions = [
  {
    value: 'gd',
    label: '广东',
    children: [
      {
        value: 'sz',
        label: '深圳',
        children: [
          { value: 'ns', label: '南山区' },
          { value: 'ft', label: '福田区' },
        ],
      },
      { value: 'gz', label: '广州', children: [{ value: 'th', label: '天河区' }] },
    ],
  },
  {
    value: 'zj',
    label: '浙江',
    children: [{ value: 'hz', label: '杭州', children: [{ value: 'xh', label: '西湖区' }] }],
  },
];

<Cascader
  allowClear
  options={regions}
  placeholder="请选择地区"
  mode="multiple"
  maxTagCount={1}
/>
```

### 搜索地区

```tsx
const regions = [
  {
    value: 'gd',
    label: '广东',
    children: [
      {
        value: 'sz',
        label: '深圳',
        children: [
          { value: 'ns', label: '南山区' },
          { value: 'ft', label: '福田区' },
        ],
      },
      { value: 'gz', label: '广州', children: [{ value: 'th', label: '天河区' }] },
    ],
  },
  {
    value: 'zj',
    label: '浙江',
    children: [{ value: 'hz', label: '杭州', children: [{ value: 'xh', label: '西湖区' }] }],
  },
];

<Cascader allowClear options={regions} placeholder="请选择地区" showSearch />
```

## 属性

### Cascader

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `defaultValue` | `(string \| string[])[]` | - | 选择框的默认值 |
| `inputValue` | `string` | - | 输入框的值 |
| `value` | `(string \| string[])[]` | - | 选中值 |
| `options` | `T[]` | `[]` | 级联数据 |
| `trigger` | `TriggerProps['trigger']` | - | 浮层触发方式。 |
| `expandTrigger` | `click \| hover` | `click` | 展开下一级方式 |
| `changeOnSelect` | `boolean` | - | 每当选择的时候，值都会发生改变。多选时如果设置为`true`，会取消父子关系的关联。(默认只有在选择完成的时候，值才会更新) |
| `showEmptyChildren` | `boolean` | - | 是否在非动态加载时，选中项children为[]的时候渲染下一级节点。 |
| `unmountOnExit` | `boolean` | - | 是否在隐藏之后销毁DOM结构，默认为 `true`。如果是动态加载时，默认为`false`。 |
| `mode` | `'multiple'` | - | 是否开启多选 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以接受所有 Trigger 组件的 Props |
| `showSearch` | `boolean \| { panelMode?: 'cascader' \| 'select'; renderOption?: (inputValue: string, option: NodeProps<T>, options: extraOptions) => ReactNode; retainInputValue?: boolean; retainInputValueWhileSelect?: boolean; }` | - | 使单选模式可搜索，传入 `{ retainInputValue: true }` 在搜索框聚焦时保留现有内容 传入 `{ retainInputValueWhileSelect: true }` 在多选选择时保留输入框内容。 传入 `{ panelMode: 'select' }` 以搜索面板形式展示可选项 (`2.39.0`) `renderOption` 自定义渲染搜索项 (`2.39.0`) |
| `notFoundContent` | `ReactNode` | - | 没有数据时显示的内容 |
| `fieldNames` | `FieldNamesType` | `DefaultFieldNames` | 指定label，value，isLeaf，disabled，children 对应的字段 |
| `popupVisible` | `boolean` | - | 控制下拉框的展开收起 |
| `defaultPopupVisible` | `boolean` | - | 默认下拉框的展开收起状态 |
| `checkedStrategy` | `parent \| child` | `child` | 定制回填方式 <br/> parent: 子节点都被选中时候返回父节点 <br/> child: 返回子节点 |
| `dropdownMenuClassName` | `string \| string[]` | - | 自定义下拉列表类名 |
| `dropdownMenuColumnStyle` | `CSSProperties` | - | 菜单列样式 |
| `virtualListProps` | `Pick<VirtualListProps<any>, 'threshold' \| 'isStaticItemHeight'>` | - | 传递虚拟滚动属性。开启虚拟滚动后，每列级联菜单的会存在默认宽度，可通过 `dropdownMenuColumnStyle` 进行样式调整 |
| `defaultActiveFirstOption` | `boolean` | `true` | 是否默认高亮搜索结果第一个选项。 |
| `dropdownRender` | `(menu: ReactNode) => ReactNode` | - | 自定义下拉菜单的展示。 |
| `dropdownColumnRender` | `(menu: ReactNode, level: number) => ReactNode` | - | 自定义下拉菜单每一列的展示。 |
| `filterOption` | `(inputValue: string, option: NodeProps<T>) => boolean` | - | 默认搜索从 `label` 属性中进行关键字搜索。通过该方法可以自定义搜索逻辑 |
| `renderOption` | `(option: NodeProps<T>, level: number) => ReactNode` | - | 自定义展示 `option` |
| `renderFooter` | `(level: number, activeOption: NodeProps<T> \| null) => ReactNode` | - | 定义每一层级的 `footer`。参数：level: 当前层级, activeOption: 当前点击的节点。返回 `null` 不展示 |
| `renderFormat` | `(valueShow: any[], options?: OptionProps[]) => ReactNode` | - | 格式化显示内容。 |
| `onSearch` | `(inputValue: string, reason: InputValueChangeReason) => void` | - | 搜索时的回调。(reason in `2.34.0`) |
| `onChange` | `(value: (string \| string[])[], selectedOptions: any, extra: { dropdownVisible?: boolean; }) => void` | - | 点击选择框的回调。 |
| `onInputValueChange` | `(inputValue: string, reason: InputValueChangeReason) => void` | - | inputValue改变时的回调 |
| `getPopupContainer` | `(node: HTMLElement) => Element` | - | 弹出框挂在的父节点 |
| `loadMore` | `(pathValue: string[], level: number) => Promise<T[]>` | - | 动态加载数据。pathValue: 当前选中项的路径 value； level: 选中项层级。 |
| `onVisibleChange` | `(visible: boolean) => void` | - | 下拉框收起展开时触发。 |
| `onClear` | `(visible: boolean) => void` | - | 点击清除时触发，参数是当前下拉框的展开状态。 |
| `icons` | `{ loading?: ReactNode; checked?: ReactNode; next?: ReactNode; }` | - | 图标配置。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `id` | `string` | - | 元素标识。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `prefix` | `ReactNode` | - | 前缀。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `onKeyDown` | `(e: any) => void` | - | 键盘输入时的回调 |
| `onClick` | `(e: any) => void` | - | 鼠标点击下拉框时的回调 |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `animation` | `boolean` | `true` | 是否为内部标签变化添加动画。 |
| `renderTag` | `(props: { value: any; label: ReactNode; closable: boolean; onClose: (event: any) => void; }, index: number, values: ObjectValueType[]) => ReactNode` | - | 自定义标签渲染，`props` 为当前标签属性，`index` 为当前标签的顺序，`values` 为所有标签的值. |
| `dragToSort` | `boolean` | - | 是否可以通过拖拽为 Tag 排序 |
| `size` | `mini \| small \| default \| large` | - | 分别不同尺寸的选择器。对应 `24px`, `28px`, `32px`, `36px` |
| `disabled` | `boolean` | - | 是否为禁用状态。 |
| `placeholder` | `string` | - | 选择框默认文字。 |
| `allowClear` | `boolean` | - | 允许清除值。 |
| `status` | `error \| warning` | - | 状态 |
| `autoWidth` | `boolean \| { minWidth?: CSSProperties['minWidth']; maxWidth?: CSSProperties['maxWidth']; }` | - | 设置宽度自适应。minWidth 默认为 0，maxWidth 默认为 100% |
| `addBefore` | `ReactNode` | - | 选择框前添加元素 |
| `clearIcon` | `ReactNode` | - | `allowClear` 时配置清除按钮的图标。 |
| `loading` | `boolean` | - | 是否为加载状态。 |
| `bordered` | `boolean` | `true` | 是否需要边框 |
| `maxTagCount` | `number \| 'responsive' \| { count: number \| 'responsive'; render?: (invisibleTagCount: number) => ReactNode; showPopover?: boolean \| Partial<PopoverProps>; }` | - | 最多显示多少个 `tag`，仅在多选或标签模式有效。设置 `responsive` 响应式显示标签数不建议在选项较多时使用，可能存在性能问题， |
| `suffixIcon` | `ReactNode` | - | 自定义选择框后缀图标。 |
| `arrowIcon` | `ReactNode \| null` | - | 自定义箭头图标，设置为 `null` 不显示箭头图标。 |
| `removeIcon` | `ReactNode \| null` | - | 多选时配置选中项的删除图标。当传入`null`，不显示删除图标。 |
