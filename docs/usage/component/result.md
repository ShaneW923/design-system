# 结果页 Result

展示成功或错误及下一步

- 看效果：https://shanew923.github.io/design-system/#/component/result
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Button, Message, Result } from '@ds/react-arco';
```

## 适用

- 多步任务结束或整页不可访问时用结果页，集中说明结果与后续选择。

## 不适用

- 只有局部列表无记录时用空状态，保留其余页面。
- 简单保存成功时用全局提示，不中断当前流程。

## 规则

- 整页加载失败时说明原因，提供重试和返回首页。

## 示例

### 基本用法

在任务结束后说明查询进度的入口。

```tsx
import { Result } from '@ds/react-arco';

export default function Example() {
  return <Result status="success" title="申请已提交" subTitle="可在审批记录查看进度" />;
}
```

### 结果

成功

```tsx
<Result status="success" title="申请已提交" subTitle="审批进度可在申请记录中查看。" extra={<Button type="primary" onClick={handleAction}>查看进度</Button>} />
```

警告

```tsx
<Result status="warning" title="申请待补充" subTitle="请补齐缺少的报销凭证。" extra={<Button type="primary" onClick={handleAction}>查看缺项</Button>} />
```

错误

```tsx
<Result status="error" title="申请提交失败" subTitle="网络连接中断，草稿已保留。" extra={<Button type="primary" onClick={handleAction}>重新提交</Button>} />
```

信息

```tsx
<Result status="info" title="申请待确认" subTitle="请核对报销金额和收款账户。" extra={<Button type="primary" onClick={handleAction}>查看明细</Button>} />
```

### 无权限

```tsx
<Result status="403" title="暂无访问权限" subTitle="请联系管理员开通订单查看权限。" />
```

### 页面不存在

```tsx
<Result status="404" title="项目不存在" subTitle="请在项目列表中按名称重新查找。" />
```

## 属性

### Result

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `title` | `ReactNode` | - | 标题文字 |
| `subTitle` | `ReactNode` | - | 子标题文字 |
| `status` | `success \| error \| info \| warning \| 404 \| 403 \| 500` | `info` | 不同状态，传入 null 时，需要通过 `icon` 属性设置图标，并且默认没有背景色以及图标颜色 |
| `icon` | `ReactNode` | - | 自定义图标 |
| `extra` | `ReactNode` | - | 额外内容 |
