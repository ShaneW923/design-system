# 步骤条 Steps

显示流程进度

- 看效果：https://shanew923.github.io/design-system/#/component/steps
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Steps } from '@ds/react-arco';
```

## 适用

- 任务按预设顺序推进时用步骤条，用户能看到当前位置和后续步骤。

## 不适用

- 仅回看已发生的事件时用时间轴，避免暗示还有待办步骤。

## 规则

- 分步表单用默认样式；审批、物流这类进度用点状（dot）或竖直；详情页头部的阶段条用箭头式（arrow）。
- 不用导航式（navigation）。

## 示例

### 基本用法

核对是当前步骤，提交仍未开始。

```tsx
import { Steps } from '@ds/react-arco';

export default function Example() {
  return (
    <Steps current={2} style={{ width: '94%' }}>
      <Steps.Step title="填写" />
      <Steps.Step title="核对" />
      <Steps.Step title="提交" />
    </Steps>
  );
}
```

### 类型

默认

```tsx
<Steps type="default" current={current} onChange={setCurrent}><Steps.Step title="提交"/><Steps.Step title="审核"/><Steps.Step title="完成"/></Steps>
```

点状

```tsx
<Steps type="dot" current={current} onChange={setCurrent}><Steps.Step title="提交"/><Steps.Step title="审核"/><Steps.Step title="完成"/></Steps>
```

箭头

```tsx
<Steps type="arrow" current={current} onChange={setCurrent}><Steps.Step title="提交"/><Steps.Step title="审核"/><Steps.Step title="完成"/></Steps>
```

### 分步表单

```tsx
import { useState } from 'react';
import { Button, Space, Steps } from '@ds/react-arco';

function StepForm() {
  const [cur, setCur] = useState(2);
  return (
    <>
      <Steps current={cur} style={{ maxWidth: 720 }}>
        <Steps.Step title="填写信息" description="基本资料" />
        <Steps.Step title="上传材料" description="营业执照" />
        <Steps.Step title="提交审核" />
      </Steps>
      <Space style={{ marginTop: 'var(--ds-space-16)' }}>
        <Button size="small" disabled={cur <= 1} onClick={() => setCur((c) => c - 1)}>
          上一步
        </Button>
        <Button
          size="small"
          type="primary"
          disabled={cur >= 3}
          onClick={() => setCur((c) => c + 1)}
        >
          下一步
        </Button>
      </Space>
    </>
  );
}
```

### 竖直排列

```tsx
<Steps direction="vertical" current={2} style={{ maxWidth: 320 }}>
  <Steps.Step title="已发货" description="2026-11-27 10:00" />
  <Steps.Step title="运输中" description="2026-11-28 08:30" />
  <Steps.Step title="待签收" />
</Steps>
```

### 异常步骤

```tsx
<Steps current={2} status="error">
  <Steps.Step title="提交" />
  <Steps.Step title="审核" description="缺少合同" />
  <Steps.Step title="完成" />
</Steps>
```

## 属性

### Steps

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `type` | `default \| arrow \| dot \| navigation` | `default` | 节点样式类型 |
| `size` | `default \| small` | `default` | 步骤条的尺寸 |
| `direction` | `vertical \| horizontal` | `horizontal` | 显示方向 |
| `labelPlacement` | `horizontal \| vertical` | `horizontal` | 标签描述文字放置的位置，默认 `horizontal` 水平放在图标右侧，可选 `vertical` 放在图标下方 |
| `current` | `number` | `1` | 当前步数 |
| `status` | `wait \| process \| finish \| error` | - | 当前步数的节点状态 |
| `customDot` | `(IconDot: ReactNode, stepConfig: CustomDotRecord) => ReactNode` | - | 自定义步骤条节点 ，不支持箭头模式 |
| `onChange` | `(current: number, id: any) => void` | - | 点击步骤切换的回调，设置这个属性后，步骤条可点击切换。 |
| `lineless` | `boolean` | - | 无连接线模式 |
| `children` | `any` | - | 组件内显示的内容。 |

### Steps.Step

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 节点样式 |
| `className` | `string \| string[]` | - | 节点类名 |
| `prefixCls` | `string` | - | 样式类名前缀。 |
| `icon` | `ReactNode` | - | 自定义图标。 |
| `type` | `default \| arrow \| dot \| navigation` | - | 消息类型。 |
| `onClick` | `(index: number, id: any, e: any) => void` | - | 点击回调 |
| `id` | `any` | - | 指定节点的 ID，将在 onChange 回调中作为参数。 |
| `title` | `string \| ReactNode` | - | 节点标题 |
| `description` | `string \| ReactNode` | - | 节点描述 |
| `status` | `wait \| process \| finish \| error` | - | 节点状态 |
| `disabled` | `boolean` | - | 当前步骤点击被禁用 |
