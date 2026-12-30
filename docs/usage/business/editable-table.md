# 可编辑表格 EditableTable

多行数据共用同一组短字段时用表格，对齐后便于连续录入

- 看效果：https://shanew923.github.io/design-system/#/business/editable-table

## 用在哪里

- [分组表单](../pattern/grouped-form.md)：放在成员分组里，对齐每个人的姓名和角色，不必为每行重复打开弹窗。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 字段名 | 必有 | 说明每一列要填的内容 |
| 输入区 | 自动 | 按成员逐行显示 |
| 添加入口 | 必有 | 表尾追加成员 |

## 状态和变体

- 整表编辑：多个成员可以连续填写，最后统一校验。
- 整行编辑：编辑一行后可保存或取消，取消还原原值。
- 暂无成员：从空表添加首位成员。
- 校验未通过：空白成员行提示必填字段，补齐后继续。

## 适用

- 同组成员共用短字段
- 需要逐行对照和修订数据

## 不适用

- 一个字段反复录入，用增减列表
- 每项下还有子项，用重复分组

## 规则

| 规则 | 原因 |
| --- | --- |
| 逐行编辑时一次只开一行 | 明确保存范围 |
| 取消时还原原值 | 误改不用重新录入 |
| 已保存行删除前确认 | 避免误删已有成员 |

## 示例

```tsx
import {
  EditableTable,
  type EditableColumn,
  type EditableRow,
} from '@ds/business';
import { useState } from 'react';

const columns: EditableColumn[] = [
  { key: 'name', title: '姓名' },
  { key: 'role', title: '角色' },
];

export default function Example({
  empty,
  error,
}: {
  empty?: boolean;
  error?: boolean;
}) {
  const [invalid, setInvalid] = useState(error);
  const [rows, setRows] = useState<EditableRow[]>(
    empty
      ? []
      : error
        ? [{ id: '1' }]
        : [{ id: '1', name: '陈二', role: '设计' }],
  );
  return (
    <EditableTable
      name="成员"
      columns={columns}
      error={invalid}
      value={rows}
      onChange={(next) => {
        setRows(next);
        setInvalid(false);
      }}
      max={3}
    />
  );
}
```

## 属性

### EditableTable

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `columns`（必填） | `EditableColumn[]` | - | 每一列的字段、列名和录入方式 |
| `value` | `EditableRow[]` | `[]` | 当前表格的可编辑行 |
| `onChange` | `(value: EditableRow[]) => void` | - | 内容变化时回传新值 |
| `mode` | `all \| row` | `all` | 同时编辑整表或逐行编辑 |
| `max` | `number` | `5` | 最多显示或允许添加的数量 |
| `name`（必填） | `string` | - | 每一行是什么，用在「添加{对象}」「暂无{对象}」和删除确认里 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `error` | `boolean` | - | Form.Item 校验失败时注入；为 true 时所有空单元格显示错误 |
| `onCheck` | `() => void` | - | 配合 Form.Item validateTrigger="onCheck"：提交失败后改动时重新校验整表 |
