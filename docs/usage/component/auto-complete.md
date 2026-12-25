# 自动补全 AutoComplete

输入时匹配候选项

- 看效果：https://shanew923.github.io/design-system/#/component/auto-complete
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { AutoComplete } from '@ds/react-arco';
```

## 适用

- 名称可以自由填写且有常用候选时用自动补全，减少重复输入。

## 不适用

- 必须从固定值中选取时用选择器，避免输入无效值。
- 必须逐级选定所属区域时用级联选择，保留完整路径。

## 规则

- 建议随输入更新，未匹配时保留原文字。

## 示例

### 基本用法

输入城市时允许保留候选外的文字。

```tsx
import { AutoComplete } from '@ds/react-arco';

export default function Example() {
  return (
    <AutoComplete
      style={{ width: '100%', maxWidth: 300 }}
      placeholder="输入或选择城市"
      data={['北京', '上海', '杭州']}
    />
  );
}
```

### 状态

可用

```tsx
<AutoComplete disabled={false} allowClear defaultValue="上海" data={["北京","上海","杭州"]} placeholder="输入或选择城市" />
```

禁用

```tsx
<AutoComplete disabled={true} allowClear defaultValue="上海" data={["北京","上海","杭州"]} placeholder="输入或选择城市" />
```

### 限定候选项

```tsx
const cities = ['北京', '上海', '广州', '深圳', '杭州', '宁波'];

<AutoComplete
  strict
  placeholder="从建议中选取城市"
  data={cities}
  allowClear
/>
```

### 邮箱补全

```tsx
import { useState } from 'react';
import { AutoComplete } from '@ds/react-arco';

function EmailSuggestions() {
  const [email, setEmail] = useState('');
  const user = email.split('@')[0];
  return (
    <AutoComplete
      allowClear
      placeholder="输入用户名"
      value={email}
      onChange={setEmail}
      data={
        user
          ? ['example.com', 'example.org', 'example.net'].map((domain) => user + '@' + domain)
          : []
      }
    />
  );
}
```

## 属性

### AutoComplete

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `disabled` | `boolean` | - | 是否禁用 |
| `children` | `ReactNode` | - | 自定义输入框/数据源 |
| `allowClear` | `boolean` | - | 是否允许一键清除 |
| `data` | `(string \| { value: string; name: string; [key: string]: any; } \| ReactNode)[]` | - | 自动完成的数据源 |
| `placeholder` | `string` | - | 输入框提示 |
| `defaultValue` | `string` | - | 自动补全组件的默认值 |
| `value` | `string` | - | 自动补全组件的值（受控模式） |
| `error` | `boolean` | - | 是否是错误状态。(废弃，下个大版本移除，使用 status='error' 替代) |
| `status` | `error \| warning` | - | 状态 |
| `strict` | `boolean` | - | `strict: true` 的时候大小写敏感 |
| `loading` | `boolean` | - | 是否处于加载状态。 |
| `triggerElement` | `ReactElement \| (({ value }: { value: any; }) => ReactElement)` | `<Input />` | 自定义触发元素 |
| `onSearch` | `(value: string) => void` | - | 搜索补全时的回调 |
| `onSelect` | `(value: string, option: OptionInfo) => void` | - | 点击补全项时的回调 |
| `onChange` | `(value: string, option?: OptionInfo) => void` | - | 输入或者点击补全项，value 改变时的回调（仅在点击补全项时存在第二个参数） |
| `onPressEnter` | `(event: any, activeOption?: OptionInfo) => void` | - | 按下回车键的回调 |
| `onFocus` | `(event: any) => void` | - | 聚焦时的回调 |
| `onBlur` | `(event: any) => void` | - | 失去焦点的回调 |
| `virtualListProps` | `AvailableVirtualListProps` | - | 传递虚拟滚动属性。 |
| `inputProps` | `Partial<InputProps>` | - | 传递 Input 组件的属性。 |
| `filterOption` | `boolean \| ((inputValue: string, option: ReactElement) => boolean)` | `true` | 是否根据输入的值筛选数据。如果传入函数的话，接收 `inputValue` 和 `option` 两个参数，当option符合筛选条件时，返回 `true`，反之返回 `false`。 |
| `dropdownRender` | `(menu: ReactNode) => ReactNode` | - | 自定义弹出内容。 |
| `triggerProps` | `Partial<TriggerProps>` | - | 可以接受所有 `Trigger` 的 `Props` |
| `getPopupContainer` | `(node: HTMLElement) => Element` | - | 弹出框挂载的父节点。 |
| `defaultActiveFirstOption` | `boolean` | `true` | 是否默认高亮第一个选项 |
