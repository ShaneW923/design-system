# 详情头部 DetailHeader

需要快速识别记录、阶段和主要操作时使用，关键状态放在阅读起点

- 看效果：https://shanew923.github.io/design-system/#/business/detail-header

## 用在哪里

- [详情页](../pattern/details.md)：放在项目详情最上方，阅读字段之前先确认项目编号和进展。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 标题 | 必有 | 提示当前项目 |
| 编号 | 可选 | 区分同名项目 |
| 概要 | 可选 | 展示负责人等关键属性 |

## 状态和变体

- 带阶段条：阶段条展示当前进度和后续节点。
- 长标题：长名称与其他信息共同排布。
- 紧凑标题：抽屉内用紧凑标题，给内容留出更多空间。

## 适用

- 需要识别同名记录
- 详情包含阶段进度和操作

## 不适用

- 列表页标题，用页面容器
- 只列多个静态字段，用信息网格

## 规则

| 规则 | 原因 |
| --- | --- |
| 标题旁保留编号 | 区分同名对象 |
| 阶段条放在摘要之后 | 先了解对象再判断进度 |
| 操作统一放右侧 | 减少反复查找 |

## 示例

```tsx
import { DetailHeader } from '@ds/business';
import { Tag } from '@ds/react-arco';

export default function Example({
  compact = false,
}) {
  return (
    <DetailHeader
      title="项目交付"
      number="PRJ-024"
      size={compact ? 'drawer' : 'page'}
      meta={[
        { label: '负责人', value: '林宁' },
        {
          label: '交付日期',
          value: '2026-12-28',
        },
      ]}
      status={<Tag color="arcoblue">执行中</Tag>}
    />
  );
}
```

## 属性

### DetailHeader

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title`（必填） | `ReactNode` | - | 标题内容 |
| `size` | `page \| drawer` | `page` | 显示尺寸 |
| `status` | `ReactNode` | - | 状态点的颜色类别 |
| `number` | `string` | - | 记录编号 |
| `onBack` | `() => void` | - | 点击返回时执行 |
| `onPrev` | `() => void` | - | 切换到上一条记录 |
| `onNext` | `() => void` | - | 切换到下一条记录 |
| `navigation` | `boolean` | - | 显示上一条和下一条导航 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `actions` | `DetailAction[]` | - | 可执行的操作 |
| `meta` | `{ label: string; value: ReactNode }[]` | - | 标题下方的关键信息 |
| `stages` | `string[]` | - | 按推进顺序展示的阶段名称 |
| `current` | `number` | `1` | 与套件 Steps 一致，从 1 开始。 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
