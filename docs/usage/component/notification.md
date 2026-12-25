# 通知提醒框 Notification

在页面角落展示通知

- 看效果：https://shanew923.github.io/design-system/#/component/notification
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Button, Notification } from '@ds/react-arco';
```

## 适用

- 导出等后台任务结束时用通知提醒框，用户可以稍后阅读。
- 部分成功且需要处理失败项时用通知提醒框，留出查看明细的时间。

## 不适用

- 一句话能读完的即时结果用全局提示，减少堆积。
- 页面内持续的风险用警告提示，保留对应位置。
- 需要立即作出选择时用对话框，避免遗漏决定。

## 规则

- 通知不自动关闭，需要继续处理时提供操作入口。

## 示例

### 基本用法

保留后台导出结果，用户看完后手动关闭。

```tsx
import { Button, Notification } from '@ds/react-arco';

export default function Example() {
  return (
    <Button
      onClick={() =>
        Notification.success({ title: '导出完成', content: '文件已生成，请到下载中心查看。' })
      }
    >
      导出
    </Button>
  );
}
```

### 结果

成功

```tsx
Notification.success({title:"导出完成"});
```

失败

```tsx
Notification.error({title:"导出失败"});
```

### 实际触发

```tsx
import { Button, Notification, Space } from '@ds/react-arco';

<Space wrap>
  <Button
    onClick={() =>
      Notification.success({
        title: '导入完成',
        content: '成功 98 条，失败 2 条。',
        duration: 0,
      })
    }
  >
    导入完成
  </Button>
  <Button
    onClick={() =>
      Notification.info({
        title: '导出任务已完成',
        content: '文件已生成，可前往下载中心查看。',
        duration: 0,
      })
    }
  >
    导出完成
  </Button>
  <Button
    onClick={() =>
      Notification.error({
        title: '同步失败',
        content: '与外部系统的连接已断开。',
        duration: 0,
      })
    }
  >
    同步失败
  </Button>
</Space>
```

### 弹出位置

```tsx
<Button
  onClick={() =>
    Notification.info({
      // 可选 topLeft、topRight、bottomLeft、bottomRight
      position: 'topLeft',
      title: '任务提醒',
      content: '本周发货报表已生成。',
    })
  }
>
  左上
</Button>
```

### 更新进度

```tsx
<Button
  onClick={() => {
    Notification.info({
      id: 'export',
      title: '正在导出',
      content: '正在整理订单记录。',
      duration: 0,
    });
    setTimeout(
      () =>
        Notification.success({
          id: 'export',
          title: '导出完成',
          content: '共导出 128 条记录。',
          duration: 0,
        }),
      1200,
    );
  }}
>
  模拟导出
</Button>
```

## 属性

### Notification

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string` | - | 组件的 CSS 类名。 |
| `title` | `ReactNode \| string` | - | 通知标题 |
| `content`（必填） | `ReactNode \| string` | - | 通知内容 |
| `showIcon` | `boolean` | `true` | 是否显示图标 |
| `icon` | `ReactNode` | - | 自定义图标 |
| `duration` | `number` | `3000` | 自动关闭的时间，单位为 `ms` |
| `onClose` | `() => void` | - | 关闭时的回调 |
| `id` | `string` | - | 当前通知的唯一标识，可以用来更新消息 |
| `position` | `topLeft \| topRight \| bottomLeft \| bottomRight` | - | 消息的位置，分为 `topLeft` 左上方、`topRight` 右上方、`bottomLeft` 左下方和 `bottomRight` 右下方 |
| `btn` | `ReactNode` | - | 添加操作按钮 |
| `closable` | `boolean` | `true` | 是否显示关闭按钮 |
| `closeIcon` | `ReactNode` | - | 自定义右上角关闭按钮 |
| `type` | `string` | - | 消息类型。 |

### Notification.config

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `maxCount` | `number` | - | 同时显示的最大条数。 |
| `prefixCls` | `string` | - | 样式类名前缀。 |
| `getContainer` | `() => HTMLElement` | - | 返回挂载提示的容器。 |
| `duration` | `number` | - | 显示时长，单位为毫秒，设为 0 时需主动关闭。 |
| `rtl` | `boolean` | - | 从右到左排列。 |
