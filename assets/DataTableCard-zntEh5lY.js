import{r as i,j as e,ac as d}from"./Story-DSuaXLQp.js";import{ScenePage as n}from"./ScenePage-Bv4fkPV4.js";import{D as m,C as l}from"./DashboardExamples-PKDmrF27.js";import{b as p,e as r,a as c}from"./DataTableCard-ClxgO5Yl.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./WorkbenchCard-Dxl0ZBkX.js";import"./MetricCard-Cym4JHCy.js";import"./index-CsQ0V_01.js";import"./Sparkline-CH5-_nwq.js";import"./ChartCard-CDIjPtl1.js";import"./index-z4O74vO7.js";import"./index-s34Q39AQ.js";import"./BarChart-Y1kCRDyJ.js";import"./ChartLegend-CdR2reN5.js";import"./useSeriesOrder-MimJaaU5.js";import"./DonutChart-Cqk7PlB6.js";import"./FunnelChart-Ba5kXOTb.js";import"./HeatmapChart-Dr-veJKx.js";import"./GaugeChart-CDoymmCb.js";function h(){const{rows:t}=p(c,"tasks"),[a,s]=i.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(d,{checked:a,onChange:s,children:"只看产品部门"}),e.jsx(r,{title:"完成任务明细",rows:a?t.filter(o=>o.department==="产品"):t})]})}const b=`import { useState } from 'react';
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
`,f={title:"明细表卡片 DataTableCard",parts:["DataTableCard","DashboardCardState"],scenes:[{name:"数据概览",note:"放在图形下方，先发现异常再逐行核对数值和走势。",id:"业务组件-数据概览--overview-page",find:".ds-dashboard-table",link:"/pattern/dashboard",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(h,{})}),code:b,anatomy:[{find:".ds-dashboard-table-head",name:"标题区",need:"必有",note:"标明明细范围"},{find:".ds-dashboard-table-scroll",name:"表格",need:"必有",note:"对齐每一行数据"},{find:".ds-dashboard-share",name:"占比",need:"自动",note:"对照条形与数值"}],states:[{title:"切换统计维度",note:"点「项目」或「成员」，明细和合计一起重新统计。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(m,{})})},{title:"加载、空和失败",note:"对比三种数据反馈。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(l,{})})},{title:"暂无记录",note:"筛选结果为空时保留表格结构。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{rows:[]})})}],fit:["图表下方核对来源","需要同时查看占比和趋势"],unfit:["只看名次，用排行","批量维护记录，用基础表格"],rules:[["合计覆盖全部筛选结果","避免误当本页小计"],["占比旁保留数字","方便核对相近的比例"],["走势放在同一行","不用跳到另一张图找对象"]]};function M(){return e.jsx(n,{guide:f})}export{M as Page};
