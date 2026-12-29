import{j as s}from"./Story-qSltfjsK.js";import{PatternPage as a}from"./PatternPage-D6fFvle4.js";import"./DocPage-CM7g6hoX.js";import"./document-B5AMh8lQ.js";import"./follow-CnpPpc0A.js";import"./button-C8aN2o_-.js";import"./Properties-CVDrCsNt.js";import"./props-PI5dLeEb.js";import"./Fold-BRqWB6PB.js";import"./Article-DcA0LUAq.js";import"./PatternSwitch-CaY_oD4r.js";import"./index-CcLKug2y.js";import"./index-IvzEErQ6.js";import"./index-CPp0iz_L.js";const e={title:"数据概览 Dashboard",id:"",states:[["业务组件-数据概览--overview-page","概览","指标与图表联动。"],["业务组件-数据概览--card-failure","单卡出错","部门卡片首次加载失败。"],["业务组件-数据概览--in-shell","框架内","结合导航查看分析页面。"]],tree:[{name:"页面容器",link:"/business/page-container",find:".ds-dashboard-page",children:[{name:"筛选栏",link:"/business/dashboard-filter",find:".ds-dashboard-filter"},{name:"指标组",link:"/business/metric-card",find:".ds-dashboard-metrics"},{name:"趋势卡片",link:"/business/trend-chart",find:".ds-wb-card:has(.ds-chart-summary)"},{name:"目标完成率",link:"/business/gauge-chart",find:".ds-wb-card:has(.ds-dashboard-gauge)"},{name:"任务流转",link:"/business/funnel-chart",find:".ds-wb-card:has(.ds-dashboard-conversion)"},{name:"环图",link:"/business/donut-chart",find:".ds-chart-donut-layout"},{name:"任务活跃度",link:"/business/heatmap-chart",find:".ds-wb-card:has(.ds-dashboard-heat-legend)"},{name:"强度图例",link:"/business/heatmap-chart",find:".ds-dashboard-heat-legend"},{name:"项目任务状态",link:"/business/bar-chart",find:".ds-wb-grid-item:nth-child(6) .ds-wb-card"},{name:"明细表卡片",link:"/business/data-table-card",find:".ds-dashboard-table"}]}],actions:[["切换时间范围","图表按新范围更新。"],["选中指标","切换趋势卡片的统计对象。"],["切换对比方式","选择同比或环比，对照项随选择更新。"],["查看数据","在当前图表里切换为数据表。"],["切换明细维度","选择项目或成员，明细按该维度重新汇总。"],["打开明细","点击行内名称，展开对应详情。"],["刷新数据","在当前条件下重新读取指标。"]],edges:[["单张卡片失败","其他数据仍能查看。"],["还在刷新","保留已选时间和维度，更新后可核对刷新时间。"],["明细不止一页","按页查看，切换维度后回到第一页。"]],choices:[["从多个指标发现异常","数据概览","同步筛选后对照多个图表"],["沿单一指标追查原因","指标分析","聚焦趋势和项目拆分"]],recipe:`搭建数据概览
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/data-overview.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/dashboard.md 的区块搭建，不从空白开始
3. 替换指标口径、筛选项和卡片接口，按维度传递联动条件。
4. 保留交互
   - 切换时间范围，图表按新范围更新。
   - 选中指标，切换趋势卡片的统计对象。
   - 切换对比方式，选择同比或环比，对照项随选择更新。
   - 查看数据，在当前图表里切换为数据表。
   - 切换明细维度，选择项目或成员，明细按该维度重新汇总。
   - 打开明细，点击行内名称，展开对应详情。
   - 刷新数据，在当前条件下重新读取指标。
5. 逐项检查概览、单卡出错、框架内。验证单张卡片失败时的显示，再检查窄屏和暗色。`};function f(){return s.jsx(a,{guide:e})}export{f as Page};
