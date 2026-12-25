# 页头 PageHeader

展示页面标题、返回和操作

- 看效果：https://shanew923.github.io/design-system/#/component/page-header
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { PageHeader, Message } from '@ds/react-arco';
```

## 适用

- 详情页需集中展示标题、标识和返回入口时用页头，让操作与对象对应。

## 不适用

- 只标明多个父级路径时用面包屑，允许跳回指定层级。

## 规则

- 页面标题全站一种大小；详情页需要返回时用页头组件的返回按钮（要同时传 backIcon，组件库只传 onBack 不显示箭头）。

## 示例

### 基本用法

详情标题旁同时提供返回箭头和事件。

```tsx
import { PageHeader, Message } from '@ds/react-arco';

export default function Example() {
  return (
    <PageHeader
      style={{ width: '100%' }}
      title="客户详情"
      subTitle="C10001"
      backIcon
      onBack={() => Message.info('返回客户列表')}
    >
      <p>星河科技 · 负责人 林宁</p>
      <p>已签约　杭州</p>
    </PageHeader>
  );
}
```

### 导航路径

基础页头

```tsx
<PageHeader title="星河科技" backIcon onBack={goBack} extra={follow}>{details}</PageHeader>
```

带面包屑

```tsx
<PageHeader title="星河科技" backIcon onBack={goBack} breadcrumb={{children:crumbs}} extra={follow}>{details}</PageHeader>
```

### 详情与操作

```tsx
import { useState } from 'react';
import { Button, Descriptions, Message, PageHeader } from '@ds/react-arco';

const customer = [
  { label: '负责人', value: '林宁' },
  { label: '所属地区', value: '杭州' },
  { label: '状态', value: '已签约' },
];

function ProjectHeader() {
  const [saved, setSaved] = useState(false);
  return (
    <PageHeader
      title="客户详情"
      backIcon
      onBack={() => Message.info('返回客户列表')}
      extra={
        <Button size="small" onClick={() => setSaved(!saved)}>
          {saved ? '取消关注' : '关注'}
        </Button>
      }
    >
      <Descriptions data={customer} column={1} />
    </PageHeader>
  );
}
```

## 属性

### PageHeader

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `title` | `ReactNode` | - | 主标题 |
| `subTitle` | `ReactNode` | - | 次级标题 |
| `breadcrumb` | `BreadcrumbProps` | - | 面包屑，接受面包屑的所有属性, BreadcrumbProps |
| `backIcon` | `ReactNode \| boolean` | - | 返回图标，设置为 `false` 时会隐藏图标 |
| `extra` | `ReactNode` | - | 展示额外内容 |
| `footer` | `ReactNode` | - | 底部内容 |
| `onBack` | `(e: MouseEvent) => void` | - | 点击返回图标的回调 |
