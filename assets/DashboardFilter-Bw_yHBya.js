import{r as t,j as e}from"./Story-BymA7jlQ.js";import{ScenePage as m}from"./ScenePage-DuDLJHcD.js";import{F as p,L as l}from"./DashboardExamples-r1R4QgaS.js";import{a,D as u}from"./DataTableCard-D0d0dKj5.js";import"./props-DeTBMa4e.js";import"./Article-CwMEcFAh.js";import"./document-xXZT4U1X.js";import"./button-BITHnOEL.js";import"./Probe-_bh6GtAM.js";import"./DocPage-_tAZtUkF.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-Bn2ZVd09.js";import"./WorkbenchCard-DasJ9j5T.js";import"./MetricCard-iO7g4Gpa.js";import"./index-Ba2a3Vmy.js";import"./Sparkline-axJQwHh0.js";import"./ChartCard-CfkpdQzU.js";import"./index-CULfPC37.js";import"./index-DRLCjbyz.js";import"./BarChart-BAQ_UVb7.js";import"./ChartLegend-CsULQTVX.js";import"./useSeriesOrder-v3-3pJO_.js";import"./DonutChart-CTim1Jsw.js";import"./FunnelChart-BfiV90iG.js";import"./HeatmapChart-DSl5Rmut.js";import"./GaugeChart-CpXUpaeM.js";function r({yearly:s=!1}){const[n,o]=t.useState({...a,compare:s?"year":a.compare}),[i,d]=t.useState("10:30");return e.jsx(u,{value:n,onChange:o,updatedAt:i,onRefresh:()=>d(new Date().toLocaleTimeString())})}const c=`import {
  DashboardFilter,
  defaultDashboard,
} from '@ds/business';
import { useState } from 'react';

export default function Example({
  yearly = false,
}) {
  const [value, setValue] = useState({
    ...defaultDashboard,
    compare: yearly
      ? ('year' as const)
      : defaultDashboard.compare,
  });
  const [updated, setUpdated] =
    useState('10:30');
  return (
    <DashboardFilter
      value={value}
      onChange={setValue}
      updatedAt={updated}
      onRefresh={() =>
        setUpdated(
          new Date().toLocaleTimeString(),
        )
      }
    />
  );
}
`,f={title:"筛选栏 DashboardFilter",parts:["DashboardFilter","StatisticsHelp"],scenes:[{name:"数据概览",note:"在整页图表前统一时间和部门，避免各张图使用不同范围。",id:"业务组件-数据概览--overview-page",find:".ds-dashboard-filter",link:"/pattern/dashboard",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{})}),code:c,anatomy:[{find:".arco-tabs",name:"时间范围",need:"必有",note:"在常用区间之间切换"},{find:".ds-dashboard-filter-tools",name:"条件区",need:"必有",note:"包含比较口径和更新时间"},{find:".arco-select",name:"选择器",need:"必有",note:"限定统计范围"}],states:[{title:"限定部门和项目",note:"选择部门后核对已用条件。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(p,{})})},{title:"点图表添加条件",note:"选中图表分类后出现可移除的条件。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(l,{})})},{title:"和去年同期比较",note:"默认与去年同期比较，仍能切换比较口径。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{yearly:!0})})}],fit:["多个图表共用日期","图表选中项需要统一清除"],unfit:["单表检索，用快捷筛选","复杂查询，用查询列表"],rules:[["筛选结果同步到地址","便于分享相同范围"],["清空维度保留时间与对比","避免重复配置"],["标明更新时间","帮助判断数据时效"]]};function I(){return e.jsx(m,{guide:f})}export{I as Page};
