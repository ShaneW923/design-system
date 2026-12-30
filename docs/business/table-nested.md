# 嵌套表格

## 什么时候用 / 不用
✅ 需要查看父记录的关联明细时使用；层级关系用树形表格，避免混淆关联与从属。

## 区块与顺序
✅ PageContainer → TableCard → QuickFilterBar → 套件 Table，复用既有区块。

## 尺寸与间距
✅ 页面 24、标题下 16、筛选下 16，使用规范变量；表格默认适中密度，保持基础行高。

✅ 复用套件表格默认密度（引用[基础组件 · 表格](../components/table.md)「尺寸」），保持基础行高。

## 状态
✅ 空及筛选无结果由套件空状态展示；加载、失败重试、无权限接入遵循基础规范 · 交互。

## 逻辑
✅ 多行可同时展开，便于对照；明细支持子表格和描述列表两种。

## 代码
效果：[嵌套表格](https://shanew923.github.io/design-system/#/pattern/nested-table)。区块从 `@ds/business` 导出，整页见[案例代码](https://shanew923.github.io/design-system/docs/examples/nested-table.md)。
