# 侧边导航 SideNav

模块多或有二级菜单时用侧边导航，切换页面时保留当前位置

- 看效果：https://shanew923.github.io/design-system/#/business/side-nav

## 用在哪里

- [侧边布局](../pattern/personal-workbench.md)：放在内容左侧，二级页面切换时能看见所属模块。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 菜单 | 必有 | 容纳各级入口 |
| 菜单名 | 必有 | 指明目标页面 |
| 展开标记 | 自动 | 提示还有子页面 |

## 状态和变体

- 四种形式：比较折叠、分组、双列和图标导航。
- 收起后只剩图标：图标模式可展开下级菜单。

## 适用

- 一级菜单数量较多
- 同组页面频繁切换

## 不适用

- 少量一级页，用顶栏
- 页面内跳转，用锚点布局

## 规则

| 规则 | 原因 |
| --- | --- |
| 最多两级 | 减少嵌套查找 |
| 隐藏不可访问项 | 避免无效入口 |
| 收起仍能进入子页 | 节省宽度不损失功能 |

## 示例

```tsx
import { SideNav } from '@ds/business';
import { useState } from 'react';
export default function Example({
  mode = 'accordion',
}: {
  mode?: 'dual' | 'collapsed' | 'accordion';
}) {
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
    <SideNav
      variant={mode}
      items={items}
      activeKey={active}
      onNavigate={setActive}
    />
  );
}
```

## 属性

### SideNav

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `NavItem[]` | - | 按显示顺序传入的条目 |
| `activeKey`（必填） | `string` | - | 当前选中的菜单标识 |
| `onNavigate`（必填） | `(key: string) => void` | - | 选择页面后回传导航标识 |
| `variant` | `accordion \| grouped \| dual \| collapsed` | `accordion` | 展示形式 |
| `collapsed` | `boolean` | - | 收起为图标导航 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
