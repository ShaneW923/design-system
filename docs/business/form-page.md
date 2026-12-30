# 表单录入

> 代码与区块 🟢 · 场景规则 ✅ 已定（2026-12-09）。区块从 `@ds/business` 导出。

## 选哪种

| 场景 | 选择 | 状态 / 原因 |
| --- | --- | --- |
| 少量字段的独立页面 | 基础表单 | ✅ 单卡片、单列最宽 560，减少视线移动 |
| 2～3 组，需连续浏览 | 分组 · 区块 | ✅ 一张卡片内分段，保持上下文 |
| 4 组以上 | 分组 · 锚点 | ✅ 用锚点帮助定位 |
| 各组独立，无需对照 | 分组 · 标签页 | ✅ 降低一次展示量；提交校验全部组 |
| 内容有先后顺序 | 分步表单 | ✅ 引用原表单录入逻辑，下一步仅校验当前步 |
| 多个同构分组，组内可重复字段 | 嵌套表单 | ✅ 保留分组从属关系 |
| ≤ 8 个字段且不需对照列表 | 弹窗 | ✅ 减少页面跳转 |
| 需边看列表边填写 | 抽屉 480 | ✅ 保留列表上下文 |
| 含表格的复杂表单 | 宽抽屉 720 | ✅ 给行内录入留出空间 |

✅ 页面表单标签在上；短表单也不使用左侧标签。

✅ 页面表单一律用吸底操作栏，即使一屏放得下。

✅ 常规页面表单两列，弹窗 / 抽屉单列；基础短表单用单列。

## 区块与顺序

✅ 页面容器（含返回）→ 分组 / 锚点 / 标签页 → 字段、动态列表或表格 → 吸底操作栏，组合方式等待查看后确认。

| 独立区块 | 用途 |
| --- | --- |
| PageContainer | 标题与返回，返回共用取消逻辑 |
| FormSection | 卡片或连续区块、说明、提示条、1 / 2 列字段网格 |
| AnchorLayout | 160 宽吸顶导航与内容 |
| StickyFooter | 白色操作底、向上阴影、右侧按钮 |
| FormList | 动态行、复制 / 删除、最小 / 最大数量 |
| FieldLabel | 标签旁注释，必填符号仍由 Form 提供 |
| EditableTable | 受控表格字段，整表编辑或逐行编辑；列由使用者传入，支持文字、数字、下拉 |
| ModalForm | 弹窗 / 抽屉表单：传入标题、字段和提交接口，校验、提交中、失败保留内容、离开确认都已处理 |
| RepeatGroup | 可重复的分组，内部可再放 FormList |

## 尺寸与间距

✅ 字段间距 20，卡片内分组 16，错误文字占位不跳动，避免出错时整页位移。

✅ 主要按钮在最右，吸底栏内边距 12 / 24、向上阴影 1 档，长表单也能随时提交。

✅ 两列字段在窄屏改为单列、隐藏左侧锚点；抽屉宽度不超过视口，保留内容区横向表格滚动。

## 状态

✅ 编辑未改动时禁用保存；提交中按钮加载，失败保留已填内容（引用[基础规范 · 交互](../foundations/behaviors.md)「提交」）。

✅ 空表格提示「暂无{名称}，点击下方添加」，达到上限后禁用添加并提示数量，避免无反馈。

✅ 占位符使用「请输入 / 请选择{字段}」，必填提示与字段对应（引用[基础规范 · 文案](../foundations/content.md)「占位符」「报错」）。

## 逻辑

✅ 有修改时取消 / 返回 / 关闭先确认，默认焦点在「继续编辑」（引用[基础规范 · 交互](../foundations/behaviors.md)「危险操作」与原表单逻辑）。

✅ 动态添加用最后的通栏虚线按钮，剩余最小数量时禁用行删除，避免删到不满足要求。

✅ 标签页提交时校验全部组，错误组标题显示语义色标记并切到首个错误组，避免隐藏错误。

✅ 表格整行编辑同时只允许一行，切换前提示先保存 / 取消；保存校验必填单元格，取消恢复原值。

✅ 整表编辑删除直接生效；整行模式已保存记录删除需确认，焦点在取消，减少误删。

✅ 表格字段提交校验按「第 {N} 行{字段}未填写」定位，单元格显示错误样式；新加的行在失焦或提交前不报错，只有空单元格变红（引用[基础规范 · 交互](../foundations/behaviors.md)「表单校验」）。

✅ 删除已填重复分组先确认；只剩最小组数时隐藏删除，保护填写内容。

✅ 嵌套表单只实现重复分组，不实现参考图的业务汇总表，避免引入专属业务模型。

## 代码与展示

区块、`ModalForm` 和 `useFormActions` 从 `@ds/business` 导出，整页见案例代码：[基础表单](https://shanew923.github.io/design-system/docs/examples/basic-form.md)、[分组表单](https://shanew923.github.io/design-system/docs/examples/grouped-form.md)、[分步表单](https://shanew923.github.io/design-system/docs/examples/step-form.md)、[嵌套表单](https://shanew923.github.io/design-system/docs/examples/nested-form.md)。效果：[基础表单](https://shanew923.github.io/design-system/#/pattern/basic-form) · [分组表单](https://shanew923.github.io/design-system/#/pattern/grouped-form) · [分步表单](https://shanew923.github.io/design-system/#/pattern/step-form) · [嵌套表单](https://shanew923.github.io/design-system/#/pattern/nested-form) · [弹窗表单](https://shanew923.github.io/design-system/#/business/modal-form)。

整页表单用 `useFormActions` 处理修改判断、离开确认、防重复提交、出错定位和结果提示。字段用 `form`，值变化时调 `changed`，按钮接 `cancel` 和 `submit`。

```tsx
const { form, saving, changed, cancel, submit } = useFormActions({
  save: (values) => api.save(values), // 抛出错误即保存失败，已填写的内容会保留
  initial, // 编辑时传，新建不传
  onBack: () => navigate('/projects'),
});
```

案例的保存为本地模拟，上传只在本地预览。接入时替换字段、校验与保存接口。
