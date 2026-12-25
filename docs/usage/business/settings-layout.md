# 设置布局 SettingsLayout

多个设置分类需要独立维护时使用，切换分类不会混淆保存范围

- 看效果：https://shanew923.github.io/design-system/#/business/settings-layout

## 用在哪里

- [个人设置](../pattern/personal-settings.md)：左侧选择设置分类，右侧只展示当前内容，减少在长页面里查找。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 分类导航 | 自动 | 宽屏显示在左侧 |
| 内容区 | 必有 | 跟随当前分类切换 |

## 状态和变体

- 导航分组：比较导航分组与内容层级。
- 指定初始分类：直接从外观分类开始设置。

## 适用

- 个人偏好按主题组织
- 团队配置包含独立模块

## 不适用

- 单个选项，用设置项
- 跨产品导航，用整体外壳

## 规则

| 规则 | 原因 |
| --- | --- |
| 宽屏导航宽 200 像素 | 保持分类可读 |
| 内容最宽 880 像素 | 避免表单过宽 |
| 屏幕宽度小于 768 像素时改用顶部选择 | 为输入区域留出宽度 |

## 示例

```tsx
import { SettingsLayout } from '@ds/business';
import { useState } from 'react';

export default function Example({ appearance = false }) {
  const [key, setKey] = useState(
    appearance ? 'theme' : 'account',
  );
  return (
    <SettingsLayout
      items={[
        { key: 'account', label: '账号' },
        { key: 'theme', label: '外观' },
      ]}
      activeKey={key}
      onChange={setKey}
    >
      {key === 'account' ? '账号资料' : '显示偏好'}
    </SettingsLayout>
  );
}
```

## 属性

### SettingsLayout

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `SettingsNavItem[]` | - | 按显示顺序传入的条目 |
| `activeKey`（必填） | `string` | - | 当前选中的菜单标识 |
| `dirty` | `boolean` | `false` | 有未保存修改时切换分类先确认 |
| `onChange`（必填） | `(key: string) => void` | - | 内容变化时回传新值 |
| `children`（必填） | `ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
