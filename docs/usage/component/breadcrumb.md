# 面包屑 Breadcrumb

展示所在位置和上级入口

- 看效果：https://shanew923.github.io/design-system/#/component/breadcrumb
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Breadcrumb } from '@ds/react-arco';
```

## 适用

- 多层详情页需要回到任一上级时用面包屑，当前层级一目了然。

## 不适用

- 同级内容之间切换用标签页，避免误解为父子关系。

## 规则

- 最后一项表示当前位置，前面的层级可以返回。

## 示例

### 基本用法

从项目中心返回首页。

```tsx
import { Breadcrumb } from '@ds/react-arco';

export default function Example() {
  return (
    <Breadcrumb>
      <Breadcrumb.Item href="#/">首页</Breadcrumb.Item>
      <Breadcrumb.Item>项目中心</Breadcrumb.Item>
      <Breadcrumb.Item>项目详情</Breadcrumb.Item>
    </Breadcrumb>
  );
}
```

### 分隔符

斜线

```tsx
<Breadcrumb><Breadcrumb.Item href="#/" onClick={home}>工作台</Breadcrumb.Item><Breadcrumb.Item href="#/" onClick={projects}>项目中心</Breadcrumb.Item><Breadcrumb.Item>项目详情</Breadcrumb.Item></Breadcrumb>
```

箭头

```tsx
<Breadcrumb separator={<IconRight />}><Breadcrumb.Item href="#/" onClick={home}>工作台</Breadcrumb.Item><Breadcrumb.Item href="#/" onClick={projects}>项目中心</Breadcrumb.Item><Breadcrumb.Item>项目详情</Breadcrumb.Item></Breadcrumb>
```

### 带图标

```tsx
import { Breadcrumb } from '@ds/react-arco';
import { IconHome } from '@ds/react-arco/icon';

<Breadcrumb>
  <Breadcrumb.Item>
    <IconHome /> 首页
  </Breadcrumb.Item>
  <Breadcrumb.Item>团队设置</Breadcrumb.Item>
  <Breadcrumb.Item>成员</Breadcrumb.Item>
</Breadcrumb>
```

### 折叠长路径

```tsx
<Breadcrumb maxCount={3}>
  {['工作台', '资料库', '合同管理', '归档合同', '合同详情'].map((x) => (
    <Breadcrumb.Item key={x}>{x}</Breadcrumb.Item>
  ))}
</Breadcrumb>
```

## 属性

### Breadcrumb

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `separator` | `string \| ReactNode` | `<IconObliqueLine />` | 指定分割符 |
| `routes` | `RouteProps[]` | - | 直接设置下拉菜单 |
| `maxCount` | `number` | - | 最多渲染的面包屑数量 |
| `itemRender` | `(route: RouteProps, routes: RouteProps[], paths: string[]) => ReactNode` | - | routes 时生效，自定义渲染面包屑 |

### Breadcrumb.Item

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `prefixCls` | `string` | - | 样式类名前缀。 |
| `droplist` | `DropdownProps['droplist']` | - | 下拉菜单的内容，等同于下拉菜单组件的 droplist 属性 |
| `dropdownProps` | `DropdownProps` | - | 下拉菜单的属性 DropdownProps |
| `href` | `string` | - | 超链接地址 |
| `onClick` | `(e: any) => void` | - | 点击回调 |
| `tagName` | `string \| React.FC<any> \| React.ComponentClass<any>` | `div` | 标签名，可以是 html 标签或是组件 |
