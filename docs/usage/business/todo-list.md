# 待办 TodoList

汇总个人待办和审批时使用，用户能直接处理下一项工作

- 看效果：https://shanew923.github.io/design-system/#/business/todo-list

## 用在哪里

- [个人工作台](../pattern/personal-workbench.md)：放在主区第一张卡片，占 8 列。打开工作台先看到要处理的事，日程和常用入口在右侧辅助。
- [手机](../pattern/personal-workbench.md)：宽度小于 768 时占满一行，「去处理」换到事项下方，标题和截止时间保持完整。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 分类切换 | 必有 | 待办、待我审批、我发起的，各带数量，不点开也知道还剩多少。 |
| 完成 | 必有 | 不用进详情就能勾掉。已完成的事项不能再勾。 |
| 事项名称 | 必有 | 点名称和点「去处理」效果一样。 |
| 状态 | 必有 | 不传时显示「待处理」。 |
| 人员和截止时间 | 必有 | 逾期时截止时间变红，并写明「已逾期」。 |
| 去处理 | 必有 | 打开 560 宽的详情抽屉，处理完回到原位置。 |
| 查看全部 | 必有 | 进入完整的待办页，写明总数。 |

## 状态和变体

- 勾选完成：点复选框试一下：先划线，2 秒后移出，之后 6 秒内可以撤销。2 秒内取消勾选就不移出。
- 已逾期：只把截止时间标红并加文字，不把整行标红。
- 名称很长：名称最多占一行，放不下时省略，指上去看全文；状态换到下一行，「去处理」始终可见。
- 全部处理完：保留分类切换，用户还能去看待审批和自己发起的。
- 加载中：卡片标题先出现，内容用骨架占位。
- 加载失败：只影响这一张卡片，其他卡片照常使用，点「重试」只重新加载待办。

## 适用

- 工作台首屏，汇总一个人今天要处理的事项
- 事项来自多个模块，需要在一处看到并直接处理
- 每条事项都有明确的负责人和截止时间

## 不适用

- 要按条件筛选或批量处理时，用查询列表
- 只需要阅读、不需要处理的内容，用公告
- 按状态推进团队任务时，用任务看板

## 规则

| 规则 | 原因 |
| --- | --- |
| 勾选后先划线，2 秒后移出 | 让人看清勾的是哪一条，勾错了能马上取消 |
| 移出后 6 秒内可以撤销，提示里写明事项名称 | 知道处理的是哪一条，误操作能恢复 |
| 「去处理」打开单栏 560 详情抽屉 | 不离开工作台，处理完接着看下一条 |
| 逾期用红色加「已逾期」文字 | 不能只靠颜色传达 |
| 加载失败只替换这张卡片的内容，并提供「重试」 | 其他区块仍然可以继续使用 |

## 示例

```tsx
import { useState } from 'react';
import { DetailDrawer, Person, TodoList, WorkbenchCard, type TodoItem } from '@ds/business';

const initial: TodoItem[] = [
  { id: 'T1', title: '整理项目评审材料', scope: 'todo', person: '林一', due: '2026-12-09 18:00' },
  {
    id: 'T2',
    title: '确认接口联调计划',
    scope: 'todo',
    person: '周宁',
    due: '2026-12-08 18:00',
    overdue: true,
  },
  { id: 'T3', title: '更新协作规范文档', scope: 'todo', person: '陈禾', due: '2026-12-10 12:00' },
  {
    id: 'A1',
    title: '项目资源调整申请',
    scope: 'approval',
    person: '许川',
    due: '2026-12-09 17:00',
    status: '待审批',
  },
];

export default function Example() {
  const [items, setItems] = useState(initial);
  const [opened, setOpened] = useState<TodoItem>();
  return (
    <WorkbenchCard title="我的待办">
      <TodoList
        items={items}
        onChange={setItems}
        onOpen={setOpened}
        onMore={() => setItems(initial)}
      />
      <DetailDrawer
        visible={!!opened}
        onClose={() => setOpened(undefined)}
        record={
          opened && {
            id: opened.id,
            title: opened.title,
            fields: [
              { label: '发起人', value: <Person name={opened.person} /> },
              { label: '截止时间', value: opened.due },
            ],
          }
        }
      />
    </WorkbenchCard>
  );
}
```

## 属性

### TodoList

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `TodoItem[]` | - | 按显示顺序传入的条目 |
| `scopes` | `{ key: string; label: string }[]` | `待办 todo、待我审批 approval、我发起的 created` | 分类标签，第一个默认选中 |
| `onChange`（必填） | `(items: TodoItem[]) => void` | - | 内容变化时回传新值 |
| `onOpen`（必填） | `(item: TodoItem) => void` | - | 打开待办详情 |
| `onMore` | `() => void` | - | 打开更多操作 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
