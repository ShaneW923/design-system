# 警告提示 Alert

在页面内提示重要信息

- 看效果：https://shanew923.github.io/design-system/#/component/alert
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Alert } from '@ds/react-arco';
```

## 适用

- 状态或风险持续影响当前区域时用警告提示，用户处理前能反复查阅。

## 不适用

- 简单结果用全局提示，三秒即可读完。
- 后台任务结束用通知提醒框，离开任务区域后仍能查看。
- 必须先做决定时用对话框，防止继续误操作。

## 规则

- 提示写出影响范围和可采取的下一步，放在相关内容附近。

## 示例

### 基本用法

把持续有效的权限说明留在受影响的区域。

```tsx
import { Alert } from '@ds/react-arco';

export default function Example() {
  return <Alert type="warning" content="当前为只读模式，请联系管理员开通编辑权限。" />;
}
```

### 类型

信息

```tsx
<Alert type="info" title="订单自动同步" content="系统每小时同步一次各仓库的订单。" />
```

成功

```tsx
<Alert type="success" title="订单已同步" content="本次同步完成，共更新 128 笔订单。" />
```

警告

```tsx
<Alert type="warning" title="部分订单待确认" content="有 3 笔订单缺少收货地址，请核对。" />
```

错误

```tsx
<Alert type="error" title="订单同步失败" content="网络连接已中断，请恢复连接后重试。" />
```

### 标题与说明

```tsx
<Alert
  type="warning"
  title="部分订单缺少地址"
  content="请补充 3 笔订单的收货地址后再打印面单。"
/>
```

### 关闭与恢复

```tsx
<Alert type="error" title="暂无权限" content="请联系管理员开通查看权限。" closable />
```

### 内联操作

```tsx
import { Alert, Button } from '@ds/react-arco';

<Alert
  type="warning"
  content="订单同步中断，请重试。"
  action={
    <Button size="small" onClick={() => {}}>
      重试
    </Button>
  }
/>
```

## 属性

### Alert

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 自定义类名 |
| `action` | `ReactNode` | - | 自定义操作项 |
| `closable` | `boolean` | - | 是否可关闭 |
| `closeable` | `boolean` | - | 是否显示关闭入口。 |
| `onClose` | `(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void` | - | 关闭的回调 |
| `afterClose` | `() => void` | - | 关闭动画结束后执行的回调 |
| `type` | `info \| success \| warning \| error` | `info` | 警告的类型 |
| `title` | `ReactNode` | - | 标题 |
| `content` | `ReactNode` | - | 内容 |
| `icon` | `ReactNode` | - | 可以指定自定义图标，`showIcon` 为 `true` 时生效。 |
| `closeElement` | `ReactNode` | - | 自定义关闭按钮 |
| `showIcon` | `boolean` | `true` | 是否显示图标 |
| `banner` | `boolean` | - | 是否用作顶部公告 |
