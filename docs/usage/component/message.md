# 全局提示 Message

短暂反馈操作结果

- 看效果：https://shanew923.github.io/design-system/#/component/message
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Button, Message } from '@ds/react-arco';
```

## 适用

- 保存成功或一句话能说清的失败用全局提示，用户可以继续当前任务。

## 不适用

- 需要查看明细或处理部分失败时用通知提醒框，避免错过操作。
- 长期影响当前区域的风险用警告提示，方便回看。
- 需要先确认再继续时用对话框，让用户明确选择。

## 规则

- 全局消息显示 3 秒，不放操作按钮和链接。

## 示例

### 基本用法

画布中的提示保持显示，实际使用时 3 秒后自动消失。

```tsx
import { Button, Message } from '@ds/react-arco';

export default function Example() {
  return <Button onClick={() => Message.success('已保存')}>显示提示</Button>;
}
```

### 类型

成功

```tsx
Message.success("已保存");
```

失败

```tsx
Message.error("保存失败，请重试");
```

警告

```tsx
Message.warning("请先选择项目");
```

信息

```tsx
Message.info("正在同步数据");
```

### 实际触发

```tsx
import { Button, Message, Space } from '@ds/react-arco';

<Space wrap>
  <Button onClick={() => Message.success('已保存')}>成功</Button>
  <Button onClick={() => Message.error('保存失败，请稍后重试')}>失败</Button>
  <Button onClick={() => Message.warning('还有未填写的必填项')}>警告</Button>
  <Button onClick={() => Message.info('已复制')}>信息</Button>
</Space>
```

### 手动关闭

```tsx
<Button onClick={() => Message.info({ content: '筛选条件已保存', closable: true })}>
  保存筛选
</Button>
```

### 更新同一条提示

```tsx
<Button
  onClick={() => {
    Message.loading({ id: 'import', content: '正在导入订单' });
    setTimeout(
      () => Message.success({ id: 'import', content: '已导入 12 笔订单' }),
      1200,
    );
  }}
>
  导入订单
</Button>
```

## 属性

### Message

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `transitionClassNames` | `string` | - | 消息弹出动画的类名，见 react-transition-group 的 `classNames` |
| `transitionTimeout` | `{ enter?: number; exit?: number; }` | `{enter: 100, exit: 300}` | 动画持续时间，见 react-transition-group 的 `timeout` |
| `content`（必填） | `ReactNode \| string` | - | 消息内容 |
| `showIcon` | `boolean` | `true` | 是否显示图标 |
| `icon` | `ReactNode` | - | 自定义图标 |
| `duration` | `number` | `3000` | 自动关闭的时间，单位为 `ms` |
| `onClose` | `() => void` | - | 关闭时的回调 |
| `id` | `string` | - | 当前消息的唯一标识，可以用来更新消息 |
| `position` | `top \| bottom` | - | 消息的位置，分为 `top` 上方和 `bottom` 下方 |
| `closable` | `boolean` | `true` | 是否显示关闭按钮 |
| `closeIcon` | `ReactNode` | - | 自定义右上角关闭按钮 |
| `type` | `string` | - | 消息类型。 |

### Message.config

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `maxCount` | `number` | - | 同时显示的最大条数。 |
| `prefixCls` | `string` | - | 样式类名前缀。 |
| `getContainer` | `() => HTMLElement` | - | 返回挂载提示的容器。 |
| `duration` | `number` | - | 显示时长，单位为毫秒，设为 0 时需主动关闭。 |
| `rtl` | `boolean` | - | 从右到左排列。 |
| `closable` | `boolean` | - | 是否显示关闭按钮。 |
