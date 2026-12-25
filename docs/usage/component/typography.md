# 排版 Typography

展示标题、段落、复制和省略

- 看效果：https://shanew923.github.io/design-system/#/component/typography
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Typography } from '@ds/react-arco';
```

## 适用

- 编号需要复制、长文需要省略或标题需要就地编辑时用排版组件，功能紧贴文字。

## 不适用

- 文字用于跳转时用链接，便于识别可点击区域。

## 规则

- 标题、正文优先用文本角色类（.ds-text-*），组件库排版组件只在需要复制、省略、编辑等功能时用。

## 示例

### 基本用法

复制完整的项目编号。

```tsx
import { Typography } from '@ds/react-arco';

export default function Example() {
  return <Typography.Text copyable>PRJ-2026-1208</Typography.Text>;
}
```

### 语义

普通

```tsx
<Typography.Text>未开始</Typography.Text>
```

成功

```tsx
<Typography.Text type="success">已完成</Typography.Text>
```

错误

```tsx
<Typography.Text type="error">失败</Typography.Text>
```

### 标题与段落

```tsx
<Typography.Title heading={5} style={{ marginTop: 0 }}>
  区块标题
</Typography.Title>
<Typography.Paragraph>
  正文段落，可以包含 <Typography.Text code>code</Typography.Text>、
  <Typography.Text mark>标记</Typography.Text>、<Typography.Text bold>加粗</Typography.Text>、
  <Typography.Text type="secondary">次要文字</Typography.Text>。
</Typography.Paragraph>
```

### 可复制、可编辑、省略

```tsx
<Typography.Paragraph copyable>可以复制的文字</Typography.Paragraph>
<Typography.Paragraph editable={{}}>点击右侧图标可以编辑</Typography.Paragraph>
<Typography.Paragraph ellipsis={{ rows: 1, showTooltip: true }} style={{ maxWidth: 320 }}>
  这是一段很长很长的文字，超出一行之后会被省略，悬停时显示完整内容。
</Typography.Paragraph>
```

## 属性

### Typography

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |

### Typography.Title

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `heading` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `1` | 标题级别，相当于 `h1` `h2` `h3` `h4` `h5` `h6` |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `type` | `primary \| secondary \| success \| error \| warning` | - | 文本类型 |
| `bold` | `boolean` | - | 粗体 |
| `disabled` | `boolean` | - | 禁用状态 |
| `mark` | `boolean \| { color: string; }` | - | 标记样式 |
| `underline` | `boolean` | - | 下划线样式 |
| `delete` | `boolean` | - | 删除线样式 |
| `code` | `boolean` | - | 代码块样式 |
| `editable` | `boolean \| { editing?: boolean; tooltipProps?: TooltipProps; onStart?: (text: any, e: any) => void; onChange?: (text: any) => void; onEnd?: (text: any) => void; }` | - | 开启可编辑功能 |
| `copyable` | `boolean \| { text?: string; onCopy?: (text: string, e: any) => void; icon?: ReactNode; tooltips?: [ReactNode, ReactNode]; tooltipProps?: TooltipProps; }` | - | 开启复制功能 |
| `ellipsis` | `boolean \| EllipsisConfig` | - | 自动溢出省略（只支持字符串），具体参数配置看 EllipsisConfig。不推荐使用，建议 `Typography.Ellipsis` 替代 |

### Typography.Paragraph

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `blockquote` | `boolean` | - | 长引用 |
| `spacing` | `default \| close` | `default` | 段落的的行高，长文本(大于5行)的时候推荐使用默认行高，短文本(小于等于3行)推荐使用 `close` 紧密的行高。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `type` | `primary \| secondary \| success \| error \| warning` | - | 文本类型 |
| `bold` | `boolean` | - | 粗体 |
| `disabled` | `boolean` | - | 禁用状态 |
| `mark` | `boolean \| { color: string; }` | - | 标记样式 |
| `underline` | `boolean` | - | 下划线样式 |
| `delete` | `boolean` | - | 删除线样式 |
| `code` | `boolean` | - | 代码块样式 |
| `editable` | `boolean \| { editing?: boolean; tooltipProps?: TooltipProps; onStart?: (text: any, e: any) => void; onChange?: (text: any) => void; onEnd?: (text: any) => void; }` | - | 开启可编辑功能 |
| `copyable` | `boolean \| { text?: string; onCopy?: (text: string, e: any) => void; icon?: ReactNode; tooltips?: [ReactNode, ReactNode]; tooltipProps?: TooltipProps; }` | - | 开启复制功能 |
| `ellipsis` | `boolean \| EllipsisConfig` | - | 自动溢出省略（只支持字符串），具体参数配置看 EllipsisConfig。不推荐使用，建议 `Typography.Ellipsis` 替代 |

### Typography.Text

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `type` | `primary \| secondary \| success \| error \| warning` | - | 文本类型 |
| `bold` | `boolean` | - | 粗体 |
| `disabled` | `boolean` | - | 禁用状态 |
| `mark` | `boolean \| { color: string; }` | - | 标记样式 |
| `underline` | `boolean` | - | 下划线样式 |
| `delete` | `boolean` | - | 删除线样式 |
| `code` | `boolean` | - | 代码块样式 |
| `editable` | `boolean \| { editing?: boolean; tooltipProps?: TooltipProps; onStart?: (text: any, e: any) => void; onChange?: (text: any) => void; onEnd?: (text: any) => void; }` | - | 开启可编辑功能 |
| `copyable` | `boolean \| { text?: string; onCopy?: (text: string, e: any) => void; icon?: ReactNode; tooltips?: [ReactNode, ReactNode]; tooltipProps?: TooltipProps; }` | - | 开启复制功能 |
| `ellipsis` | `boolean \| EllipsisConfig` | - | 自动溢出省略（只支持字符串），具体参数配置看 EllipsisConfig。不推荐使用，建议 `Typography.Ellipsis` 替代 |

### Typography.Ellipsis

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `rows` | `number` | `1` | 显示省略的行数 |
| `disabled` | `boolean` | - | 是否禁用省略功能 |
| `showTooltip` | `boolean \| TooltipProps` | - | 是否显示弹出提示 |
| `expandable` | `boolean \| { single?: boolean; }` | `true` | 是否显示操控按钮。`2.61.0` 版本支持 `single` 属性 |
| `expandRender` | `(expanded: boolean) => ReactNode` | - | 自定义渲染操控按钮 |
| `defaultExpanded` | `boolean` | - | 默认展开 |
| `expanded` | `boolean` | - | 是否展开 |
| `onExpand` | `(isExpand: boolean, ev: Event) => void` | - | 点击展开、折叠时触发 |
| `onEllipsis` | `(isEllipsis: boolean) => void` | - | 当省略状态发生改变时触发，首次省略时也会触发 |
