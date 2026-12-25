# 数据概览 Dashboard

从整体指标进入趋势、构成和任务明细

- 看效果：https://shanew923.github.io/design-system/#/pattern/dashboard
- 场景规则：[data-overview.md](../../business/data-overview.md)

## 区块

从上到下、从外到内排列，每个区块链接到对应组件的用法。

- [页面容器](../business/page-container.md)
  - [筛选栏](../business/dashboard-filter.md)
  - [指标组](../business/metric-card.md)
  - [趋势卡片](../business/trend-chart.md)
  - [目标完成率](../business/gauge-chart.md)
  - [任务流转](../business/funnel-chart.md)
  - [环图](../business/donut-chart.md)
  - [任务活跃度](../business/heatmap-chart.md)
  - [强度图例](../business/heatmap-chart.md)
  - [项目任务状态](../business/bar-chart.md)
  - [明细表卡片](../business/data-table-card.md)

## 状态

| 状态 | 说明 |
| --- | --- |
| 概览 | 指标与图表联动。 |
| 单卡出错 | 部门卡片首次加载失败。 |
| 框架内 | 结合导航查看分析页面。 |

## 交互

| 操作 | 结果 |
| --- | --- |
| 切换时间范围 | 图表按新范围更新。 |
| 选中指标 | 切换趋势卡片的统计对象。 |
| 切换对比方式 | 选择同比或环比，对照项随选择更新。 |
| 查看数据 | 在当前图表里切换为数据表。 |
| 切换明细维度 | 选择项目或成员，明细按该维度重新汇总。 |
| 打开明细 | 点击行内名称，展开对应详情。 |
| 刷新数据 | 在当前条件下重新读取指标。 |

## 边界数据

| 情况 | 处理 |
| --- | --- |
| 单张卡片失败 | 其他数据仍能查看。 |
| 还在刷新 | 保留已选时间和维度，更新后可核对刷新时间。 |
| 明细不止一页 | 按页查看，切换维度后回到第一页。 |

## 什么时候换别的页面

| 情况 | 用 | 原因 |
| --- | --- | --- |
| 从多个指标发现异常 | 数据概览 | 同步筛选后对照多个图表 |
| 沿单一指标追查原因 | 指标分析 | 聚焦趋势和项目拆分 |

## 接入时替换和检查

- 替换指标口径、筛选项和卡片接口，按维度传递联动条件。
- 逐项检查概览、单卡出错、框架内。验证单张卡片失败时的显示，再检查窄屏和暗色。
