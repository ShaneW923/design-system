# 列表 List

连续展示同类条目

- 看效果：https://shanew923.github.io/design-system/#/component/list
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Avatar, List, Tag } from '@ds/react-arco';
```

## 适用

- 依次阅读待办或动态时用列表，每行可容纳长短不同的摘要。

## 不适用

- 按相同字段横向比较时用表格，便于排序。
- 独立展示封面、摘要和操作时用卡片，让操作归属清晰。

## 规则

- 同类条目的标题和操作保持在相同位置。

## 示例

### 基本用法

任务名称靠左，处理状态放在每行末尾。

```tsx
import { Avatar, List, Tag } from '@ds/react-arco';

const tasks = [
  { title: '核对订单', owner: '林宁', state: '已完成', color: 'green' },
  { title: '打印面单', owner: '陈晨', state: '进行中', color: 'arcoblue' },
  { title: '联系揽收', owner: '周晴', state: '待处理', color: 'gray' },
];

export default function Example() {
  return (
    <List
      header="今日出库任务"
      dataSource={tasks}
      render={({ title, owner, state, color }) => (
        <List.Item key={title} extra={<Tag color={color}>{state}</Tag>}>
          <List.Item.Meta
            avatar={<Avatar size={28}>{owner[0]}</Avatar>}
            title={title}
            description={owner}
          />
        </List.Item>
      )}
    />
  );
}
```

### 尺寸

小号

```tsx
<List size="small" header="今日出库任务" dataSource={tasks} render={renderTask} />
```

默认

```tsx
<List size="default" header="今日出库任务" dataSource={tasks} render={renderTask} />
```

大号

```tsx
<List size="large" header="今日出库任务" dataSource={tasks} render={renderTask} />
```

### 头像与操作

```tsx
import { useState } from 'react';
import { Avatar, Button, List } from '@ds/react-arco';

const tasks = [
  { title: '整理需求清单', owner: '林宁', due: '今天 18:00 前完成' },
  { title: '确认交付范围', owner: '陈晨', due: '明天 12:00 前完成' },
  { title: '更新项目计划', owner: '周晴', due: '12-20 前完成' },
];

function TaskList() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <List
      header={`待办事项 · 已完成 ${done.length}/${tasks.length}`}
      dataSource={tasks}
      render={({ title, owner, due }) => {
        const checked = done.includes(title);
        return (
          <List.Item
            key={title}
            actions={[
              <Button
                key="toggle"
                type="text"
                size="small"
                onClick={() => setDone(checked ? done.filter((t) => t !== title) : [...done, title])}
              >
                {checked ? '撤销' : '完成'}
              </Button>,
            ]}
          >
            <List.Item.Meta
              avatar={<Avatar size={32}>{owner[0]}</Avatar>}
              title={title}
              description={`${owner} · ${checked ? '已完成' : due}`}
            />
          </List.Item>
        );
      }}
    />
  );
}
```

### 分页浏览

```tsx
const tasks = [
  ['林宁', '整理需求清单', '今天 18:00 前完成'],
  ['陈晨', '确认交付范围', '明天 12:00 前完成'],
  ['周晴', '更新项目计划', '12-20 前完成'],
];

<List
  pagination={{ pageSize: 2 }}
  dataSource={tasks}
  render={([name, task]) => (
    <List.Item key={task} extra={name}>
      {task}
    </List.Item>
  )}
/>
```

### 无边框

```tsx
const tasks = [
  ['林宁', '整理需求清单', '今天 18:00 前完成'],
  ['陈晨', '确认交付范围', '明天 12:00 前完成'],
  ['周晴', '更新项目计划', '12-20 前完成'],
];

<List
  bordered={false}
  dataSource={tasks}
  render={([name, task]) => (
    <List.Item key={task} extra={name}>
      {task}
    </List.Item>
  )}
/>
```

## 属性

### List

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `paginationInFooter` | `boolean` | - | 是否在底部展示分页。 |
| `height` | `number` | - | 容器高度。 |
| `wrapperStyle` | `CSSProperties` | - | 指定最外层包裹元素的样式 |
| `wrapperClassName` | `string \| string[]` | - | 指定最外层包裹元素的类名 |
| `dataSource` | `T[]` | - | 列表渲染数据源，当children存在时，可不传此参数 (dataSource优先级更高） |
| `render` | `(item: T, index: number) => ReactNode` | - | 单个列表渲染函数，当 children 存在时，可不传此参数 |
| `children` | `ReactNode` | - | 当 dataSource 和 render 存在时，可不传此参数 |
| `size` | `small \| default \| large` | - | 列表的尺寸 |
| `header` | `ReactNode` | - | 列表头部 |
| `footer` | `ReactNode` | - | 列表底部 |
| `pagination` | `boolean \| PaginationProps` | - | 是否使用翻页，也可传入 `Pagination` 的配置 |
| `bordered` | `boolean` | `true` | 是否显示边框 |
| `split` | `boolean` | `true` | 是否显示分割线 |
| `grid` | `ListGridProps` | - | 列表栅格配置 |
| `loading` | `boolean` | - | 是否加载中 |
| `hoverable` | `boolean` | - | 列表项是否可悬浮 |
| `onReachBottom` | `(currentPage: number) => void` | - | 滚动至底部触发函数 |
| `offsetBottom` | `number` | `0` | 触发底部函数的距离阙值 |
| `defaultCurrent` | `number` | `1` | 滚动加载数据当前页码 |
| `throttleDelay` | `number` | `500` | 节流延时 |
| `listRef` | `MutableRefObject<ListHandle>` | - | 当前列表的引用 |
| `onListScroll` | `(elem: Element) => void` | - | 列表滚动回调函数,参数为列表滚动元素，当onReachBottom无法满足需求，可自定义滚动监听函数。 |
| `scrollLoading` | `string \| ReactNode` | - | 滚动加载状态时，滚动到底部的提示 |
| `noDataElement` | `ReactNode` | - | 没有数据的时候显示的元素 |
| `virtualListProps` | `AvailableVirtualListProps` | - | 传递虚拟列表属性，传入此参数以开启虚拟滚动 |

### List.Item

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string` | - | 组件的 CSS 类名。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `actions` | `ReactNode[]` | - | 列表项下方内容（列表操作组） |
| `extra` | `ReactNode` | - | 列表最右侧内容，额外内容 |
| `actionLayout` | `horizontal \| vertical` | `horizontal` | 列表操作组的位置，默认horizontal，出现在右侧；vertical出现在下方。 |

### List.Item.Meta

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `className` | `string` | - | 组件的 CSS 类名。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `title` | `ReactNode` | - | 列表元素标题 |
| `avatar` | `ReactNode` | - | 列表元素的图标 |
| `description` | `ReactNode` | - | 列表元素描述内容 |
