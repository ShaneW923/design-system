# 图片 Image

预览单张或多张图片

- 看效果：https://shanew923.github.io/design-system/#/component/image
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Image } from '@ds/react-arco';
```

## 适用

- 用户需要查看凭证或项目封面细节时用图片，点击即可预览。

## 不适用

- 只需辨认成员时用头像，统一尺寸并搭配姓名。

## 规则

- 图片提供有意义的替代文字，加载失败时保留原位置。

## 示例

### 基本用法

点击雪山照片查看大图。

```tsx
import { Image } from '@ds/react-arco';

export default function Example() {
  return <Image width={400} src="/images/cover.jpg" alt="晨光下的雪山与湖面倒影" />;
}
```

### 说明位置

图内

```tsx
<Image width="100%" style={{maxWidth:320,margin:"auto"}} footerPosition="inner" title="碧海礁岸" description="海浪拍打着海湾的礁石" src="/images/cover.jpg" />
```

图外

```tsx
<Image width="100%" style={{maxWidth:320,margin:"auto"}} footerPosition="outer" title="碧海礁岸" description="海浪拍打着海湾的礁石" src="/images/cover.jpg" />
```

### 成组预览

```tsx
import { Image, Space } from '@ds/react-arco';

<Image.PreviewGroup>
  <Space size={12}>
    <Image width={168} src="/images/cover-1.jpg" alt="第一张图片的说明" />
    <Image width={168} src="/images/cover-2.jpg" alt="第二张图片的说明" />
  </Space>
</Image.PreviewGroup>
```

### 加载失败

```tsx
<Image
  width={220}
  height={138}
  src="/images/cover.jpg"
  alt="封面不可用"
  error="封面加载失败"
/>
```

## 属性

### Image

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `src` | `string` | - | 图片获取地址 |
| `width` | `string \| number` | - | 图片显示宽度 |
| `height` | `string \| number` | - | 图片显示高度 |
| `title` | `string` | - | 标题 |
| `description` | `string` | - | 描述 |
| `actions` | `ReactNode[]` | - | 额外操作 |
| `footerPosition` | `inner \| outer` | `inner` | 底部显示的位置 |
| `simple` | `boolean` | - | 是否开启简洁模式 |
| `loader` | `boolean \| ReactNode` | - | 加载过渡效果，为 true 显示默认加载效果 |
| `loaderClassName` | `string \| string[]` | - | loader 的样式，将覆盖默认过渡效果 |
| `error` | `ReactNode` | - | error 状态下显示的内容 |
| `preview` | `boolean` | `true` | 是否开启预览 |
| `previewProps` | `PartialImagePreviewProps` | - | 预览的配置项 （所有选项都是可选的）ImagePreviewProps |
| `index` | `number` | - | 使用 `Image.PreviewGroup`包裹时的预览索引，一般不用指定，当多图预览顺序出现问题时，可手动指定当前 `image` 的预览顺序 |
| `lazyload` | `boolean \| IntersectionObserverInit` | - | 开启懒加载 [Intersection_Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) |
| `onLoad` | `(ev: SyntheticEvent<HTMLImageElement>) => void` | - | 图片加载完成时触发 |
| `onError` | `(ev: SyntheticEvent<HTMLImageElement>) => void` | - | 图片加载失败时触发 |

### Image.Preview

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `src`（必填） | `string` | - | 图片获取地址, 在 Image 中默认是 Image 的 src |
| `imgAttributes` | `Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'>` | - | 图片属性，透传至预览弹窗中的 `img` 标签上 |
| `extra` | `ReactNode` | - | 自定义图片预览区域的额外节点 |
| `visible` | `boolean` | - | 是否可见，受控属性 |
| `defaultVisible` | `boolean` | - | 默认是否可见，非受控 |
| `breakPoint` | `number` | `316` | 触发 toolbar 切换为 simple 模式的宽度 |
| `maskClosable` | `boolean` | `true` | 点击 mask 是否触发关闭 |
| `closable` | `boolean` | `true` | 是否显示关闭按钮 |
| `actions` | `ImagePreviewActionProps[]` | - | 额外操作，ImagePreviewActionProps |
| `actionsLayout` | `string[]` | `['fullScreen', 'rotateRight', 'rotateLeft', 'zoomIn', 'zoomOut', 'originalSize', 'extra']` | 控制条的布局 |
| `scales` | `number[]` | `[25, 33, 50, 67, 75, 80, 90, 100, 110, 125, 150, 175, 200, 250, 300, 400, 500];` | 在预览缩放时会使用当前数组中的缩放百分比。若不包含 `100%`，则会自动添加在最相邻的位置。 |
| `onVisibleChange` | `(visible: boolean, preVisible: boolean) => void` | - | 切换可见状态触发的事件 |
| `getPopupContainer` | `() => HTMLElement` | `() => document.body` | 弹出层挂载的节点 |
| `escToExit` | `boolean` | `true` | 按 `ESC` 键关闭预览 |
| `imageRender` | `(originalNode: ReactElement) => ReactNode` | - | 自定义 IMG 元素的渲染 |
| `resetTranslate` | `boolean` | `true` | 开启位置修正 |

### Image.PreviewGroup

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `srcList` | `string[]` | - | 图片列表 （设置了本属性之后，将不再收集 Image 子组件的图片信息） |
| `current` | `number` | - | 当前展示的图片的下标 (受控属性) |
| `defaultCurrent` | `number` | - | 第一张展示的图片的下标 |
| `infinite` | `boolean` | - | 是否无限循环 |
| `forceRender` | `boolean` | - | 是否渲染图片列表，用于提前加载图片 |
| `onChange` | `(index: number) => void` | - | 切换图片触发的事件 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `getPopupContainer` | `() => HTMLElement` | `() => document.body` | 弹出层挂载的节点 |
| `onVisibleChange` | `(visible: boolean, preVisible: boolean) => void` | - | 切换可见状态触发的事件 |
| `imgAttributes` | `Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'>` | - | 图片属性，透传至预览弹窗中的 `img` 标签上 |
| `extra` | `ReactNode` | - | 自定义图片预览区域的额外节点 |
| `visible` | `boolean` | - | 是否可见，受控属性 |
| `defaultVisible` | `boolean` | - | 默认是否可见，非受控 |
| `breakPoint` | `number` | `316` | 触发 toolbar 切换为 simple 模式的宽度 |
| `maskClosable` | `boolean` | `true` | 点击 mask 是否触发关闭 |
| `closable` | `boolean` | `true` | 是否显示关闭按钮 |
| `actions` | `ImagePreviewActionProps[]` | - | 额外操作，ImagePreviewActionProps |
| `actionsLayout` | `string[]` | `['fullScreen', 'rotateRight', 'rotateLeft', 'zoomIn', 'zoomOut', 'originalSize', 'extra']` | 控制条的布局 |
| `scales` | `number[]` | `[25, 33, 50, 67, 75, 80, 90, 100, 110, 125, 150, 175, 200, 250, 300, 400, 500];` | 在预览缩放时会使用当前数组中的缩放百分比。若不包含 `100%`，则会自动添加在最相邻的位置。 |
| `escToExit` | `boolean` | `true` | 按 `ESC` 键关闭预览 |
| `imageRender` | `(originalNode: ReactElement) => ReactNode` | - | 自定义 IMG 元素的渲染 |
| `resetTranslate` | `boolean` | `true` | 开启位置修正 |
