# 链接 Link

跳转到其他页面或执行轻量操作

- 看效果：https://shanew923.github.io/design-system/#/component/link
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Link, Modal } from '@ds/react-arco';
```

## 适用

- 跳转详情或打开帮助文档时用链接，文字说明目的地。

## 不适用

- 保存或提交时用按钮，让用户知道点击会改变数据。

## 规则

- 用目标页面的名称作链接文字，避免含义不明的“点击这里”。

## 示例

### 基本用法

跳转到具体页面，文字说明会看到什么。

```tsx
import { Link } from '@ds/react-arco';

export default function Example() {
  return <Link>查看项目</Link>;
}
```

### 语义

默认

```tsx
<Link role="button" tabIndex={0} onClick={showDetails}>查看详情</Link>
```

警告

```tsx
<Link role="button" tabIndex={0} onClick={showDetails} status="warning">查看详情</Link>
```

危险

```tsx
<Link role="button" tabIndex={0} onClick={showDetails} status="error">查看详情</Link>
```

### 状态

可用

```tsx
<Link role="button" tabIndex={0} onClick={showDetails}>项目详情</Link>
```

禁用

```tsx
<Link disabled>项目详情</Link>
```

## 属性

### Link

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `icon` | `ReactNode \| boolean` | - | 显示图标，设置为 `true` 时展示默认图标。 |
| `status` | `error \| success \| warning` | - | 不同状态 |
| `disabled` | `boolean` | - | 是否禁用 |
| `hoverable` | `boolean` | `true` | 悬浮状态是否有底色 |
