# 个人菜单 UserMenu

用户需要确认身份或调整个人偏好时使用，账号相关操作集中在一处

- 看效果：https://shanew923.github.io/design-system/#/business/user-menu

## 用在哪里

- [侧边布局](../pattern/personal-workbench.md)：在顶栏右端固定账号入口，个人偏好不会和业务设置混淆。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 身份信息 | 必有 | 核对账号和部门 |
| 偏好菜单 | 必有 | 切换主题和账号操作 |

## 状态和变体

- 切换主题：切换主题后核对当前选项。
- 管理员：附加角色标记，区分管理员身份。
- 仅姓名：只展示姓名，部门缺失时不填假值。

## 适用

- 用户需要确认当前身份
- 集中修改个人偏好

## 不适用

- 团队权限，用权限矩阵
- 查看未读事项，用通知

## 规则

| 规则 | 原因 |
| --- | --- |
| 先展示当前账号 | 避免切错身份 |
| 主题提供跟随系统 | 尊重设备偏好 |
| 退出先确认且聚焦取消 | 避免误触中断工作 |

## 示例

```tsx
import {
  UserMenu,
  type ShellThemePreference,
} from '@ds/business';
import { useState } from 'react';
export default function Example({
  admin = false,
  simple = false,
}) {
  const [theme, setTheme] =
    useState<ShellThemePreference>('light');
  return (
    <UserMenu
      name="林一"
      department={simple ? undefined : '产品组'}
      role={admin ? '管理员' : undefined}
      theme={theme}
      onThemeChange={setTheme}
    />
  );
}
```

## 属性

### UserMenu

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name`（必填） | `string` | - | 显示名称 |
| `account` | `string` | - | 账号标识 |
| `department` | `string` | - | 所属部门 |
| `role` | `string` | - | 用户角色 |
| `theme` | `light \| dark \| system` | `light` | 当前主题偏好 |
| `onThemeChange` | `(theme: ShellThemePreference) => void` | - | 切换主题时回传新偏好 |
| `onProfile` | `() => void` | - | 打开个人资料 |
| `onSettings` | `() => void` | - | 打开设置 |
| `helpHref` | `string` | - | 帮助文档地址 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
