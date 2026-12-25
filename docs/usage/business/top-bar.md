# 顶栏 TopBar

需要让搜索、消息和账号在各页都可访问时使用，跨模块操作位置固定

- 看效果：https://shanew923.github.io/design-system/#/business/top-bar

## 用在哪里

- [侧边布局](../pattern/personal-workbench.md)：固定在内容区上方，切换业务模块后仍可找到搜索和账号入口。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 品牌区 | 必有 | 标明当前产品 |
| 工具区 | 必有 | 集中搜索和常用入口 |

## 状态和变体

- 侧边布局和顶部布局：侧边布局只放品牌，顶部布局再加一级菜单。
- 搜索页面：输入「成员」，用方向键选择结果，按回车定位。
- 没有可访问的页面：没有可访问入口时不返回无权限页面。

## 适用

- 多页面共享搜索
- 需要统一产品和用户入口

## 不适用

- 只显示页标题，用页面容器
- 只处理记录，用操作栏

## 规则

| 规则 | 原因 |
| --- | --- |
| 顶栏高 56 像素 | 统一页面起点 |
| 常用图标最多三个 | 留出搜索空间 |
| 搜索只列可访问页面 | 避免进入后无权操作 |

## 示例

```tsx
import { TopBar } from '@ds/business';
import { useState } from 'react';
export default function Example() {
  const items = [
    { key: 'work', label: '工作台' },
    {
      key: 'team',
      label: '团队',
      children: [
        { key: 'members', label: '成员管理' },
        { key: 'roles', label: '角色管理' },
      ],
    },
  ];
  const [active, setActive] = useState('members');
  return (
    <TopBar
      items={items}
      activeKey={active}
      onNavigate={setActive}
    />
  );
}
```

## 属性

### TopBar

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `productName` | `string` | `协作平台` | 顶栏显示的产品名称 |
| `logo` | `ReactNode` | - | 品牌标志 |
| `onHome` | `() => void` | - | 点击品牌区域时返回首页 |
| `items` | `NavItem[]` | `[]` | 按显示顺序传入的条目 |
| `searchItems` | `NavItem[]` | `items` | 全局搜索可访问的菜单项 |
| `activeKey` | `string` | `''` | 当前选中的菜单标识 |
| `onNavigate` | `(key: string) => void` | `() => {}` | 选择页面后回传导航标识 |
| `groupsNavigate` | `boolean` | - | 允许点击一级分组切换栏目 |
| `onMenu` | `() => void` | - | 打开窄屏导航菜单 |
| `notifications` | `ReactNode` | - | 通知入口 |
| `user` | `ReactNode` | - | 个人菜单入口 |
| `onHelp` | `() => void` | - | 打开帮助 |
| `onSettings` | `() => void` | - | 打开设置 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### TopNav

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `NavItem[]` | - | 按显示顺序传入的条目 |
| `activeKey`（必填） | `string` | - | 当前选中的菜单标识 |
| `onNavigate`（必填） | `(key: string) => void` | - | 选择页面后回传导航标识 |
| `groupsNavigate` | `boolean` | - | 允许点击一级分组切换栏目 |

### GlobalSearch

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `NavItem[]` | - | 按显示顺序传入的条目 |
| `onNavigate`（必填） | `(key: string) => void` | - | 选择页面后回传导航标识 |
