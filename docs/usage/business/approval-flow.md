# 审批流 ApprovalFlow

审批需要核对每一步的处理人和结论时使用，方便找到当前节点

- 看效果：https://shanew923.github.io/design-system/#/business/approval-flow

## 用在哪里

- [审批详情](../pattern/approval.md)：放在申请信息下方，处理前先核对上一位审批人的结果和意见。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 审批节点 | 必有 | 按流程顺序排列 |
| 处理结果 | 必有 | 用文字说明当前状态 |
| 抄送 | 可选 | 单独显示知会人员 |

## 状态和变体

- 多个审批人：逐步核对审批状态、意见和时间。
- 驳回意见：驳回意见写在对应审批人下方。
- 尚无申请：没有审批节点时显示空提示。

## 适用

- 多人依次处理一笔申请
- 需要区分审批人和抄送人

## 不适用

- 自由讨论，用评论列表
- 记录任意变更，用动态记录

## 规则

| 规则 | 原因 |
| --- | --- |
| 按流程顺序排列 | 明确下一位处理人 |
| 驳回时保留意见 | 申请人知道需要改什么 |
| 抄送人单独列出 | 避免误认作审批节点 |

## 示例

```tsx
import { ApprovalFlow } from '@ds/business';
export default function Example({
  rejected = false,
  empty = false,
}) {
  return (
    <ApprovalFlow
      cc={empty ? [] : ['陈晨', '赵琳']}
      nodes={
        empty
          ? []
          : [
              { id: '1', person: '林一', status: '已提交' },
              {
                id: '2',
                person: '陈二',
                status: rejected ? '已驳回' : '审批中',
                opinion: rejected
                  ? '请补充采购报价单'
                  : undefined,
              },
            ]
      }
    />
  );
}
```

## 属性

### ApprovalFlow

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `nodes`（必填） | `ApprovalNode[]` | - | 按流程先后排列的审批节点 |
| `cc` | `string[]` | - | 抄送人员 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
