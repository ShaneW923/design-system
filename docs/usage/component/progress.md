# 进度条 Progress

表示任务完成比例

- 看效果：https://shanew923.github.io/design-system/#/component/progress
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Progress } from '@ds/react-arco';
```

## 适用

- 上传或导入有可靠的完成比例时用进度条，让用户判断剩余工作量。

## 不适用

- 局部刷新且进度未知时用加载中，避免虚假百分比。
- 首次进入且结构明确时用骨架屏，提前呈现布局。

## 规则

- 完成比例取自真实任务，失败时说明原因和恢复方式。

## 示例

### 基本用法

显示已完成的上传比例。

```tsx
import { Progress } from '@ds/react-arco';

export default function Example() {
  return <Progress percent={68} style={{ width: '100%', maxWidth: 360 }} />;
}
```

### 类型

线形

```tsx
<Progress type="line" percent={68} />
```

环形

```tsx
<Progress type="circle" percent={68} />
```

### 状态

正常

```tsx
<Progress type="circle" percent={68} status="normal" />
```

异常

```tsx
<Progress type="circle" percent={68} status="error" />
```

成功

```tsx
<Progress type="circle" percent={100} status="success" />
```

### 分段任务

```tsx
<Progress steps={5} percent={60} />
```

## 属性

### Progress

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `type` | `line \| circle` | `line` | 进度条类型 |
| `steps` | `number` | - | 显示步骤进度条 |
| `animation` | `boolean` | - | 动画效果，仅在 `type=line` 时可用 |
| `status` | `success \| error \| normal \| warning` | - | 进度条状态 |
| `color` | `string \| { [key: string]: string; }` | - | 进度条颜色，优先级高于 `status`。传入对象时，会显示渐变色进度条。 |
| `trailColor` | `string` | - | 剩余进度条颜色。 |
| `showText` | `boolean` | `true` | 是否展示文本 |
| `formatText` | `(percent: number) => ReactNode` | - | 进度条文本函数 |
| `percent`（必填） | `number` | `0` | 百分比 |
| `strokeWidth` | `number` | - | 进度条线的宽度 |
| `width` | `string \| number` | - | 进度条的宽度。`circle` 类型的进度条仅支持数字类型的`width` |
| `size` | `small \| default \| mini \| large` | `default` | 不同尺寸的进度条 |
| `buffer` | `boolean` | - | 加载中的进度条是否显示缓冲区。仅对 `type=line` 且加载中的进度条有效。 |
| `bufferColor` | `string \| object` | - | 缓冲区的颜色 |
