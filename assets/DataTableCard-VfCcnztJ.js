import{r as i,j as e,a3 as d}from"./Story-qSltfjsK.js";import{ScenePage as n}from"./ScenePage-DhLaKE0P.js";import{D as m,C as l}from"./DashboardExamples-paRk_ig-.js";import{b as p,e as r,a as c}from"./DataTableCard-CzmKtJmj.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./WorkbenchCard-Dwnp5M0j.js";import"./MetricCard-BQ2xXrls.js";import"./index-BB-YISdi.js";import"./Sparkline-DeMJdcYd.js";import"./ChartCard-B8NUHaw0.js";import"./index-BzB7Frsr.js";import"./index-Bnekka9O.js";import"./BarChart-8EUGTbWl.js";import"./ChartLegend-BVcIWCfh.js";import"./useSeriesOrder-CqvNBXmk.js";import"./DonutChart-l-hjHYa1.js";import"./FunnelChart-DcaRZxOF.js";import"./HeatmapChart-DuP8GeJc.js";import"./GaugeChart-Y6u13k8p.js";function h(){const{rows:t}=p(c,"tasks"),[a,s]=i.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(d,{checked:a,onChange:s,children:"只看产品部门"}),e.jsx(r,{title:"完成任务明细",rows:a?t.filter(o=>o.department==="产品"):t})]})}const b=`import { useState } from 'react';
import { Checkbox } from '@ds/react-arco';
import {
  DataTableCard,
  dashboardData,
  defaultDashboard,
} from '@ds/business';

export default function Example() {
  const { rows } = dashboardData(
    defaultDashboard,
    'tasks',
  );
  const [filtered, setFiltered] =
    useState(false);
  return (
    <>
      <Checkbox
        checked={filtered}
        onChange={setFiltered}
      >
        只看产品部门
      </Checkbox>
      <DataTableCard
        title="完成任务明细"
        rows={
          filtered
            ? rows.filter(
                (row) =>
                  row.department === '产品',
              )
            : rows
        }
      />
    </>
  );
}
`,f={title:"明细表卡片 DataTableCard",parts:["DataTableCard","DashboardCardState"],scenes:[{name:"数据概览",note:"放在图形下方，先发现异常再逐行核对数值和走势。",id:"业务组件-数据概览--overview-page",find:".ds-dashboard-table",link:"/pattern/dashboard",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(h,{})}),code:b,anatomy:[{find:".ds-dashboard-table-head",name:"标题区",need:"必有",note:"标明明细范围"},{find:".ds-dashboard-table-scroll",name:"表格",need:"必有",note:"对齐每一行数据"},{find:".ds-dashboard-share",name:"占比",need:"自动",note:"对照条形与数值"}],states:[{title:"切换统计维度",note:"点「项目」或「成员」，明细和合计一起重新统计。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(m,{})})},{title:"加载、空和失败",note:"对比三种数据反馈。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(l,{})})},{title:"暂无记录",note:"筛选结果为空时保留表格结构。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{rows:[]})})}],fit:["图表下方核对来源","需要同时查看占比和趋势"],unfit:["只看名次，用排行","批量维护记录，用基础表格"],rules:[["合计覆盖全部筛选结果","避免误当本页小计"],["占比旁保留数字","方便核对相近的比例"],["走势放在同一行","不用跳到另一张图找对象"]]};function Q(){return e.jsx(n,{guide:f})}export{Q as Page};
