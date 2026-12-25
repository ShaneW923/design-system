# 标签页 Tabs

在相关视图之间切换

- 看效果：https://shanew923.github.io/design-system/#/component/tabs
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Avatar, Tabs } from '@ds/react-arco';
```

## 适用

- 相同层级的内容每次只看一组时用标签页，切换时保留页面位置。

## 不适用

- 需要同时打开多组信息对照时用折叠面板，减少来回切换。

## 规则

- 只用 3 种：页面内容分区用线条式（line）；表格上方的状态筛选、视图切换用胶囊式（capsule）；工作台多开页签用卡片式（card）。
- 不用 card-gutter、text、rounded。

## 示例

### 基本用法

在项目概览与成员之间切换。

```tsx
import { Tabs } from '@ds/react-arco';

export default function Example() {
  return (
    <Tabs>
      <Tabs.TabPane key="overview" title="概览">
        待发货 12 笔
      </Tabs.TabPane>
      <Tabs.TabPane key="members" title="成员">
        林宁、陈晨
      </Tabs.TabPane>
    </Tabs>
  );
}
```

### 类型

线条式

```tsx
<Tabs type="line">
  <Tabs.TabPane key="1" title="概览">{overview}</Tabs.TabPane>
  <Tabs.TabPane key="2" title="成员">{members}</Tabs.TabPane>
</Tabs>
```

胶囊式

```tsx
<Tabs type="capsule">
  <Tabs.TabPane key="1" title="概览">{overview}</Tabs.TabPane>
  <Tabs.TabPane key="2" title="成员">{members}</Tabs.TabPane>
</Tabs>
```

卡片式

```tsx
<Tabs type="card">
  <Tabs.TabPane key="1" title="概览">{overview}</Tabs.TabPane>
  <Tabs.TabPane key="2" title="成员">{members}</Tabs.TabPane>
</Tabs>
```

### 可关闭页签

```tsx
import { useState } from 'react';
import { Tabs } from '@ds/react-arco';

function OrderTabs() {
  const [opened, setOpened] = useState(['订单明细', '物流信息', '售后记录']);
  const [active, setActive] = useState(opened[0]);
  const close = (key: string) => {
    const rest = opened.filter((x) => x !== key);
    // 关闭当前页签后，选中相邻的页签
    if (key === active) setActive(rest[opened.indexOf(key)] ?? rest[rest.length - 1]);
    setOpened(rest);
  };
  return (
    <Tabs
      type="card"
      editable
      showAddButton={false}
      activeTab={active}
      onChange={setActive}
      onDeleteTab={close}
    >
      {opened.map((title) => (
        <Tabs.TabPane key={title} title={title}>
          {title}的内容
        </Tabs.TabPane>
      ))}
    </Tabs>
  );
}
```

### 左侧页签

```tsx
<Tabs tabPosition="left">
  <Tabs.TabPane key="profile" title="个人资料">
    林宁 · 产品中心
  </Tabs.TabPane>
  <Tabs.TabPane key="notice" title="通知设置">
    接收每周业务摘要
  </Tabs.TabPane>
</Tabs>
```

## 属性

### Tabs

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
| `defaultActiveTab` | `string` | - | 默认选中的标签选项卡，如不指定默认选择第一个 |
| `activeTab` | `string` | - | 当前选中的 tab 的 key |
| `animation` | `boolean \| { tabPane?: boolean; inkBar?: boolean; }` | - | 是否开启过渡效果 |
| `tabPosition` | `left \| right \| top \| bottom` | `top` | 选项卡位置 |
| `direction` | `horizontal \| vertical` | - | 标签选项卡的方向是水平还是竖直，分别对应 `horizontal `和 `vertical`。** 注意： 已废弃，使用 tabPosition 替代。** |
| `size` | `mini \| small \| default \| large` | - | 有四个尺寸供选择，分别为`mini`, `small`, `default`, `large` |
| `type` | `line \| card \| card-gutter \| text \| rounded \| capsule` | `line` | 标签选项卡的类型 |
| `inkBarSize` | `{ width?: CSSProperties['width']; height?: CSSProperties['height']; }` | - | 定制下划线尺寸 |
| `headerPadding` | `boolean` | `true` | 选项卡头部是否存在水平边距。仅对 `type`等于 `line`、`text`类型的选项卡生效 |
| `overflow` | `scroll \| dropdown` | `scroll` | 标签页较多时候，选择滚动/下拉菜单形式展示 tab |
| `editable` | `boolean` | - | 是否允许增减标签。只在 `type` 为 `card` 或 `card-gutter` 时候生效。 |
| `showAddButton` | `boolean` | `true` | 是否显示新增按钮（仅在`editable`为`true`时生效） |
| `icons` | `{ add?: ReactNode; delete?: ReactNode; prev?: ReactNode; next?: ReactNode; dropdown?: ReactNode; }` | - | 标签页头部 编辑/滚动/下拉 图标配置。对于不想展示的图标可以将其设置为`null` |
| `scrollAfterEdit` | `{ delete?: boolean; add?: boolean; }` | `{ add: true, delete: true }` | 是否在标签增减后，自动进行滚动调整(`editable`为`true`时生效） |
| `extra` | `ReactNode` | - | 显示在标签页右侧的附加 |
| `destroyOnHide` | `boolean` | - | 是否销毁隐藏标签页的节点, `TabPane` 的该属性优先级高于 `Tabs`。 |
| `lazyload` | `boolean` | `true` | 设置为 `true` 时，将不会在组件挂载的时候渲染被隐藏的标签页。 |
| `justify` | `boolean` | - | 高度撑满容器，只在水平模式下生效。（默认的高度是又撑起的。） |
| `deleteButton` | `ReactNode` | - | 自定义删除按钮 |
| `addButton` | `ReactNode` | - | 自定义新增按钮 |
| `scrollPosition` | `'start' \| 'end' \| 'center' \| 'auto' \| number` | `auto` | 被选中 tab 的滚动位置，默认 auto 即会将 activeTab 滚动到可见区域，但不会特意做位置调整 |
| `onChange` | `(key: string) => void` | - | `activeTab` 改变的回调 |
| `onClickTab` | `(key: string) => void` | - | 点击选项卡的回调 |
| `onAddTab` | `() => void` | - | 点击新增 tab 按钮的回调 |
| `onDeleteTab` | `(key: string) => void` | - | 点击删除按钮的回调 |
| `renderTabHeader` | `(tabProps: TabsProps, DefaultTabHeader: typeof TabHeader) => ReactElement` | - | 自定义选项卡头部 |
| `renderTabTitle` | `(tabTitle: ReactNode, info: { key: string \| number; isActive: boolean; disabled: boolean; editable: boolean; }) => ReactNode` | - | 自定义单个选项卡头部 |

### Tabs.TabPane

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `title`（必填） | `string \| ReactNode` | - | 选项卡的标题显示 |
| `destroyOnHide` | `boolean` | - | 选项卡隐藏的时候是否销毁标签页内的DOM结构，优先级高于 `Tabs` 的 `destroyOnHide` 属性 |
| `disabled` | `boolean` | - | 是否禁用 |
| `closable` | `boolean` | - | 动态增减标签页时是否允许关闭当前标签页 |
| `lazyload` | `boolean` | - | 首次激活时再挂载内容。 |
| `children` | `ReactNode` | - | 组件内显示的内容。 |
