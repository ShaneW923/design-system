# 单元格 Cells

表格里并排展示状态、空值和行操作，短文字能留出列宽

- 看效果：https://shanew923.github.io/design-system/#/business/cells

## 用在哪里

- [基础表格](../pattern/basic-table.md)：在每一行固定位置呈现人员、状态和操作，便于跨行核对。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 状态点 | 可选 | 颜色旁写出状态 |
| 人员 | 可选 | 照片或名字辅助辨认 |
| 图标操作 | 可选 | 标记当前记录 |

## 状态和变体

- 状态点：绿色圆点配合完成文字。
- 图标操作：图标表达单行动作，指向时显示名称。
- 空值：缺失字段保留短横线。
- 人员：用一个头像和姓名识别负责人。
- 成员组：多人头像叠放，超出显示剩余数量。
- 长姓名：长姓名占用更多横向空间。

## 适用

- 同一列重复显示状态
- 单行内要识别多位成员

## 不适用

- 展示完整对象，用记录卡片
- 批量处理，用表格工具栏

## 规则

| 规则 | 原因 |
| --- | --- |
| 状态点旁保留文字 | 降低对颜色的依赖 |
| 空值显示短横线 | 与数值零区分 |
| 图标按钮提供动作名称 | 悬停能识别用途 |

## 示例

```tsx
import {
  StatusDot,
  EmptyValue,
  Person,
  IconAction,
} from '@ds/business';
import { IconStar, IconStarFill } from '@ds/react-arco/icon';
import { Space } from '@ds/react-arco';
import { useState } from 'react';
export default function Example() {
  const [marked, set] = useState(false);
  return (
    <Space wrap size={16}>
      <StatusDot text="进行中" />
      <Person name="林宁" />
      截止日期 <EmptyValue />
      <IconAction
        label={marked ? '取消星标' : '星标'}
        aria-pressed={marked}
        icon={marked ? <IconStarFill /> : <IconStar />}
        onClick={() => set(!marked)}
      />
    </Space>
  );
}
```

## 属性

### StatusDot

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `default \| processing \| success \| warning \| error` | `processing` | 状态点的颜色类别 |
| `text`（必填） | `string` | - | 状态点旁的文字 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### EmptyValue

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### IconAction

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label`（必填） | `string` | - | 按钮的无障碍名称和悬停提示 |
| `htmlType` | `button \| submit \| reset` | `button` | 原生按钮类型，用于提交或重置表单。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `type` | `default \| primary \| secondary \| dashed \| text \| outline` | `text` | 按钮类型。default 和 secondary 均显示次要按钮，outline 为线框按钮，dashed 为虚线按钮。 |
| `status` | `warning \| danger \| success \| default` | `default` | 按钮状态 |
| `size` | `mini \| small \| default \| large` | `mini` | 按钮的尺寸 |
| `shape` | `circle \| round \| square` | `square` | 按钮形状。circle 为圆形，round 为全圆角，square 为常规矩形。 |
| `href` | `string` | - | 设置跳转地址后，按钮使用链接元素渲染。 |
| `target` | `string` | - | a 链接的 target 属性，href 存在时生效 |
| `anchorProps` | `HTMLProps<HTMLAnchorElement>` | - | a 链接的原生属性，href 存在时生效 |
| `disabled` | `boolean` | - | 是否禁用 |
| `loading` | `boolean` | - | 按钮是否是加载状态 |
| `loadingFixedWidth` | `boolean` | - | 当 loading 的时候，不改变按钮的宽度。 |
| `icon` | `ReactNode` | - | 设置按钮的图标 |
| `iconOnly` | `boolean` | - | 仅显示图标，宽高相等。传入 icon 且没有 children 时，默认开启。 |
| `long` | `boolean` | - | 按钮宽度随容器自适应。 |
| `onClick` | `(e: Event) => void` | - | 点击按钮的回调 |

### Person

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name`（必填） | `string` | - | 显示名称 |
| `src` | `string` | - | 头像图片地址，优先于按姓名解析的图片 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### PersonAvatar

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name`（必填） | `string` | - | 显示名称 |
| `src` | `string` | - | 头像图片地址，优先于按姓名解析的图片 |
| `size` | `number` | `24` | 头像直径，单位为像素 |
| `style` | `CSSProperties` | - | 根节点样式 |

### PersonGroup

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `names`（必填） | `string[]` | - | 按展示顺序传入的成员姓名 |
| `max` | `number` | `3` | 最多显示或允许添加的数量 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
