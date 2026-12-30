# 交叉表格

## 什么时候用 / 不用
✅ 多维度分组对比时使用；简单数据用基础表格，减少表头层级。

## 区块与顺序
✅ PageContainer → TableCard → QuickFilterBar → 套件 Table，复用既有区块。

## 尺寸与间距
✅ 页面 24、标题下 16、筛选下 16，使用规范变量；表格默认适中密度，保持基础行高。

✅ 复用套件表格默认密度（引用[基础组件 · 表格](../components/table.md)「尺寸」），保持基础行高。

## 状态
✅ 空及筛选无结果由套件空状态展示；加载、失败重试、无权限接入遵循基础规范 · 交互。

## 逻辑
✅ 多级表头、行分组合并、合计行与列用于降低阅读成本；数字右对齐并使用数字字体，合计字重 600。
✅ 上升绿、下降红沿用参考图方向，业务确定后再校准语义。

## 代码
效果：[交叉表格](https://shanew923.github.io/design-system/#/pattern/cross-table)。区块从 `@ds/business` 导出，整页见[案例代码](https://shanew923.github.io/design-system/docs/examples/cross-table.md)。
