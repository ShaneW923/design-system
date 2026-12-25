# 吸底操作栏 StickyFooter

页面表单需要随时保存或取消时使用，滚动后仍能找到操作

- 看效果：https://shanew923.github.io/design-system/#/business/sticky-footer

## 用在哪里

- [基础表单](../pattern/basic-form.md)：在表单末尾固定保存入口，滚动核对前面的字段时仍能提交。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 取消 | 可选 | 恢复上次保存内容 |
| 保存 | 可选 | 保留当前输入 |

## 状态和变体

- 短表单：短内容下按钮跟在字段后。
- 按修改启用：没有修改时保存不可用，输入后恢复。

## 适用

- 长页面持续需要保存
- 多个分组统一提交

## 不适用

- 详情动作，用操作栏
- 短弹窗，用弹窗表单自带底栏

## 规则

| 规则 | 原因 |
| --- | --- |
| 操作靠右排列 | 便于按顺序完成 |
| 底栏贴住滚动容器 | 长表单不用滚到底 |
| 抽屉内用原有底栏 | 避免两层分隔 |

## 示例

```tsx
import { StickyFooter } from '@ds/business';
import { Button, Input, Message } from '@ds/react-arco';
import { useState } from 'react';
export default function Example({
  short = false,
  requireChange = false,
}) {
  const [saved, save] = useState('协作平台');
  const [draft, edit] = useState(saved);
  return (
    <div style={{ maxHeight: 220, overflow: 'auto' }}>
      <div style={{ minHeight: short ? 64 : 340 }}>
        项目名称
        <Input value={draft} onChange={edit} />
      </div>
      <StickyFooter>
        <Button onClick={() => edit(saved)}>取消</Button>
        <Button
          type="primary"
          disabled={requireChange && draft === saved}
          onClick={() => {
            save(draft);
            Message.success('已保存');
          }}
        >
          保存
        </Button>
      </StickyFooter>
    </div>
  );
}
```

## 属性

### StickyFooter

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children`（必填） | `ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
