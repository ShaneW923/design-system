# 固钉 Affix

滚动时固定操作位置

- 看效果：https://shanew923.github.io/design-system/#/component/affix
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Affix, Button, Message } from '@ds/react-arco';
```

## 适用

- 长表单需要随时提交时用固钉，滚动后仍能触达关键操作。

## 不适用

- 在长文档的章节间跳转时用锚点，直接定位目标。

## 规则

- 只固定高频入口，避开覆盖正文和其他固定操作。

## 示例

### 基本用法

仅在当前滚动区固定保存操作。

```tsx
import { Affix, Button } from '@ds/react-arco';

export default function Example() {
  return (
    <Affix offsetTop={0}>
      <Button type="primary">保存</Button>
    </Affix>
  );
}
```

### 固定位置

顶部固定

```tsx
<Affix target={()=>scroller.current} targetContainer={()=>window} offsetTop={0}><div style={bar}><strong>项目设置</strong><Button type="primary" onClick={save}>保存</Button></div></Affix>
```

底部固定

```tsx
<Affix target={()=>scroller.current} targetContainer={()=>window} offsetBottom={0}><div style={bar}><strong>项目设置</strong><Button type="primary" onClick={save}>保存</Button></div></Affix>
```

## 属性

### Affix

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `className` | `string \| string[]` | - | 自定义类名 |
| `affixClassName` | `string \| string[]` | - | 给 `fixed` 的元素设置 className。 |
| `affixStyle` | `CSSProperties` | - | 给 `fixed` 的元素设置 style，注意不要设置 `position` `top` `width` `height`， 因为这几个属性是在元素 fixed 时候用于定位的。 |
| `offsetTop` | `number` | `0` | 距离窗口顶部达到指定偏移量后触发 |
| `offsetBottom` | `number` | - | 距离窗口底部达到指定偏移量后触发 |
| `target` | `() => HTMLElement \| null \| Window` | `() => window` | 滚动容器 |
| `targetContainer` | `() => HTMLElement \| null \| Window` | - | `target` 的外层滚动元素。`Affix` 将会监听该元素的滚动事件，并实时更新固钉的位置。 主要是为了解决 `target` 属性指定为非 `window` 元素时，如果外层元素滚动，可能会导致固钉跑出容器问题。 |
| `onChange` | `(affixed: boolean) => void` | - | 固定状态发生改变时触发 |
