# 操作栏 ActionBar

详情需要审批、编辑等操作时使用，主要动作在阅读结束后仍可见

- 看效果：https://shanew923.github.io/design-system/#/business/action-bar

## 用在哪里

- [详情页头部](../pattern/details.md)：放在标题右侧。详情内容往往很长，操作和标题放在一起，打开页面就能看到。
- [详情抽屉底部](../pattern/details.md)：固定在抽屉底部，内容在中间滚动，读完就能操作。抽屉自带分隔线，不再加阴影。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 附加内容 | 可选 | 当前阶段、保存时间这类和操作有关的短信息。 |
| 更多 | 自动 | 操作超过 3 个时出现，收纳放不下的次要操作和危险操作。 |
| 次要操作 | 可选 | 有主要操作时最多直接显示 2 个，按传入顺序排列。 |
| 主要操作 | 可选 | 最多 1 个，始终在最右边，不会收进「更多」。 |

## 状态和变体

- 一到三个操作：全部直接显示，主要操作在最右。
- 超过三个：多出来的收进「更多」，主要操作不受影响。
- 有危险操作：点「删除项目」会先确认，焦点默认在「取消」上。
- 处理后变化：审批完成后操作消失，换成处理结果，避免重复提交。点「同意」试一下。
- 暂时不能操作：按钮禁用时，在旁边写明原因和怎么解决。
- 只能查看：没有主要操作时，全部用次要按钮，不硬凑一个主要按钮。

## 适用

- 详情页头部、详情抽屉底部，对当前这一条记录操作
- 操作数量会随状态或权限变化，需要自动收纳
- 同时有主要操作和删除这类危险操作

## 不适用

- 保存、提交表单时，用吸底操作栏
- 对表格勾选的多条记录操作时，用表格工具栏
- 表格每一行里的操作，用单元格的行操作

## 规则

| 规则 | 原因 |
| --- | --- |
| 最多直接显示 3 个操作，其余收进「更多」 | 操作太多会挤压标题，也难以分清主次 |
| 主要操作始终在最右，最多 1 个 | 位置固定，不用每次重新找 |
| 危险操作先确认，默认焦点在「取消」 | 防止误删 |
| 确认框写清楚后果，按钮写具体动作 | 「删除项目」比「确定」更不容易点错 |
| 抽屉里放在底部栏，不叠加阴影 | 抽屉已有分隔线，不需要两种分隔方式 |

## 示例

```tsx
import { useState } from 'react';
import { ActionBar } from '@ds/business';
import { Message } from '@ds/react-arco';

const notify = (text: string) => () => void Message.success(text);
const stages = ['立项', '规划', '执行', '验收', '结项'];

export default function Example() {
  const [stage, setStage] = useState(1);
  const last = stage === stages.length - 1;
  return (
    <ActionBar
      extra={<span style={{ marginRight: 'auto' }}>当前阶段：{stages[stage]}</span>}
      actions={[
        { key: 'edit', label: '编辑', onClick: notify('已打开编辑表单') },
        { key: 'share', label: '分享', onClick: notify('已复制链接') },
        { key: 'copy', label: '复制项目', onClick: notify('已复制项目') },
        {
          key: 'delete',
          label: '删除项目',
          danger: true,
          confirm: '删除后不可恢复，成员安排和动态也会一起删除。',
          onClick: notify('已删除项目'),
        },
        {
          key: 'next',
          label: last ? '重新开始' : '推进阶段',
          primary: true,
          onClick: () => setStage(last ? 0 : stage + 1),
        },
      ]}
    />
  );
}
```

## 属性

### ActionBar

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `actions` | `DetailAction[]` | `[]` | 可执行的操作 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
