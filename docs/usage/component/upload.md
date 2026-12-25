# 上传 Upload

选择文件并查看上传进度

- 看效果：https://shanew923.github.io/design-system/#/component/upload
- 尺寸、颜色和改动：[follow.md](../../components/follow.md)

## 引用

```tsx
import { Upload } from '@ds/react-arco';
```

## 适用

- 添加附件时用按钮上传，入口紧贴表单字段。
- 批量导入时用拖拽上传，便于一次选取多个文件。
- 核对图片时用图片卡片，可先检查缩略图。

## 不适用

- 只需查看已有图片时用图片组件，避免误选新文件。

## 规则

- 按钮上传用于附件；拖拽上传用于批量导入或主要操作就是上传的页面；图片用图片卡片。
- 提示文字写清格式和大小限制。

## 示例

### 基本用法

先查看已选文件，不自动发送。

```tsx
import { Upload } from '@ds/react-arco';

export default function Example() {
  return <Upload autoUpload={false} accept=".xlsx" limit={1} tip="限选一个本地 .xlsx 文件" />;
}
```

### 文件列表

附件列表

```tsx
<Upload listType="text" defaultFileList={files} autoUpload={false} accept="image/*" imagePreview />
```

图片卡片

```tsx
<Upload listType="picture-card" defaultFileList={files} autoUpload={false} accept="image/*" imagePreview />
```

### 拖拽上传

```tsx
<Upload drag action="/api/upload" accept=".xlsx" tip="仅支持 .xlsx 文件" />
```

### 限制数量

```tsx
<Upload multiple limit={2} action="/api/upload" accept=".pdf" tip="最多 2 份 PDF" />
```

## 属性

### Upload

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `style` | `CSSProperties` | - | 组件的行内样式。 |
| `className` | `string \| string[]` | - | 组件的 CSS 类名。 |
| `defaultFileList` | `UploadItem[]` | - | 默认已上传的文件列表 |
| `fileList` | `UploadItem[]` | - | 已上传的文件列表 |
| `directory` | `boolean` | - | 文件夹上传 |
| `accept` | `string \| { type: string; strict?: boolean; }` | - | 接受上传的类型 [详细请参考](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#accept)。（`strict` in `2.53.0`，默认为 true。设置为 false 时，accept 表现和原生一致。设置为 true 时，会严格匹配文件后缀名，过滤掉不符合 accept 规则的文件。) |
| `customRequest` | `(options: RequestOptions) => UploadRequestReturn \| void` | - | 通过覆盖默认的上传行为，可以自定义自己的上传实现 |
| `listType` | `text \| picture-list \| picture-card` | `text` | 展示类型 |
| `imagePreview` | `boolean` | - | 启用内置的图片预览，仅在 listType='picture-card' 时生效。(`v2.41.0`) |
| `showUploadList` | `boolean \| CustomIconType` | `true` | 是否展示上传文件列表。预览图标，删除图标，文件图标，重新上传图标，取消上传图标。 |
| `autoUpload` | `boolean` | `true` | 是否选中文件后自动上传 |
| `action` | `string` | - | 上传接口地址 |
| `method` | `string` | `post` | 上传请求的 http method |
| `limit` | `number \| { maxCount: number; hideOnExceedLimit?: boolean; }` | - | 限制上传数量。默认超出后会隐藏上传节点。对象类型在 `2.28.0` 支持 |
| `disabled` | `boolean` | - | 禁用 |
| `drag` | `boolean` | - | 是否拖拽上传 |
| `multiple` | `boolean` | - | 文件多选 |
| `tip` | `string \| React.ReactNode` | - | 提示文字，listType 不同，展示会有区别 |
| `headers` | `object` | - | 上传时使用的 headers |
| `data` | `object \| ((any: any) => object)` | - | 上传时的 Body 参数 |
| `name` | `string \| ((any: any) => string)` | - | 发请求时文件内容的参数名 |
| `withCredentials` | `boolean` | - | 上传请求是否携带 cookie |
| `progressProps` | `Partial<ProgressProps>` | - | 进度条属性，接收所有进度条的 props。 |
| `renderUploadItem` | `(originNode: ReactNode, file: UploadItem, fileList: UploadItem[]) => ReactNode` | - | 自定义上传列表项 |
| `renderUploadList` | `(fileList: UploadItem[], uploadListProps: UploadListProps) => ReactNode` | - | 自定义展示上传文件列表 |
| `onChange` | `(fileList: UploadItem[], file: UploadItem) => void` | - | 上传文件改变时的回调。文件开始上传，失败，成功时会触发。注意：如果需要实时获取文件的上传进度，请在 `onProgress` 中处理。 |
| `onPreview` | `(file: UploadItem) => void` | - | 点击预览时候的回调 |
| `onRemove` | `(file: UploadItem, fileList: UploadItem[]) => void \| boolean \| Promise<void \| boolean>` | - | 点击删除文件时的回调。返回 `false` 或者 `Promise.reject` 的时候不会执行删除。 |
| `onProgress` | `(file: UploadItem, e?: ProgressEvent) => void` | - | 文件上传进度的回调 |
| `onReupload` | `(file: UploadItem) => void` | - | 文件重新上传时触发的回调 |
| `onExceedLimit` | `(files: File[], fileList: UploadItem[]) => void` | - | 超出上传数量限制时触发 |
| `beforeUpload` | `(file: File, filesList: File[]) => boolean \| Promise<any>` | `() => true` | 上传文件之前的回调。返回 false 或者 promise抛出异常的时候会取消上传。 |
| `onDrop` | `(e: React.DragEvent) => void` | - | 拖拽上传文件时执行的回调 |
| `onDragOver` | `(e: React.DragEvent) => void` | - | 拖拽上传文件进入拖拽区时的回调 |
| `onDragLeave` | `(e: React.DragEvent) => void` | - | 拖拽上传文件离开拖拽区时的回调 |
