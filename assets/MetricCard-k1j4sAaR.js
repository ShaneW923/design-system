import{r as m,j as e}from"./Story-qSltfjsK.js";import{ScenePage as l}from"./ScenePage-DhLaKE0P.js";import{M as p}from"./WorkbenchExamples-Djkb6Nno.js";import{M as d}from"./DashboardExamples-paRk_ig-.js";import{M as r}from"./MetricCard-BQ2xXrls.js";import{S as c}from"./Sparkline-DeMJdcYd.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./WorkbenchCard-Dwnp5M0j.js";import"./data-B3i8vHOF.js";import"./PersonGroup-kNHIA_MO.js";import"./TodoList-B7aPYAdg.js";import"./ListView-ttcnAlaW.js";import"./OverflowTip-B4_zMOve.js";import"./index-jPfjKNX_.js";import"./index.es-BS8qIsF-.js";import"./index-6jVi_Mj0.js";import"./index-ksDAeVHb.js";import"./WelcomeBar-DXxIxNxX.js";import"./ShortcutGrid-B2uS8RcC.js";import"./index-CcLKug2y.js";import"./NoticeCard-2JO89cpW.js";import"./RankList-CILz22-R.js";import"./index-BzB7Frsr.js";import"./index-Bnekka9O.js";import"./TrendChart-8hqKq7zP.js";import"./ChartCard-B8NUHaw0.js";import"./ChartLegend-BVcIWCfh.js";import"./useSeriesOrder-CqvNBXmk.js";import"./BarChart-8EUGTbWl.js";import"./DonutChart-l-hjHYa1.js";import"./index-yxwEMsJi.js";import"./FunnelChart-DcaRZxOF.js";import"./HeatmapChart-DuP8GeJc.js";import"./GaugeChart-Y6u13k8p.js";import"./DataTableCard-CzmKtJmj.js";import"./index-BB-YISdi.js";function s({failed:o=!1}){const[a,n]=m.useState(o),t=[68,74,78,73,81,85,86],i=t[t.length-1];return e.jsx(r,{state:a?"error":"ready",onRetry:()=>n(!1),label:"按时完成率",value:i,unit:"%",target:95,values:t,trend:i-82,comparison:"较上周",tooltip:"按期交付的任务占已完成任务的比例"})}const u=`import { useState } from 'react';
import { MetricCard } from '@ds/business';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const values = [68, 74, 78, 73, 81, 85, 86];
  const latest = values[values.length - 1];
  const previousWeek = 82;

  return (
    <MetricCard
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      label="按时完成率"
      value={latest}
      unit="%"
      target={95}
      values={values}
      trend={latest - previousWeek}
      comparison="较上周"
      tooltip="按期交付的任务占已完成任务的比例"
    />
  );
}
`;function f(){return e.jsx(c,{label:"近七天完成量",values:[2,6,5,3,7,9,8]})}const x={title:"指标卡 MetricCard",parts:["MetricCard","MetricGroup","Sparkline"],scenes:[{name:"数据概览",note:"放在时间筛选下方，先看当前数值和目标，再从下方图表追查变化。",id:"业务组件-数据概览--overview-page",find:".ds-wb-metric-card",link:"/pattern/dashboard",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{})}),code:u,anatomy:[{find:".ds-wb-metric-label",name:"指标名",need:"必有",note:"说明数值口径"},{find:".ds-wb-metric-value",name:"数值",need:"必有",note:"主数字与单位一起显示"},{find:".ds-wb-comparison",name:"比较",need:"可选",note:"注明参照区间"},{find:".ds-chart-sparkline",name:"迷你趋势",need:"可选",note:"用近期采样补充变化方向"}],states:[{title:"单张和成组",note:"一组指标使用一致的数字层级。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(p,{})})},{title:"目标和选中",note:"目标进度和当前选中项分开表达。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(d,{})})},{title:"加载中",note:"等数据返回时保留卡片位置。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{label:"完成数",value:12,state:"loading"})})},{title:"暂无数据",note:"没有记录时不把完成数写成零。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{label:"完成数",value:12,state:"empty"})})},{title:"加载失败",note:"失败提示限制在单张卡片内。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{failed:!0})})},{title:"迷你趋势",note:"按时间先后展示七次采样。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(f,{})})}],fit:["突出一个关键结果","需要同时看变化和目标进度"],unfit:["逐点查值，用趋势图","比较分类总量，用柱图"],rules:[["标明单位和对比区间","区分数量和变化率"],["成本下降按改善处理","颜色要符合业务方向"],["迷你趋势只作辅助","小图难以精确读数"]]};function le(){return e.jsx(l,{guide:x})}export{le as Page};
