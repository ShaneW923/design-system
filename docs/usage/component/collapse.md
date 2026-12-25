# 折叠面板 Collapse

展开或收起详情

- 看效果：https://shanew923.github.io/design-system/#/component/collapse
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Collapse } from '@ds/react-arco';
```

## 适用

- 长详情包含多个可独立查看的分组时用折叠面板，允许同时展开对照。

## 不适用

- 同一位置每次只看一个视图时用标签页，清楚标明当前视图。

## 规则

- 标题概括分组内容，优先展开当前任务需要的信息。

## 示例

### 基本用法

允许同时展开设置和权限。

```tsx
import { Collapse } from '@ds/react-arco';

export default function Example() {
  return (
    <Collapse defaultActiveKey={['base']}>
      <Collapse.Item name="base" header="项目设置">
        成员可查看进度
      </Collapse.Item>
      <Collapse.Item name="role" header="成员权限">
        管理员可编辑
      </Collapse.Item>
    </Collapse>
  );
}
```

### 边框

有边框

```tsx
<Collapse bordered={true} defaultActiveKey={["a"]}><Collapse.Item name="a" header="项目设置">成员可查看进度</Collapse.Item><Collapse.Item name="b" header="成员权限">管理员可编辑</Collapse.Item></Collapse>
```

无边框

```tsx
<Collapse bordered={false} defaultActiveKey={["a"]}><Collapse.Item name="a" header="项目设置">成员可查看进度</Collapse.Item><Collapse.Item name="b" header="成员权限">管理员可编辑</Collapse.Item></Collapse>
```

### 手风琴

```tsx
<Collapse accordion defaultActiveKey={['1']}>
  <Collapse.Item name="1" header="基本信息">
    客户管理项目由林宁负责，计划于 12 月 28 日交付。
  </Collapse.Item>
  <Collapse.Item name="2" header="交付要求">
    提交验收报告和使用手册。
  </Collapse.Item>
  <Collapse.Item name="3" disabled header="历史记录（暂无）">
    暂无记录
  </Collapse.Item>
</Collapse>
```

### 右侧图标

```tsx
<Collapse expandIconPosition="right" defaultActiveKey={['1']}>
  <Collapse.Item name="1" header="基本信息">
    客户管理项目由林宁负责，计划于 12 月 28 日交付。
  </Collapse.Item>
  <Collapse.Item name="2" header="交付要求">
    提交验收报告和使用手册。
  </Collapse.Item>
  <Collapse.Item name="3" disabled header="历史记录（暂无）">
    暂无记录
  </Collapse.Item>
</Collapse>
```

## 属性

### Collapse

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `activeKey` | `string \| string[]` | - | 当前面板选中值 |
| `defaultActiveKey` | `string \| string[]` | - | 默认展开的面板 |
| `accordion` | `boolean` | - | 是否是手风琴模式 |
| `expandIcon` | `ReactNode` | - | 自定义展开图标 |
| `expandIconPosition` | `left \| right` | `left` | 展开图标的位置 |
| `bordered` | `boolean` | `true` | 无边框样式 |
| `lazyload` | `boolean` | `true` | 设置为 `true` 时，挂载时不会渲染被隐藏的面板。 |
| `destroyOnHide` | `boolean` | - | 是否销毁被折叠的面板 |
| `triggerRegion` | `header \| icon` | - | 可触发折叠操作的区域 |
| `onChange` | `(key: string, keys: string[], e: any) => void` | - | 展开面板改变时触发 |

### Collapse.Item

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `contentStyle` | `CSSProperties` | - | 内容区域的附加样式。 |
| `header` | `ReactNode` | - | 折叠面板头部内容，允许自定义 |
| `name`（必填） | `string` | - | 对应 activeKey，当前面板组件的的唯一标识 |
| `disabled` | `boolean` | - | 是否禁用 |
| `expandIcon` | `ReactNode` | - | 自定义展开图标 |
| `showExpandIcon` | `boolean` | `true` | 是否展示展开按钮 |
| `extra` | `ReactNode` | - | 额外节点 |
| `destroyOnHide` | `boolean` | - | 面板被折叠时是否销毁节点，优先级高于 `Collapse` 的 `destroyOnHide` |
