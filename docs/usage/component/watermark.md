# 水印 Watermark

为内容添加水印

- 看效果：https://shanew923.github.io/design-system/#/component/watermark
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Watermark } from '@ds/react-arco';
```

## 适用

- 内部报表需要在截图中保留归属时用水印，标记随内容一起显示。

## 不适用

- 用户无权查看整页时用结果页说明权限限制，水印不能代替访问控制。

## 规则

- 水印仅覆盖需标记的区域，避开影响正文阅读的高对比图案。

## 示例

### 基本用法

在报告区域持续显示资料归属。

```tsx
import { Watermark } from '@ds/react-arco';

export default function Example() {
  return (
    <Watermark content="内部资料" gap={[48, 48]}>
      <div style={{ padding: 'var(--ds-space-16)', minHeight: 220 }}>季度经营报告</div>
    </Watermark>
  );
}
```

### 水印内容

单行文字

```tsx
<Watermark content={"内部资料"} gap={[48,48]} fontStyle={fontStyle}>{report}</Watermark>
```

多行文字

```tsx
<Watermark content={["内部资料", "林宁"]} gap={[48,48]} fontStyle={fontStyle}>{report}</Watermark>
```

### 方向与间距

```tsx
<Watermark
  content="仅供核对"
  rotate={0}
  gap={[48, 48]}
  fontStyle={{ color: 'rgba(134, 144, 156, 0.35)' }}
>
  <div style={{ minHeight: 260, padding: 'var(--ds-space-20)' }}>
    <h3>季度经营报告</h3>
    <p>本季度完成 128 笔订单，新增客户 24 家。</p>
    <p>其中上海仓完成 76 笔，杭州仓完成 52 笔。</p>
  </div>
</Watermark>
```

## 属性

### Watermark

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string` | - | 组件的 CSS 类名。 |
| `zIndex` | `string \| number` | - | zIndex |
| `width` | `number \| string` | - | 单个水印的宽度。`image` 时默认为 100，content 时默认为文本宽度 |
| `height` | `number \| string` | - | 单个水印的高度 |
| `rotate` | `number` | `-20` | 单个水印旋转角度 |
| `image` | `string` | - | 水印图片源，优先级比文字内容高 |
| `content` | `string \| string[]` | - | 水印的文字内容 |
| `fontStyle` | `{ color?: string; fontFamily?: string; fontSize?: number \| string; fontWeight?: number \| string; }` | `{color:`rgba(0, 0, 0, 0.12)`, fontFamily: `sans-serif`, fontSize: `14px`, fontWeight: `normal` }` | 水印文字样式 |
| `gap` | `[number, number]` | `[100, 100]` | 水印间的间距 |
| `offset` | `[number, number]` | `[`gaps[0] / 2`, `gaps[1] / 2`]` | 水印相对于 `container` 容器的偏移量。 |
| `getContainer` | `() => HTMLElement` | - | 添加水印的容器 `wrapper`，会把水印 `dom` 作为 `container` 的第一个子节点展示 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
