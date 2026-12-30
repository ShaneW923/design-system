# 设置项 SettingItem

需要把一个偏好与生效方式放在一起时使用，便于确认更改的是哪项设置

- 看效果：https://shanew923.github.io/design-system/#/business/setting-item

## 用在哪里

- [个人设置](../pattern/personal-settings.md)：同一行解释设置含义和当前值，阅读说明后就能操作右侧控件。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 设置名称 | 必有 | 说明选项含义 |
| 控件 | 必有 | 展示或修改当前值 |

## 状态和变体

- 立即生效和区块编辑：对照即时开关和区块编辑。
- 整页保存：多个关联字段放在同一保存范围。
- 危险操作：删除团队要先输入团队名称，名称一致才能确认。
- 图片上传：选择图片后展示本地预览。

## 适用

- 单一偏好立即生效
- 独立区块需要单独保存

## 不适用

- 大量关联字段，用分组表单
- 多角色授权，用权限矩阵

## 规则

| 规则 | 原因 |
| --- | --- |
| 开关立即生效 | 避免重复保存 |
| 关联字段统一提交 | 避免部分更新 |
| 危险区独立排列并核对对象名 | 降低误操作风险 |

## 示例

```tsx
import { SettingItem } from '@ds/business';
import { useState } from 'react';
import { Switch } from '@ds/react-arco';

export default function Example() {
  const [on, setOn] = useState(false);
  return (
    <SettingItem
      name="订阅通知"
      description={
        on
          ? '项目状态变化时提醒我'
          : '已关闭项目变更提醒'
      }
    >
      <Switch
        aria-label="订阅通知"
        checked={on}
        onChange={setOn}
      />
    </SettingItem>
  );
}
```

## 属性

### SettingItem

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name`（必填） | `ReactNode` | - | 显示名称 |
| `description` | `ReactNode` | - | 补充说明或摘要 |
| `children`（必填） | `ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### SettingSection

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title`（必填） | `ReactNode` | - | 标题内容 |
| `description` | `ReactNode` | - | 补充说明或摘要 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `children`（必填） | `ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### EditableSettingSection

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title`（必填） | `string` | - | 标题内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
| `description` | `string` | - | 补充说明或摘要 |
| `values`（必填） | `Record<string, unknown>` | - | 进入编辑时填入的字段值 |
| `editing`（必填） | `boolean` | - | 当前是否处于编辑状态 |
| `onEdit`（必填） | `() => void` | - | 开始编辑时执行 |
| `onClose`（必填） | `() => void` | - | 请求关闭时执行 |
| `onSave`（必填） | `(values: Record<string, unknown>) => void` | - | 提交区块内的修改 |
| `onDirtyChange`（必填） | `(dirty: boolean) => void` | - | 修改状态变化时通知页面 |
| `read`（必填） | `ReactNode` | - | 只读状态的渲染内容 |
| `children`（必填） | `(markChanged: () => void) => ReactNode` | - | 主体内容 |

### DangerZone

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `teamName`（必填） | `string` | - | 确认删除时需要完整输入的团队名称 |
| `onDelete` | `() => void` | - | 请求删除时执行 |
| `onTransfer` | `() => void` | - | 发起团队转让 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### SettingsImageUpload

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `string` | - | 没有头像时显示这个姓名的首字 |
| `logo` | `boolean` | - | 使用团队标识样式 |
| `hint` | `string` | `JPG / PNG，不超过 2MB` | 上传按钮下方的说明 |
| `value` | `string` | - | 当前值 |
| `onChange` | `(src: string) => void` | - | 内容变化时回传新值 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
