# 菜单 Menu

选择导航项

- 看效果：https://shanew923.github.io/design-system/#/component/menu
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Menu } from '@ds/react-arco';
```

## 适用

- 需要在不同业务模块间长期切换时用导航菜单，入口位置稳定。

## 不适用

- 只切换当前页面的内容时用标签页，避免增加导航层级。

## 规则

- 侧边导航用竖直菜单，最多两级；顶部导航用水平菜单。

## 示例

### 基本用法

选中状态标明当前所在模块。

```tsx
import { Menu } from '@ds/react-arco';

export default function Example() {
  return (
    <Menu defaultOpenKeys={['customers']} defaultSelectedKeys={['list']} style={{ width: 208 }}>
      <Menu.Item key="home">工作台</Menu.Item>
      <Menu.SubMenu key="customers" title="客户管理">
        <Menu.Item key="list">客户列表</Menu.Item>
        <Menu.Item key="team">客户分组</Menu.Item>
      </Menu.SubMenu>
      <Menu.Item key="settings">设置</Menu.Item>
    </Menu>
  );
}
```

### 方向

垂直

```tsx
<Menu mode="vertical" ellipsis={false} defaultSelectedKeys={["list"]}>{menuItems}</Menu>
```

水平

```tsx
<Menu mode="horizontal" ellipsis={false} defaultSelectedKeys={["list"]}>{menuItems}</Menu>
```

### 可收起侧栏

```tsx
import { useState } from 'react';
import { Button, Menu } from '@ds/react-arco';
import { IconHome, IconSettings, IconUser } from '@ds/react-arco/icon';

function SideMenu() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div style={{ display: 'flex', gap: 'var(--ds-space-24)', alignItems: 'flex-start' }}>
      <div>
        <Button size="mini" onClick={() => setCollapsed((c) => !c)} style={{ marginBottom: 'var(--ds-space-8)' }}>
          {collapsed ? '展开' : '收起'}
        </Button>
        <Menu
          style={{ width: collapsed ? 48 : 220 }}
          collapse={collapsed}
          defaultSelectedKeys={['1']}
          defaultOpenKeys={['s']}
        >
          <Menu.Item key="0">
            <IconHome />
            工作台
          </Menu.Item>
          <Menu.SubMenu
            key="s"
            title={
              <>
                <IconUser />
                客户管理
              </>
            }
          >
            <Menu.Item key="1">客户列表</Menu.Item>
            <Menu.Item key="2">客户分组</Menu.Item>
          </Menu.SubMenu>
          <Menu.Item key="3">
            <IconSettings />
            设置
          </Menu.Item>
        </Menu>
      </div>
    </div>
  );
}
```

### 弹出子菜单

```tsx
<Menu mode="pop" style={{ width: 200 }} defaultSelectedKeys={['home']}>
  <Menu.Item key="home">工作台</Menu.Item>
  <Menu.SubMenu title="客户管理" key="crm">
    <Menu.Item key="list">客户列表</Menu.Item>
    <Menu.Item key="group">客户分组</Menu.Item>
  </Menu.SubMenu>
  <Menu.Item key="team">团队设置</Menu.Item>
</Menu>
```

## 属性

### Menu

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `prefixCls` | `string` | - | 样式类名前缀。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `isMenu` | `boolean` | - | 是否作为菜单使用。 |
| `inDropdown` | `boolean` | - | 是否位于下拉菜单中。 |
| `theme` | `light \| dark` | `light` | 菜单风格 |
| `mode` | `vertical \| horizontal \| pop \| popButton` | `vertical` | 菜单类型，目前支持垂直（vertical）、水平菜单（horizontal）、弹出（pop） |
| `levelIndent` | `number` | - | 层级之间的缩进量 |
| `icons` | `{ horizontalArrowDown?: ReactNode \| null; popArrowRight?: ReactNode \| null; collapseDefault?: ReactNode \| null; collapseActive?: ReactNode \| null; }` | - | 用于定制图标 |
| `autoOpen` | `boolean` | - | 默认展开所有多级菜单 |
| `collapse` | `boolean` | - | 是否水平折叠收起菜单 |
| `accordion` | `boolean` | - | 开启手风琴效果 |
| `selectable` | `boolean` | `true` | 菜单选项是否可选 |
| `ellipsis` | `boolean \| { text?: ReactNode; }` | `true` | 水平菜单是否自动溢出省略 |
| `autoScrollIntoView` | `boolean` | - | 是否自动滚动选中项目到可见区域 |
| `hasCollapseButton` | `boolean` | - | 是否内置折叠按钮 |
| `defaultSelectedKeys` | `string[]` | - | 初始选中的菜单项 key 数组 |
| `defaultOpenKeys` | `string[]` | - | 初始展开的子菜单 key 数组 |
| `selectedKeys` | `string[]` | - | 选中的菜单项 key 数组（受控模式） |
| `openKeys` | `string[]` | - | 展开的子菜单 key 数组（受控模式） |
| `onClickMenuItem` | `(key: string, event: any, keyPath: string[]) => any` | - | 点击菜单项的回调 |
| `onClickSubMenu` | `(key: string, openKeys: string[], keyPath: string[]) => void` | - | 点击子菜单标题的回调 |
| `onCollapseChange` | `(collapse: boolean) => void` | - | 折叠状态改变时的回调 |
| `onEllipsisChange` | `(status: { lastVisibleIndex: number; overflowNodes: ReactNode[]; }) => void` | - | 水平菜单自动超出省略发生变化时的回调 |
| `scrollConfig` | `{ [key: string]: any; }` | - | 滚动到可见区域的配置项，接收所有[scroll-into-view-if-needed](https://github.com/stipsan/scroll-into-view-if-needed)的参数 |
| `triggerProps` | `Partial<TriggerProps>` | - | 弹出模式下可接受所有 `Trigger` 的 `Props` |
| `tooltipProps` | `Partial<TooltipProps>` | - | 弹出模式下可接受所有 `ToolTip` 的 `Props` |

### Menu.Item

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `key`（必填） | `string` | - | 唯一标志 |
| `disabled` | `boolean` | - | 菜单项禁止选中 |
| `wrapper` | `string \| React.FC<any> \| React.ComponentClass<any>` | `div` | 配置最外层标签，可以是 html 标签或是组件 |
| `renderItemInTooltip` | `() => ReactNode` | - | 菜单折叠时，指定在 Tooltip 中展示的菜单项节点 |

### Menu.SubMenu

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `title` | `string \| ReactNode` | - | 子菜单的标题 |
| `key`（必填） | `string` | - | 唯一标志 |
| `selectable` | `boolean` | - | 是否将多级菜单头也作为一个菜单项，支持点击选中等状态。 |
| `popup` | `boolean \| ((level: number) => boolean)` | - | 是否强制使用弹出模式，`level` 表示当前子菜单的层级 |
| `triggerProps` | `Partial<TriggerProps>` | - | 弹出模式下可接受所有 `Trigger` 的 `Props` |

### Menu.ItemGroup

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `title` | `string \| ReactNode` | - | 菜单组的标题 |
