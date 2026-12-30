# 详情抽屉 DetailDrawer

从列表快速查看三组以内的字段时使用，关闭后能继续浏览原位置

- 看效果：https://shanew923.github.io/design-system/#/business/detail-drawer

## 用在哪里

- [详情抽屉](../pattern/details.md)：从列表打开记录，信息和操作同处右侧，关闭后可以继续检查下一条。

## 组成

| 部分 | 是否必有 | 说明 |
| --- | --- | --- |
| 记录标题 | 必有 | 标识当前查看对象 |
| 详情内容 | 必有 | 集中展示本条记录的信息 |

## 状态和变体

- 单栏：少量字段按阅读顺序纵向排列。
- 双栏：信息与动态：详情和动态并排，便于追溯修改。
- 主区与属性栏：主内容旁保留常用属性。
- 加载中：打开后内容以骨架占位。
- 暂无数据：打开时说明当前没有可展示的详情。
- 加载失败：打开后点重试，恢复当前记录。

## 适用

- 从列表连续核对记录
- 需要并排查看信息和动态

## 不适用

- 可分享的长内容，用详情页
- 直接录入，用弹窗表单

## 规则

| 规则 | 原因 |
| --- | --- |
| 三组以内优先用 560 像素宽的单栏 | 减少对原页面的遮挡 |
| 并排阅读信息和动态时用 960 像素宽的双栏 | 避免反复切换 |
| 操作放在抽屉底部 | 长内容滚动后仍能找到 |

## 示例

```tsx
import { DetailDrawer } from '@ds/business';
import { useState } from 'react';
import { Button } from '@ds/react-arco';
export default function Example({
  initial = 'ready',
}: {
  initial?: 'ready' | 'loading' | 'empty' | 'error';
}) {
  const [state, setState] = useState(initial);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>查看详情</Button>
      <DetailDrawer
        visible={open}
        state={state}
        onRetry={() => setState('ready')}
        record={{
          id: '1',
          title: '采购审批',
          fields: [{ label: '申请人', value: '林一' }],
        }}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
```

## 属性

### DetailDrawer

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `record` | `DetailDrawerRecord` | - | 当前查看的记录和详情字段 |
| `visible`（必填） | `boolean` | - | 是否打开 |
| `onClose`（必填） | `() => void` | - | 请求关闭时执行 |
| `onPrev` | `() => void` | - | 切换到上一条记录 |
| `onNext` | `() => void` | - | 切换到下一条记录 |
| `onEdit` | `() => void` | - | 点「编辑」时执行；不传就不显示这个按钮 |
| `onDelete` | `() => void` | - | 点「删除」时执行，二次确认由调用方负责；不传就不显示这个按钮 |
| `discussion` | `boolean` | `true` | 显示动态和评论。评论目前只存在页面里，接入评论接口前先关闭 |
| `currentUser` | `string` | `我` | 当前用户姓名，发表评论时署名 |
| `layout` | `single \| split \| aside` | `single` | 内容区域的排布方式 |
| `actions` | `DetailAction[]` | - | 可执行的操作 |
| `state` | `error \| loading \| ready \| empty` | `ready` | 当前加载或展示状态 |
| `onRetry` | `() => void` | - | 点击重试时重新获取数据 |
| `extra` | `ReactNode` | - | 附加内容或操作 |
| `className` | `string` | - | 根节点附加类名 |
| `style` | `CSSProperties` | - | 根节点样式 |
