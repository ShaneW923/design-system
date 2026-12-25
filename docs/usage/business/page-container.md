# 页面容器 PageContainer

页面需要标题、主操作和多个内容区时使用，统一左右边距

- 看效果：https://shanew923.github.io/design-system/#/business/page-container

## 用在哪里

- [基础表格](../pattern/basic-table.md)：在表格和筛选区外统一留边，标题和新建入口始终位于内容之前。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 页名 | 必有 | 标明数据范围 |
| 内容卡片 | 可选 | 集中放置同一组信息 |

## 状态和变体

- 放表格：工具栏紧贴它控制的表格。
- 返回上级：返回箭头和标题并排，点箭头可看到返回提示。

## 适用

- 列表需要统一页头
- 多张卡片共享页面动作

## 不适用

- 多模块导航，用整体外壳
- 局部摘要，用工作台卡片

## 规则

| 规则 | 原因 |
| --- | --- |
| 标题旁只放一个主要按钮 | 突出下一步 |
| 次要动作与更多入口分开 | 常用操作不用展开 |
| 标题放在卡片外 | 明确动作属于整个页面 |

## 示例

```tsx
import { PageContainer, TableCard } from '@ds/business';
import { Button, Message } from '@ds/react-arco';
import { useState } from 'react';
export default function Example({ back = false }) {
  const [count, add] = useState(2);
  return (
    <PageContainer
      title="项目管理"
      onBack={
        back
          ? () => {
              Message.info('返回项目列表');
            }
          : undefined
      }
      primaryAction={
        <Button
          type="primary"
          onClick={() => add((n) => n + 1)}
        >
          添加项目
        </Button>
      }
    >
      <TableCard>当前共 {count} 个项目</TableCard>
    </PageContainer>
  );
}
```

## 属性

### PageContainer

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title`（必填） | `ReactNode` | - | 标题内容 |
| `onBack` | `() => void` | - | 点击返回时执行 |
| `primaryAction` | `ReactNode` | - | 标题旁的主要操作 |
| `actions` | `ReactNode` | - | 可执行的操作 |
| `more` | `ReactNode` | - | 更多操作入口 |
| `children`（必填） | `ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |

### TableCard

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children`（必填） | `ReactNode` | - | 主体内容 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
