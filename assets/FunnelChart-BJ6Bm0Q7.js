import{r as n,j as e}from"./Story-DSuaXLQp.js";import{ScenePage as d}from"./ScenePage-Bv4fkPV4.js";import{F as t}from"./FunnelChart-Ba5kXOTb.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./ChartCard-CDIjPtl1.js";import"./WorkbenchCard-Dxl0ZBkX.js";function r({failed:s=!1}){const[a,i]=n.useState(s),o=[{category:"申请",series:"完成",value:18},{category:"通过",series:"完成",value:12},{category:"完成",series:"完成",value:9}];return e.jsx(t,{state:a?"error":"ready",onRetry:()=>i(!1),title:"申请转化",data:o})}const l=`import { useState } from 'react';
import { FunnelChart } from '@ds/business';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const data = [
    {
      category: '申请',
      series: '完成',
      value: 18,
    },
    {
      category: '通过',
      series: '完成',
      value: 12,
    },
    {
      category: '完成',
      series: '完成',
      value: 9,
    },
  ];

  return (
    <FunnelChart
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      title="申请转化"
      data={data}
    />
  );
}
`,m={title:"漏斗图 FunnelChart",parts:["FunnelChart"],scenes:[{name:"数据概览",note:"沿业务步骤对照每个阶段的人数和流失，放在目标概览之后便于找原因。",id:"业务组件-数据概览--overview-page",find:".ds-wb-card:has(.ds-dashboard-conversion)",link:"/pattern/dashboard",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{})}),code:l,anatomy:[{find:".ds-chart-summary",name:"摘要",need:"必有",note:"说明流程范围"},{find:".ds-chart-canvas",name:"漏斗",need:"自动",note:"按步骤排列"},{find:".ds-dashboard-conversion",name:"步骤明细",need:"自动",note:"列出各步数量和转化"}],states:[{title:"加载中",note:"等待时不显示转化率。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{title:"申请转化",data:[],state:"loading"})})},{title:"暂无数据",note:"没有流程数据时显示空提示。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{title:"申请转化",data:[],state:"empty"})})},{title:"加载失败",note:"加载失败时不推算后续结果。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{failed:!0})})}],fit:["观察固定流程的流失","比较相邻步骤的转化"],unfit:["独立类别，用柱图","单个目标，用仪表图"],rules:[["保持业务顺序","排序会打乱转化路径"],["列出每步数量","避免只看比例"],["标明比较基准","区分逐步转化和整体转化"]]};function C(){return e.jsx(d,{guide:m})}export{C as Page};
