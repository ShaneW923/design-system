# 快捷入口 ShortcutGrid

常用功能分散在不同模块时使用，个人可调整入口顺序

- 看效果：https://shanew923.github.io/design-system/#/business/shortcut-grid

## 用在哪里

- [个人工作台](../pattern/personal-workbench.md)：把常用页面放在日程附近，处理任务时可以直接跳转。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 编辑入口 | 可选 | 调整常用页面和顺序 |
| 图标 | 必有 | 帮助扫视定位 |
| 名称 | 必有 | 说明目标页面 |

## 状态和变体

- 固定入口：固定入口只用于跳转。
- 入口较多：多项入口共享排列方式。

## 适用

- 少量高频入口
- 允许个人调整顺序

## 不适用

- 完整层级，用侧边导航
- 按名称找页面，用全局搜索

## 规则

| 规则 | 原因 |
| --- | --- |
| 最多保留十二项 | 让常用入口一眼可见 |
| 排序兼顾键盘和拖动 | 无需依赖鼠标 |
| 名称指明目标页面 | 减少猜测图标的成本 |

## 示例

```tsx
import { ShortcutGrid } from '@ds/business';
import { useState } from 'react';
export default function Example({
  readOnly = false,
  count = 2,
}: {
  readOnly?: boolean;
  count?: number;
}) {
  const [ids, setIds] = useState(
    ['1', '2', '3', '4'].slice(0, count),
  );
  return (
    <ShortcutGrid
      items={[
        {
          id: '1',
          name: '项目',
          href: '#/pattern/basic-table',
        },
        {
          id: '2',
          name: '成员',
          href: '#/pattern/system-settings',
        },
        { id: '3', name: '审批', href: '#/pattern/approval' },
        {
          id: '4',
          name: '日程',
          href: '#/pattern/personal-workbench',
        },
      ]}
      selected={ids}
      onChange={readOnly ? undefined : setIds}
    />
  );
}
```

## 属性

### ShortcutGrid

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `ShortcutItem[]` | - | 按显示顺序传入的条目 |
| `selected`（必填） | `string[]` | - | 按展示顺序排列的入口标识 |
| `onChange` | `(ids: string[]) => void` | - | 内容变化时回传新值 |
| `editing` | `boolean` | - | 受控打开编辑；传入后组件不再显示自带的「编辑入口」，由卡片头部放触发按钮。 |
| `onEditingChange` | `(editing: boolean) => void` | - | 切换入口编辑状态时执行 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
