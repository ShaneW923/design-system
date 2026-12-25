# 控件尺寸 Sizes

统一同一行按钮和输入控件的高度

- 看效果：https://shanew923.github.io/design-system/#/component/sizes
- 尺寸、颜色和改动：[README.md](../../components/README.md)

## 引用

```tsx
import { Input, Button, Space } from '@ds/react-arco';
```

## 适用

- 同一行混排输入框、选择器和按钮时统一高度，保证对齐。
- 根据页面密度选档，筛选栏用小号，常规表单用默认档。

## 不适用

- 需要调节整张表格的行高时用表格密度，控件高度无法决定行间留白。

## 示例

### 基本用法

筛选栏中的输入框与查询按钮同高。

```tsx
import { Input, Button, Space } from '@ds/react-arco';

export default function Example() {
  return (
    <Space>
      <Input size="small" style={{ width: 120 }} placeholder="客户名称" />
      <Button size="small">查询</Button>
    </Space>
  );
}
```

### 控件高度

24

```tsx
<Button onClick={query} size="mini">查询</Button>
```

28

```tsx
<Button onClick={query} size="small">查询</Button>
```

32

```tsx
<Button onClick={query} size="default">查询</Button>
```

36

```tsx
<Button onClick={query} size="large">查询</Button>
```

### 独立尺寸

```tsx
import { Pagination, Space, Switch, Tag } from '@ds/react-arco';

<Space wrap size={24}>
  <Tag size="small" color="green">
    小号标签 · 20
  </Tag>
  <Space>
    <Switch size="small" defaultChecked />
    小号开关 · 16
  </Space>
  <Pagination total={60} />
</Space>
```
