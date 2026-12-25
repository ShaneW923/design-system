# 标签输入框 InputTag

输入多个标签

- 看效果：https://shanew923.github.io/design-system/#/component/input-tag
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { InputTag } from '@ds/react-arco';
```

## 适用

- 可自由新增多个关键词时用标签输入框，便于单独删除或修改。

## 不适用

- 只能选已有分类时用多选选择器，避免生成重复名称。

## 规则

- 提示如何结束输入，提交前去除空白和重复项。

## 示例

### 基本用法

回车添加关键词，逐项移除。

```tsx
import { InputTag } from '@ds/react-arco';

export default function Example() {
  return (
    <InputTag
      defaultValue={['采购', '销售']}
      placeholder="输入关键词后回车"
      style={{ width: '100%', maxWidth: 350 }}
    />
  );
}
```

### 尺寸

迷你

```tsx
<InputTag size="mini" style={{width:132}} defaultValue={["销售"]} />
```

小号

```tsx
<InputTag size="small" style={{width:132}} defaultValue={["销售"]} />
```

默认

```tsx
<InputTag size="default" style={{width:132}} defaultValue={["销售"]} />
```

大号

```tsx
<InputTag size="large" style={{width:132}} defaultValue={["销售"]} />
```

### 批量粘贴

```tsx
<InputTag allowClear placeholder="添加标签" tokenSeparators={[',', '，']} />
```

### 折叠多项

```tsx
<InputTag
  allowClear
  placeholder="添加标签"
  maxTagCount={2}
  defaultValue={['采购', '销售', '运营', '财务']}
/>
```

### 拖动排序

```tsx
<InputTag
  allowClear
  placeholder="添加标签"
  dragToSort
  defaultValue={['采购', '销售', '运营']}
/>
```

## 属性

### InputTag

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `size` | `mini \| small \| default \| large` | - | 不同尺寸 |
| `placeholder` | `string` | - | 预设文案 |
| `error` | `boolean` | - | 是否是错误状态.(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `disabled` | `boolean` | - | 是否禁用 |
| `autoFocus` | `boolean` | - | 自动聚焦 |
| `readOnly` | `boolean` | - | 是否只读 |
| `allowClear` | `boolean` | - | 是否允许清除 |
| `animation` | `boolean` | `true` | 是否为内部标签变化添加动画。 |
| `saveOnBlur` | `boolean` | - | 是否在失焦时自动存储正在输入的文本 |
| `defaultValue` | `T[]` | - | 默认值 |
| `value` | `T[]` | - | 控件值 |
| `inputValue` | `string` | - | 控件的输入框内的值 |
| `labelInValue` | `boolean` | - | 设置传入和回调出的值均为 `{ label: '', value: ''}` 格式。 |
| `dragToSort` | `boolean` | - | 是否可以通过拖拽为 Tag 排序 |
| `maxTagCount` | `number \| 'responsive' \| { count: number \| 'responsive'; render?: (invisibleTagCount: number, value: T[]) => ReactNode; popoverProps?: Partial<PopoverProps>; }` | - | 最多显示多少个 `tag` |
| `prefix` | `ReactNode` | - | 添加前缀文字或者图标 |
| `suffix` | `ReactNode` | - | 后缀 |
| `addBefore` | `ReactNode` | - | 输入框前添加元素 |
| `addAfter` | `ReactNode` | - | 输入框后添加元素 |
| `icon` | `{ removeIcon?: ReactNode; clearIcon?: ReactNode; }` | - | 自定义图标 |
| `tokenSeparators` | `string[]` | - | 触发自动分词的分隔符 |
| `validate` | `(inputValue: string, values: T[]) => boolean \| Promise<boolean> \| T \| Promise<T>` | `(inputValue, values) => inputValue && values.every((item) => item !== inputValue)` | 校验函数，默认在 按下enter时候触发。 |
| `renderTag` | `(props: { value: any; label: ReactNode; closable: boolean; onClose: (event: any) => void; }, index: number, values: ObjectValueType[]) => ReactNode` | - | 自定义标签渲染，`props` 为当前标签属性，`index` 为当前标签的顺序，`values` 为所有标签的值. |
| `onRemove` | `(value: T, index: number, event: any) => void` | - | 移除某一个标签时改变时触发 |
| `onChange` | `(value: T[], reason: ValueChangeReason) => void` | - | 控件值改变时触发 |
| `onBlur` | `(e: any) => void` | - | 失去焦点时候触发 |
| `onFocus` | `(e: any) => void` | - | 聚焦时触发 |
| `onPressEnter` | `(e: any) => void` | - | 按 enter 键触发 |
| `onInputChange` | `(inputValue: string, event?: any) => void` | - | 输入框文本改变的回调。 |
| `onKeyDown` | `(e: any) => void` | - | 键盘事件回调 |
| `onPaste` | `(e: any) => void` | - | 输入框文本粘贴的回调。 |
| `onClear` | `() => void` | - | 点击清除按钮的回调 |
| `onClick` | `(e: any) => void` | - | 单击组件的回调。 |
| `tagClassName` | `string` | - | 标签的样式类名。 |
| `disableInput` | `boolean` | - | 是否禁止输入。 |
