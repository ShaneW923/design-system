# 基础表格

## 什么时候用 / 不用
✅ 筛选条件 ≤ 2 个、日常主要切换常用范围时用；条件 ≥ 3 个、经常组合着查用[查询列表](./list-page.md)。选法见查询列表「独立区块与选用」。

## 区块与顺序
✅ PageContainer → TableCard → TableToolbar（搜索、QuickViews、批量操作、筛选与设置）→ 套件 Table；分页由套件提供，保持统一。

## 尺寸与间距
✅ 页面内边距 24、标题下 16、工具栏下 12，沿用当前示例布局，便于整体浏览。

✅ 表格三档密度使用 38 / 46 / 54（引用[基础组件 · 表格](../components/table.md)「尺寸」），避免另造行高。

## 状态
✅ 本示例提供初始空、筛选无结果、加载中和失败重试，便于检查不同任务状态。

✅ 无权限展示遵循[基础规范 · 交互](../foundations/behaviors.md)「无权限时的展示」，避免把无权限误报为暂无数据。

## 逻辑
✅ 快捷视图、搜索立即查询；高级筛选确认应用；条件变化清空已选并回第一页，跨页勾选保留，避免处理不可见的过期选择。
✅ 星标切换、列显隐、密度及排序在本页生效；新建、导出与批量处理为本地演示，接入产品时替换接口。

## 代码
效果：[基础表格](https://shanew923.github.io/design-system/#/pattern/basic-table)。区块从 `@ds/business` 导出，整页见[案例代码](https://shanew923.github.io/design-system/docs/examples/basic-table.md)。
