# 表单分组 FormSection

相关字段需要连续填写时使用，用标题说明同组字段的关系

- 看效果：https://shanew923.github.io/design-system/#/business/form-section

## 用在哪里

- [分组表单](../pattern/grouped-form.md)：把连续字段按主题拆开，左侧目录可以直接定位到对应分组。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 分组标题 | 必有 | 界定当前填写范围 |
| 输入框 | 可选 | 展示组内需要填写的内容 |

## 状态和变体

- 带说明和提示：分组说明补充填写要求。
- 左侧目录定位：点击目录可定位到目标区块。
- 字段说明：补充说明收进问号，指上去再看。

## 适用

- 长表单按主题组织
- 字段多到需要目录定位

## 不适用

- 逐步推进，用分步表单
- 同构条目反复填写，用重复分组

## 规则

| 规则 | 原因 |
| --- | --- |
| 相近字段放在一起 | 减少上下查找 |
| 目录文字与组标题一致 | 定位后能确认位置 |
| 字段提示紧靠标签 | 填写前就能读到限制 |

## 示例

```tsx
import { FormSection, FieldLabel } from '@ds/business';
import { Input, Form } from '@ds/react-arco';
export default function Example() {
  return (
    <Form layout="vertical">
      <FormSection
        title="基础信息"
        description="填写后用于项目检索"
      >
        <Form.Item label="项目名称" field="project">
          <Input placeholder="请输入名称" />
        </Form.Item>
        <Form.Item
          label={
            <FieldLabel help="仅团队成员可见">
              内部备注
            </FieldLabel>
          }
          field="note"
        >
          <Input.TextArea placeholder="补充说明" />
        </Form.Item>
      </FormSection>
    </Form>
  );
}
```

## 属性

### FormSection

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 分组锚点标识 |
| `title` | `ReactNode` | - | 标题内容 |
| `description` | `ReactNode` | - | 补充说明或摘要 |
| `notice` | `string` | - | 分组内的提示信息 |
| `columns` | `1 \| 2` | - | 内容分列方式 |
| `card` | `boolean` | `true` | 使用独立卡片承载内容 |
| `children`（必填） | `ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### AnchorLayout

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `{ id: string; title: string }[]` | - | 按显示顺序传入的条目 |
| `scrollContainer` | `string` | - | 锚点定位和滚动监听使用的容器 |
| `children`（必填） | `ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### FieldLabel

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children`（必填） | `ReactNode` | - | 主体内容 |
| `help`（必填） | `string` | - | 悬停或聚焦时展示的补充说明 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
