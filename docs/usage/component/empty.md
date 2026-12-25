# 空状态 Empty

说明没有数据的原因

- 看效果：https://shanew923.github.io/design-system/#/component/empty
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Empty } from '@ds/react-arco';
```

## 适用

- 列表暂无记录、筛选无结果或局部无权限时用空状态，保留其他区域可用。

## 不适用

- 整页任务结束或整页无法访问时用结果页，明确结果与后续操作。
- 加载尚未完成时用加载中，避免误报没有数据。

## 规则

- 文案见 基础规范 · 交互「空状态」：暂无项目 / 没有符合条件的结果 / 暂无权限查看。

## 示例

### 基本用法

在项目列表内说明当前没有数据。

```tsx
import { Empty } from '@ds/react-arco';

export default function Example() {
  return <Empty description="暂无项目" />;
}
```

### 空状态与操作

暂无数据

```tsx
<Empty icon={noData} description={<Space direction="vertical" align="center"><strong></strong><span></span><Button type="primary" onClick={create}>新建示例项目</Button></Space>} />
```

搜索无结果

```tsx
<Empty icon={noResults} description={<Space direction="vertical" align="center"><strong></strong><span></span><Button type="primary" onClick={clearFilters}>清空筛选</Button></Space>} />
```

加载失败

```tsx
<Empty icon={loadError} description={<Space direction="vertical" align="center"><strong></strong><span></span><Button type="primary" onClick={retry}>重新加载</Button></Space>} />
```

### 无访问权限

```tsx
<Empty description="暂无查看权限，请联系项目管理员开通。" />
```

## 属性

### Empty

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `description` | `ReactNode` | - | 显示文案 |
| `icon` | `ReactNode` | - | 自定义显示图案 |
| `imgSrc` | `string` | - | 将图标替换为图片 |
