# 整体外壳 AppShell

多个业务模块共享导航和用户入口时使用，让用户在切页后仍知道当前位置

- 看效果：https://shanew923.github.io/design-system/#/business/app-shell

## 用在哪里

- [侧边布局](../pattern/personal-workbench.md)：顶栏和左侧菜单围住内容区，切换模块时保留同一组导航入口。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 顶栏 | 必有 | 产品和全局入口集中在顶部 |
| 侧边导航 | 自动 | 根据布局显示模块树 |
| 面包屑 | 自动 | 按当前路径显示层级 |
| 内容区 | 必有 | 承载选中的业务页面 |

## 状态和变体

- 键盘跳到主要内容：按 Tab 先出现「跳到主要内容」，不用逐个经过菜单。
- 无法访问的页面：没有权限、地址不存在、加载失败分别说明原因和下一步。
- 四种布局：切换布局对照导航所占空间。
- 面包屑返回上级：点击上级名称，查看所属模块的路径。

## 适用

- 多个模块共享账号和导航
- 子页面需要显示所在层级

## 不适用

- 独立短表单，用页面容器
- 只需切换配置区，用设置布局

## 规则

| 规则 | 原因 |
| --- | --- |
| 菜单较多用侧边布局 | 纵向容纳更多选项 |
| 少量一级入口放顶部 | 给正文保留宽度 |
| 一级少且子项多用混合布局 | 分开选择模块和页面 |

## 示例

```tsx
import { AppShell } from '@ds/business';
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
  const current = items
    .flatMap((item) => item.children ?? [item])
    .find((item) => item.key === active);
  return (
    <AppShell
      items={items}
      activeKey={active}
      onNavigate={setActive}
      persistKey={false}
      style={{ height: 340 }}
    >
      <div style={{ padding: 24 }}>
        当前页面 · {current?.label}
      </div>
    </AppShell>
  );
}
```

## 属性

### AppShell

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `NavItem[]` | - | 按显示顺序传入的条目 |
| `activeKey`（必填） | `string` | - | 当前选中的菜单标识 |
| `onNavigate`（必填） | `(key: string) => void \| boolean \| Promise<boolean>` | - | 选择页面后回传导航标识 |
| `layout` | `side \| top \| mix` | `side` | 内容区域的排布方式 |
| `variant` | `accordion \| grouped \| dual \| collapsed` | `accordion` | 展示形式 |
| `header` | `ReactNode` | - | 列表或条目的顶部内容 |
| `sider` | `ReactNode` | - | 自定义侧边栏内容 |
| `children`（必填） | `ReactNode` | - | 主体内容 |
| `user` | `ReactNode` | - | 个人菜单入口 |
| `notifications` | `ReactNode` | - | 通知入口 |
| `onHelp` | `() => void` | - | 打开帮助 |
| `onSettings` | `() => void` | - | 打开设置 |
| `productName` | `string` | - | 顶栏显示的产品名称 |
| `breadcrumbs` | `boolean` | `true` | 显示面包屑导航 |
| `breadcrumbItems` | `NavItem[]` | - | 自定义面包屑路径 |
| `contained` | `boolean` | - | 限制框架在父容器内展示 |
| `contentTitle` | `string` | - | 主内容区的无障碍标题 |
| `persistKey` | `string \| false` | `ds-shell-collapsed` | 本机保存侧边栏收起状态的键，传入 false 关闭保存 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### AppBreadcrumb

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `NavItem[]` | - | 按显示顺序传入的条目 |
| `activeKey`（必填） | `string` | - | 当前选中的菜单标识 |
| `onNavigate`（必填） | `(key: string) => void` | - | 选择页面后回传导航标识 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
