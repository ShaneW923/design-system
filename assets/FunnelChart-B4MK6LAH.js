import{r as n,j as e}from"./Story-0KeztqQK.js";import{ScenePage as d}from"./ScenePage-OSU9KGrB.js";import{F as t}from"./FunnelChart-Bib2rByu.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./ChartCard-B3qRbK6S.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./index-BigMI-x9.js";function r({failed:s=!1}){const[a,i]=n.useState(s),o=[{category:"申请",series:"完成",value:18},{category:"通过",series:"完成",value:12},{category:"完成",series:"完成",value:9}];return e.jsx(t,{state:a?"error":"ready",onRetry:()=>i(!1),title:"申请转化",data:o})}const m=`import { useState } from 'react';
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
`,l={title:"漏斗图 FunnelChart",parts:["FunnelChart"],scenes:[{name:"数据概览",note:"沿业务步骤对照每个阶段的人数和流失，放在目标概览之后便于找原因。",id:"业务组件-数据概览--overview-page",find:".ds-wb-card:has(.ds-dashboard-conversion)",link:"/pattern/dashboard",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{})}),code:m,anatomy:[{find:".ds-chart-summary",name:"摘要",need:"必有",note:"说明流程范围"},{find:".ds-chart-canvas",name:"漏斗",need:"自动",note:"按步骤排列"},{find:".ds-dashboard-conversion",name:"步骤明细",need:"自动",note:"列出各步数量和转化"}],states:[{title:"加载中",note:"等待时不显示转化率。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{title:"申请转化",data:[],state:"loading"})})},{title:"暂无数据",note:"没有流程数据时显示空提示。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{title:"申请转化",data:[],state:"empty"})})},{title:"加载失败",note:"加载失败时不推算后续结果。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{failed:!0})})}],fit:["观察固定流程的流失","比较相邻步骤的转化"],unfit:["独立类别，用柱图","单个目标，用仪表图"],rules:[["保持业务顺序","排序会打乱转化路径"],["列出每步数量","避免只看比例"],["标明比较基准","区分逐步转化和整体转化"]]};function z(){return e.jsx(d,{guide:l})}export{z as Page};
