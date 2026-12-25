# 骨架屏 Skeleton

加载时保留内容轮廓

- 看效果：https://shanew923.github.io/design-system/#/component/skeleton
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Skeleton } from '@ds/react-arco';
```

## 适用

- 首次打开且结构已知时用骨架屏，内容出现后布局更稳定。

## 不适用

- 已有内容局部刷新时用加载中，保留旧数据。
- 任务有真实完成比例时用进度条，便于判断进展。

## 规则

- 占位块接近最终布局，数据返回后用真实内容替换。

## 示例

### 基本用法

用图片和三行文字预留内容位置。

```tsx
import { Skeleton } from '@ds/react-arco';

export default function Example() {
  return <Skeleton animation image text={{ rows: 3 }} style={{ width: '100%', maxWidth: 440 }} />;
}
```

### 内容

文字

```tsx
<Skeleton text={{rows:2}} style={{width:"100%"}} />
```

图文

```tsx
<Skeleton image text={{rows:2}} style={{width:"100%"}} />
```

### 加载切换

```tsx
import { Descriptions, Skeleton } from '@ds/react-arco';

const customer = [
  { label: '客户名称', value: '星河科技' },
  { label: '负责人', value: '林宁' },
  { label: '订单数量', value: '136 笔' },
];

function CustomerDetail({ loading }: { loading: boolean }) {
  return (
    <Skeleton animation loading={loading} text={{ rows: 4 }}>
      <Descriptions border column={1} data={customer} />
    </Skeleton>
  );
}

<CustomerDetail loading />
```

## 属性

### Skeleton

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string` | - | 组件的 CSS 类名。 |
| `animation` | `boolean` | - | 是否显示动画效果 |
| `loading` | `boolean` | `true` | 是否显示子组件。为 `true` 时候显示占位符 |
| `image` | `SkeletonImageProps \| boolean` | - | 是否显示图片占位 |
| `text` | `SkeletonTextProps \| boolean` | `true` | 是否显示文本占位 |
