# 布局 Layout

组合页头、侧栏和内容

- 看效果：https://shanew923.github.io/design-system/#/component/layout
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Layout } from '@ds/react-arco';
```

## 适用

- 页面具有固定的顶栏、侧栏或主体时用布局，区分导航与内容区域。

## 不适用

- 只排一组等宽内容时用栅格，直接控制每列所占比例。

## 规则

- 长内容在主体区域滚动，导航入口保持可达。

## 示例

### 基本用法

把顶栏、侧栏和主内容放进独立区域。

```tsx
import { Layout } from '@ds/react-arco';

export default function Example() {
  return (
    <Layout>
      <Layout.Header>项目中心</Layout.Header>
      <Layout>
        <Layout.Sider width={220}>导航</Layout.Sider>
        <Layout.Content>近期项目</Layout.Content>
      </Layout>
    </Layout>
  );
}
```

### 侧栏初始状态

默认展开

```tsx
<Layout><Layout.Header>项目中心{toggle}</Layout.Header><Layout><Layout.Sider collapsible trigger={null} collapsed={false} width={116} collapsedWidth={48}>{menu}</Layout.Sider><Layout.Content>{content}</Layout.Content></Layout></Layout>
```

默认收起

```tsx
<Layout><Layout.Header>项目中心{toggle}</Layout.Header><Layout><Layout.Sider collapsible trigger={null} collapsed={true} width={116} collapsedWidth={48}>{menu}</Layout.Sider><Layout.Content>{content}</Layout.Content></Layout></Layout>
```

## 属性

### Layout

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `hasSider` | `boolean` | - | 表示子元素里有 Sider，一般不用指定。可用于服务端渲染时避免样式闪动 |

### Layout.Header

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |

### Layout.Content

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |

### Layout.Sider

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `theme` | `dark \| light` | `light` | 主题颜色 |
| `collapsed` | `boolean` | - | 当前收起状态 |
| `collapsible` | `boolean` | - | 是否可收起 |
| `collapsedWidth` | `number` | `48` | 收缩宽度 |
| `defaultCollapsed` | `boolean` | - | 是否默认收起 |
| `reverseArrow` | `boolean` | - | 翻转折叠提示箭头的方向，当 Sider 在右边时可以使用 |
| `trigger` | `string \| ReactNode` | - | 自定义底部折叠触发器，设置为 null 时隐藏 trigger |
| `width` | `number \| string` | `200` | 宽度 |
| `breakpoint` | `xxxl \| xxl \| xl \| lg \| md \| sm \| xs` | - | 触发响应式布局的断点, 详见响应式栅格 |
| `onBreakpoint` | `(broken: boolean) => void` | - | 触发响应式布局断点时的回调 |
| `onCollapse` | `(collapse: boolean, type: 'clickTrigger' \| 'responsive') => void` | - | 展开-收起时的回调函数，有点击 trigger 以及响应式反馈两种方式可以触发 |
| `resizeDirections` | `string[]` | - | 可以用 ResizeBox 替换原生的 `aside` 标签，这个参数即 ResizeBox的 `directions` 参数。 详情请看 ResizeBox。 |
| `resizeBoxProps` | `ResizeBoxProps` | - | 可以接受 `ResizeBox` 所有参数，在伸缩开启时，可以通过 `resizeBoxProps` 对菜单栏的 `width` 进行受控展示或者与 `collapsed` 联动 |

### Layout.Footer

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
