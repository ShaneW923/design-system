# 加载中 Spin

等待数据加载

- 看效果：https://shanew923.github.io/design-system/#/component/spin
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Spin } from '@ds/react-arco';
```

## 适用

- 局部刷新无法确定进度时用加载中，保留原内容便于定位。

## 不适用

- 首次加载且布局可预期时用骨架屏，减少跳动。
- 完成比例可计算时用进度条，说明还有多少未完成。

## 规则

- 加载图标延迟 300ms 出现，局部刷新不遮挡整页。

## 示例

### 基本用法

仅覆盖正在更新的区域。

```tsx
import { Spin } from '@ds/react-arco';

export default function Example() {
  return (
    <Spin block style={{ width: '100%', maxWidth: 440 }} loading tip="正在更新" delay={300}>
      <div style={{ height: 160, padding: 'var(--ds-space-16)' }}>
        <strong>本月订单</strong>
        <p>已发货 124 笔</p>
        <p>待发货 12 笔</p>
      </div>
    </Spin>
  );
}
```

### 尺寸

16px

```tsx
<Spin block loading size={16} tip="正在更新">{orders}</Spin>
```

24px

```tsx
<Spin block loading size={24} tip="正在更新">{orders}</Spin>
```

32px

```tsx
<Spin block loading size={32} tip="正在更新">{orders}</Spin>
```

### 点状动画

```tsx
<Spin dot tip="正在同步" />
```

## 属性

### Spin

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `loading` | `boolean` | - | 是否为加载状态（仅在 `Spin` 有子节点时生效） |
| `size` | `number` | - | 加载动画的尺寸 |
| `icon` | `ReactNode` | - | 自定义图标，会自动旋转。 |
| `element` | `ReactNode` | - | 自定义元素，非图标，不附带旋转效果。可用于设置为 gif 图片等。 |
| `tip` | `string \| ReactNode` | - | 加载的文案 |
| `delay` | `number` | `300` | 延迟显示加载的时间 (ms) |
| `dot` | `boolean` | - | 是否使用点类型的动画 |
| `block` | `boolean` | - | 是否为块级元素 |
