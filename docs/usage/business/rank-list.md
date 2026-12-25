# 排行 RankList

展示同一指标的前几名时使用，序号和数值方便核对名次

- 看效果：https://shanew923.github.io/design-system/#/business/rank-list

## 用在哪里

- [团队工作台](../pattern/team-workbench.md)：与团队统计放在一起，按名次找出贡献较高的成员。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 名次 | 必有 | 按列表顺序生成 |
| 数量 | 必有 | 数值后显示单位 |
| 头像 | 可选 | 仅人员榜使用 |

## 状态和变体

- 项目排行：项目排行省去人员头像。
- 暂无排行：暂无数据时不显示虚构名次。
- 相同数值：同值时仍按列表顺序展示。

## 适用

- 同一口径下比较成员
- 项目数量按大小排序

## 不适用

- 连续日期，用趋势图
- 多个指标综合比较，用明细表卡片

## 规则

| 规则 | 原因 |
| --- | --- |
| 先排序再展示 | 名次按传入次序生成 |
| 非人员关闭头像 | 避免把部门误认为个人 |
| 各行使用相同单位 | 可直接比较 |

## 示例

```tsx
import { RankList } from '@ds/business';

export default function Example({
  empty = false,
  tie = false,
}) {
  const items = [
    { id: '1', name: '林一', value: 28 },
    {
      id: '2',
      name: '周颖',
      value: tie ? 28 : 24,
    },
    { id: '3', name: '陈宁', value: 16 },
    { id: '4', name: '周敏', value: 9 },
  ];
  return (
    <RankList
      items={empty ? [] : items}
      unit="次"
    />
  );
}
```

## 属性

### RankList

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items`（必填） | `RankItem[]` | - | 按显示顺序传入的条目 |
| `unit` | `string` | `项` | 数值后显示的单位 |
| `avatar` | `boolean` | `true` | 名称是人员时显示头像；项目、部门等非人员名称传 false。 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
