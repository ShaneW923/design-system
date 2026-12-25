# 提及 Mentions

输入时引用成员

- 看效果：https://shanew923.github.io/design-system/#/component/mentions
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Mentions } from '@ds/react-arco';
```

## 适用

- 在评论正文中引用成员时用提及，名字保留在讨论上下文里。

## 不适用

- 表单里单独指定负责人时用选择器，方便校验成员身份。

## 规则

- 候选中有同名成员时附上部门，避免误选。

## 示例

### 基本用法

输入 @ 选择正在讨论的成员。

```tsx
import { Mentions } from '@ds/react-arco';

export default function Example() {
  return (
    <Mentions
      options={['林宁', '陈晨']}
      placeholder="输入 @ 提及成员"
      style={{ width: '100%', maxWidth: 350 }}
    />
  );
}
```

### 状态

错误

```tsx
<Mentions options={["林宁","陈晨"]} status="error" defaultValue="@林宁 请确认揽收时间。" />
```

警告

```tsx
<Mentions options={["林宁","陈晨"]} status="warning" defaultValue="@林宁 请确认揽收时间。" />
```

### 关联任务

```tsx
<Mentions
  prefix="#"
  options={['核对订单', '打印面单', '联系揽收']}
  placeholder="输入 # 关联任务"
/>
```

### 多行留言

```tsx
const members = ['林宁', '陈晨', '周晴', '王凡', '赵琳', '孙羽', '郑浩', '刘茜'];

<Mentions
  options={members}
  autoSize={{ minRows: 3, maxRows: 5 }}
  maxLength={80}
  showWordLimit
  placeholder="留言，输入 @ 提及成员"
/>
```

## 属性

### Mentions

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `maxLength` | `number` | - | 允许输入的最大长度。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `value` | `string` | - | 输入框的值 |
| `defaultValue` | `string` | - | 输入框默认值 |
| `options` | `(string \| number \| { label: ReactNode \| string; value: string \| number; disabled?: boolean; })[]` | - | 下拉框可选项 |
| `prefix` | `string \| string[]` | ``@`` | 触发关键字 |
| `split` | `string` | - | 选中项前后分隔符 |
| `alignTextarea` | `boolean` | `true` | 弹出框是否与输入框对齐 |
| `position` | `top \| tl \| tr \| bottom \| bl \| br` | `bl` | 下拉框的弹出位置 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以接受所有 Trigger 组件的 Props |
| `notFoundContent` | `ReactNode` | - | 下拉列表没有数据时显示的内容 |
| `getPopupContainer` | `(node: HTMLElement) => HTMLElement` | - | 弹出框挂载的父节点 |
| `filterOption` | `false \| ((inputValue: string, option: any) => boolean)` | - | 是否根据输入的值筛选数据，可传入函数自定义过滤逻辑。 |
| `onChange` | `(value: string) => void` | - | 输入改变时的回调 |
| `onSearch` | `(text: string, prefix: string) => void` | - | 搜索时的回调 |
| `onFocus` | `(e: any) => void` | - | 聚焦时的回调 |
| `onBlur` | `(e: any) => void` | - | 失焦时的回调 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `disabled` | `boolean` | - | 是否禁用 |
| `placeholder` | `string` | - | 输入框提示文字 |
| `allowClear` | `boolean` | - | 允许清空输入框 |
| `status` | `error \| warning` | - | 状态 |
| `onClear` | `() => void` | - | 点击清除按钮的回调 |
| `onPressEnter` | `(e: any) => void` | - | 按下回车键的回调 |
| `showWordLimit` | `boolean` | - | 是否显示字数限制。 |
| `clearIcon` | `ReactNode` | - | `allowClear` 时配置清除按钮的图标。 |
| `wrapperStyle` | `CSSProperties` | - | 开启字数统计之后，会在 `textarea` 标签外包一层 `div`，`wrapperStyle` 用来配置这个 `div` 的样式。 |
| `autoSize` | `boolean \| { minRows?: number; maxRows?: number; }` | - | 是否自动调整输入框的高度 |
| `wordLimitPosition` | `inside \| outside` | - | 字数统计的位置 |
