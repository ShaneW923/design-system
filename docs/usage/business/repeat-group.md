# 重复分组 RepeatGroup

每个成员都要录入多项资料或子列表时使用，分组能保留从属关系

- 看效果：https://shanew923.github.io/design-system/#/business/repeat-group

## 用在哪里

- [嵌套表单](../pattern/nested-form.md)：在团队表单内部按组追加信息，每组包含独立字段，避免成员归属混淆。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 分组编号 | 自动 | 根据位置连续编号 |
| 组内字段 | 可选 | 每一组单独录入 |
| 追加入口 | 必有 | 到上限后显示限制 |

## 状态和变体

- 删除已填的组：填写后尝试移除，先核对删除提示。
- 每组只有一行：一组只有一两个字段时排成一行，操作放在行尾。

## 适用

- 一份表单填写多个团队
- 各组内还需添加不同数量的子项

## 不适用

- 单个固定区块，用表单分组
- 短字段批量比较，用可编辑表格

## 规则

| 规则 | 原因 |
| --- | --- |
| 保留最少组数 | 防止删空必要信息 |
| 达到上限后说明数量 | 用户知道为何不能继续 |
| 删除已填组先确认 | 避免整组内容丢失 |

## 示例

```tsx
import { useId } from 'react';
import { RepeatGroup } from '@ds/business';
import { Input, Form } from '@ds/react-arco';
export default function Example() {
  const id = useId().replace(/:/g, '');
  return (
    <Form id={id} layout="vertical">
      <RepeatGroup field="teams" name="团队">
        {(field) => (
          <>
            <Form.Item field={field + '.name'} label="团队名称">
              <Input />
            </Form.Item>
            <Form.Item field={field + '.lead'} label="负责人">
              <Input />
            </Form.Item>
          </>
        )}
      </RepeatGroup>
    </Form>
  );
}
```

## 属性

### RepeatGroup

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `field`（必填） | `string` | - | 在表单数据中对应的字段路径 |
| `name`（必填） | `string` | - | 显示名称 |
| `min` | `number` | `1` | 最少保留的条目数 |
| `max` | `number` | `3` | 最多显示或允许添加的数量 |
| `children`（必填） | `(field: string, index: number) => ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### FormList

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `field`（必填） | `string` | - | 在表单数据中对应的字段路径 |
| `name`（必填） | `string` | - | 增减操作中使用的条目名称 |
| `min` | `number` | `1` | 最少保留的条目数 |
| `max` | `number` | `10` | 最多显示或允许添加的数量 |
| `copyable` | `boolean` | `true` | 允许复制当前条目 |
| `legacyActions` | `boolean` | `false` | 使用兼容旧表单的行操作 |
| `initialValue` | `Record<string, unknown>[]` | - | 首次展示时填入的数据 |
| `children`（必填） | `(field: string, index: number, actions: ReactNode) => ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
