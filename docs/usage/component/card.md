# 卡片 Card

组织一组相关内容

- 看效果：https://shanew923.github.io/design-system/#/component/card
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Button, Card, Space, Tag } from '@ds/react-arco';
```

## 适用

- 对象有独立封面、摘要或操作时用卡片，内容与操作归属明确。

## 不适用

- 逐条浏览动态时用列表，减少边框干扰。
- 多条记录按相同字段比较时用表格，便于横向核对。

## 规则

- 卡片标题标明对象，操作只影响当前卡片。

## 示例

### 基本用法

卡片先展示订单摘要，点击「查看明细」可以展开各仓库的待发货数量。

```tsx
import { useState } from 'react';
import { Button, Card, Space, Tag } from '@ds/react-arco';

export default function Example() {
  const [expanded, setExpanded] = useState(false);
  return (
    <Card
      title="订单中心"
      style={{ width: '100%', maxWidth: 362, boxSizing: 'border-box' }}
      extra={
        <Button type="text" size="small" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? '收起明细' : '查看明细'}
        </Button>
      }
    >
      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        <Space wrap>
          <Tag color="arcoblue">待发货 12 笔</Tag>
          <span>今日共收到 128 笔订单</span>
        </Space>
        <div>请在 17:00 前完成剩余订单的打包和出库，方便快递员集中揽收。</div>
        {expanded && <div>上海仓待发货 8 笔，杭州仓待发货 4 笔。</div>}
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--ds-space-8)' }}>
          <span>负责人　林宁</span>
          <span>14:30 更新</span>
        </div>
      </Space>
    </Card>
  );
}
```

### 尺寸

默认 · 标题栏 46px

```tsx
<Card size="default" title="订单中心">今日收到 128 笔订单，12 笔待发货。<br />负责人　林宁</Card>
```

小号 · 标题栏 40px

```tsx
<Card size="small" title="订单中心">今日收到 128 笔订单，12 笔待发货。<br />负责人　林宁</Card>
```

### 边框与悬停

```tsx
<Card bordered={false} hoverable title="订单中心">
  今日收到 128 笔订单，已发货 116 笔。
</Card>
```

### 简洁卡片

```tsx
import { Avatar, Button, Card, Space } from '@ds/react-arco';

<Card>
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
    <Space>
      <Avatar size={32}>林</Avatar>
      林宁
    </Space>
    <Button type="text" size="small">
      查看分工
    </Button>
  </div>
</Card>
```

### 图文与操作

```tsx
import { Avatar, Button, Card } from '@ds/react-arco';

<Card
  cover={<img src="/images/cover.jpg" alt="夕阳下的丘陵与农舍" />}
  actions={[
    <Button key="save" type="text" size="small">
      收藏
    </Button>,
  ]}
>
  <Card.Meta
    title="丘陵上的黄昏"
    description="太阳快落山时，柏树的影子越过小路，一直伸到远处的麦田。"
    avatar={<Avatar size={24}>林</Avatar>}
  />
</Card>
```

### 栅格布局

```tsx
<div
  style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(212px, 1fr))',
    gap: 'var(--ds-space-16)',
  }}
>
  <Card title="上海仓">8 笔待发货</Card>
  <Card title="杭州仓">4 笔待发货</Card>
  <Card title="北京仓">已全部发货</Card>
  <Card title="广州仓">已全部发货</Card>
</div>
```

### 加载状态

```tsx
import { Card, Skeleton } from '@ds/react-arco';

<Card title="订单中心">
  <Skeleton animation loading text={{ rows: 2 }}>
    今日收到 128 笔订单，已发货 116 笔。
  </Skeleton>
</Card>
```

### 内嵌网格

```tsx
<Card title="各仓发货进度">
  <Card.Grid hoverable style={{ width: '50%', padding: 'var(--ds-space-16)' }}>
    上海仓：8 笔待发货
  </Card.Grid>
  <Card.Grid hoverable style={{ width: '50%', padding: 'var(--ds-space-16)' }}>
    杭州仓：4 笔待发货
  </Card.Grid>
</Card>
```

### 嵌套卡片

```tsx
<Card title="上海仓">
  <Space direction="vertical" size={12} style={{ width: '100%' }}>
    <Card size="small" title="待打包">
      5 笔订单，16:30 前完成打包。
    </Card>
    <Card size="small" title="待揽收">
      3 笔订单，17:00 交接揽收。
    </Card>
  </Space>
</Card>
```

### 带页签

```tsx
import { Card, Tabs } from '@ds/react-arco';

<Card title="发货进度">
  <Tabs defaultActiveTab="pending">
    <Tabs.TabPane key="pending" title="待发货 12">
      上海仓 8 笔，杭州仓 4 笔。
    </Tabs.TabPane>
    <Tabs.TabPane key="shipped" title="已发货 116">
      已签收 92 笔，运输中 24 笔。
    </Tabs.TabPane>
  </Tabs>
</Card>
```

## 属性

### Card

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `id` | `string` | - | 元素标识。 |
| `bordered` | `boolean` | `true` | 是否有边框 |
| `loading` | `boolean` | - | 是否为加载中 |
| `hoverable` | `boolean` | - | 是否可悬浮 |
| `size` | `default \| small` | `default` | 卡片尺寸 |
| `title` | `string \| ReactNode` | - | 卡片标题 |
| `extra` | `string \| ReactNode` | - | 卡片右上角的操作区域 |
| `cover` | `ReactNode` | - | 卡片封面 |
| `actions` | `ReactNode[]` | - | 卡片底部的操作组 |
| `headerStyle` | `CSSProperties` | - | 自定义标题区域样式 |
| `bodyStyle` | `CSSProperties` | - | 内容区域自定义样式 |

### Card.Meta

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `actionList` | `ReactNode[]` | - | 卡片底部的操作列表。 |
| `avatar` | `ReactNode` | - | 头像 |
| `title` | `string \| ReactNode` | - | 标题 |
| `description` | `string \| ReactNode` | - | 描述 |

### Card.Grid

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `hoverable` | `boolean` | - | 是否可以悬浮 |
