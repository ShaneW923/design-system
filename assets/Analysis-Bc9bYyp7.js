import{j as s}from"./Story-qSltfjsK.js";import{PatternPage as i}from"./PatternPage-D6fFvle4.js";import"./DocPage-CM7g6hoX.js";import"./document-B5AMh8lQ.js";import"./follow-CnpPpc0A.js";import"./button-C8aN2o_-.js";import"./Properties-CVDrCsNt.js";import"./props-PI5dLeEb.js";import"./Fold-BRqWB6PB.js";import"./Article-DcA0LUAq.js";import"./PatternSwitch-CaY_oD4r.js";import"./index-CcLKug2y.js";import"./index-IvzEErQ6.js";import"./index-CPp0iz_L.js";const a={title:"指标分析 Analysis",id:"",states:[["业务组件-数据概览--analysis-page","分析","查看单指标趋势和项目拆分。"]],tree:[{name:"页面容器",link:"/business/page-container",find:".ds-dashboard-page",children:[{name:"指标说明",link:"/business/page-container",find:".ds-dashboard-description"},{name:"筛选栏",link:"/business/dashboard-filter",find:".ds-dashboard-filter"},{name:"趋势卡片",link:"/business/trend-chart",find:".ds-wb-card:has(.ds-chart-summary)"},{name:"明细表卡片",link:"/business/data-table-card",find:".ds-dashboard-table"},{name:"项目排行",link:"/business/rank-list",find:".ds-wb-ranks"},{name:"项目对比",link:"/business/bar-chart",find:".ds-wb-grid-item:has(.ds-chart-canvas)"}]}],actions:[["切换时间范围","更新分析数据。"],["查看数据","对照每个时间点的值。"],["恢复图形","点查看图表返回原来的图形。"],["切换明细维度","按部门、项目或成员汇总。"],["查看条目","点击明细名称，打开对应抽屉。"],["关闭抽屉","保留当前分析条件。"],["切换比较周期","切换同比或环比，核对明细表头。"]],edges:[["选择不同统计时间","数据重新加载，筛选栏保留。"],["明细较多","按页浏览，切换维度时回到第一页。"],["项目数值不同","排行从高到低显示。"]],choices:[["从多个指标发现异常","数据概览","同步筛选后对照多个图表"],["沿单一指标追查原因","指标分析","聚焦趋势和项目拆分"]],recipe:`搭建指标分析
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/data-overview.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/analysis.md 的区块搭建，不从空白开始
3. 替换指标和拆分维度，明确辅助明细仍使用完成任务口径。
4. 保留交互
   - 切换时间范围，更新分析数据。
   - 查看数据，对照每个时间点的值。
   - 恢复图形，点查看图表返回原来的图形。
   - 切换明细维度，按部门、项目或成员汇总。
   - 查看条目，点击明细名称，打开对应抽屉。
   - 关闭抽屉，保留当前分析条件。
   - 切换比较周期，切换同比或环比，核对明细表头。
5. 逐项检查分析。验证选择不同统计时间时的显示，再检查窄屏和暗色。`};function f(){return s.jsx(i,{guide:a})}export{f as Page};
