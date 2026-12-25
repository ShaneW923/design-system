# 权限矩阵 PermissionMatrix

配置角色对多个模块的操作权限时使用，便于逐项检查授权范围

- 看效果：https://shanew923.github.io/design-system/#/business/permission-matrix

## 用在哪里

- [系统设置](../pattern/system-settings.md)：进入角色与权限后按模块授权，同时核对当前角色能查看和修改的范围。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 操作列 | 必有 | 分开列出不同权限 |
| 模块名 | 必有 | 标明授权对象 |
| 勾选项 | 必有 | 显示当前授权状态 |

## 状态和变体

- 全选和半选：部分选择时上级显示半选，继续勾选可全选。
- 只读：不可编辑时保留各项原值。
- 新角色：从没有勾选的角色开始逐项授权。

## 适用

- 同一角色跨模块授权
- 需要比较查看与编辑范围

## 不适用

- 给成员分配角色，用成员管理
- 单一偏好，用设置项

## 规则

| 规则 | 原因 |
| --- | --- |
| 查看是其他权限的前提 | 避免无法访问已授权功能 |
| 全选排除禁用项 | 保留不可更改的限制 |
| 所有者只读 | 防止误收回管理权限 |

## 示例

```tsx
import {
  PermissionMatrix,
  initialPermissions,
} from '@ds/business';
import { Button } from '@ds/react-arco';
import { useState } from 'react';

export default function Example({ empty = false }) {
  const [value, setValue] = useState(
    empty ? {} : initialPermissions(),
  );
  return (
    <>
      <PermissionMatrix value={value} onChange={setValue} />
      <Button
        size="small"
        onClick={() =>
          setValue(empty ? {} : initialPermissions())
        }
      >
        还原权限
      </Button>
    </>
  );
}
```

## 属性

### PermissionMatrix

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value`（必填） | `PermissionValue` | `{}` | 各模块已授予的操作权限 |
| `onChange`（必填） | `(value: PermissionValue) => void` | - | 内容变化时回传新值 |
| `disabled` | `boolean` | - | 禁止操作并显示禁用状态 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
