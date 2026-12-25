# 快捷筛选 QuickFilterBar

一两个条件就能缩小范围时使用，让表格保留更多可见行

- 看效果：https://shanew923.github.io/design-system/#/business/quick-filter-bar

## 用在哪里

- [树形表格](../pattern/tree-table.md)：在任务树上方，先缩小范围再展开层级，避免逐层查找。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 条件入口 | 可选 | 显示当前条件数 |
| 搜索 | 可选 | 按关键词缩小结果 |

## 状态和变体

- 带条件筛选：条件面板与关键词并排，已选数跟着条件变化。
- 切换范围：切换全部和我负责的两个范围。
- 范围较多：放不下的范围收进「更多」。

## 适用

- 切换常用范围
- 关键词配合少量条件

## 不适用

- 组合条件很多，用查询列表
- 按时间联动多图，用筛选栏

## 规则

| 规则 | 原因 |
| --- | --- |
| 快捷条件改变后直接查询 | 减少重复确认 |
| 入口显示已用条件数 | 收起后仍知道有筛选 |
| 常用范围保留在外面 | 切换时不用反复展开 |

## 示例

```tsx
import { QuickFilterBar } from '@ds/business';
import { Checkbox } from '@ds/react-arco';
import { useState } from 'react';
const rows = [
  { name: '协作平台', mine: true },
  { name: '订单中心', mine: false },
];
export default function Example() {
  const [keyword, search] = useState('');
  const [mine, toggle] = useState(false);
  const visible = rows.filter(
    (r) => r.name.includes(keyword) && (!mine || r.mine),
  );
  return (
    <>
      <QuickFilterBar
        keyword={keyword}
        onSearch={search}
        count={Number(mine)}
        panel={
          <Checkbox checked={mine} onChange={toggle}>
            我负责的
          </Checkbox>
        }
      />
      <div>
        {visible.map((r) => r.name).join('、') ||
          '没有符合条件的项目'}
      </div>
    </>
  );
}
```

## 属性

### QuickFilterBar

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `count` | `number` | `0` | 已生效的筛选条件数 |
| `panel` | `ReactNode` | - | 展开时显示的筛选面板 |
| `children` | `ReactNode` | - | 主体内容 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `keyword` | `string` | - | 搜索关键词 |
| `onSearch` | `(value: string) => void` | - | 搜索关键词变化时通知页面 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### QuickViews

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `{ key: string; label: ReactNode }[]` | - | 按显示顺序传入的条目 |
| `value`（必填） | `string` | - | 当前值 |
| `onChange`（必填） | `(key: string) => void` | - | 内容变化时回传新值 |
| `maxVisible` | `number` | `4` | 常驻显示的视图数量，其余收进更多菜单 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
