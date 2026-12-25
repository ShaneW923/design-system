# 欢迎条 WelcomeBar

进入个人工作台需要确认身份和今日重点时使用，问候与提示可以同时阅读

- 看效果：https://shanew923.github.io/design-system/#/business/welcome-bar

## 用在哪里

- [个人工作台](../pattern/personal-workbench.md)：放在指标之前，以日期和称呼确认当前工作空间。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 问候 | 必有 | 根据时段和姓名生成 |
| 日期 | 必有 | 可附今日提醒 |
| 常用动作 | 可选 | 提供直达入口 |

## 状态和变体

- 上午问候：上午时段只展示问候与日期。
- 晚间提醒：晚间问候后补充收尾提醒。

## 适用

- 个人工作台首屏
- 当天有明确的工作提醒

## 不适用

- 单项统计，用指标卡
- 需要逐项处理，用待办

## 规则

| 规则 | 原因 |
| --- | --- |
| 保持中性底色 | 避免抢占下方数据的注意力 |
| 提示只写当日重点 | 避免重复待办列表 |
| 常用动作靠右 | 区分阅读和操作 |

## 示例

```tsx
import { WelcomeBar } from '@ds/business';
import { Button } from '@ds/react-arco';
export default function Example({ hour }: { hour?: number }) {
  const now = new Date();
  if (hour !== undefined) now.setHours(hour);
  return (
    <WelcomeBar
      name="林一"
      now={now}
      hint={
        hour === 9
          ? undefined
          : hour === 19
            ? '请核对明天的安排'
            : '今天有两项待办'
      }
      actions={
        hour === undefined ? (
          <Button href="#/business/todo-list">查看待办</Button>
        ) : undefined
      }
    />
  );
}
```

## 属性

### WelcomeBar

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name`（必填） | `string` | - | 显示名称 |
| `hint` | `string` | - | 欢迎语下方的提示 |
| `actions` | `ReactNode` | - | 可执行的操作 |
| `now` | `Date` | `new Date()` | 用来判断问候时段的时间 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### UserCard

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name`（必填） | `string` | - | 显示名称 |
| `department`（必填） | `string` | - | 所属部门 |
| `role`（必填） | `string` | - | 用户角色 |
| `metrics`（必填） | `MetricValueProps[]` | - | 展示的指标数据 |
| `onSettings` | `() => void` | - | 打开设置 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
