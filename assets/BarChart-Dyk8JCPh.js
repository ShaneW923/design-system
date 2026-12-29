import{r as n,j as e}from"./Story-qSltfjsK.js";import{ScenePage as d}from"./ScenePage-DhLaKE0P.js";import{B as s}from"./BarChart-8EUGTbWl.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./ChartCard-B8NUHaw0.js";import"./WorkbenchCard-Dwnp5M0j.js";import"./ChartLegend-BVcIWCfh.js";import"./useSeriesOrder-CqvNBXmk.js";function a({failed:t=!1}){const[r,i]=n.useState(t),o=[{category:"研发",series:"完成",value:18},{category:"设计",series:"完成",value:12},{category:"产品",series:"完成",value:15}];return e.jsx(s,{state:r?"error":"ready",onRetry:()=>i(!1),title:"本周完成任务",data:o})}const l=`import { useState } from 'react';
import { BarChart } from '@ds/business';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const data = [
    {
      category: '研发',
      series: '完成',
      value: 18,
    },
    {
      category: '设计',
      series: '完成',
      value: 12,
    },
    {
      category: '产品',
      series: '完成',
      value: 15,
    },
  ];

  return (
    <BarChart
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      title="本周完成任务"
      data={data}
    />
  );
}
`,m={title:"柱图 BarChart",parts:["BarChart"],scenes:[{name:"团队工作台",note:"在团队工作台并排比较类别数量，以柱长判断差距。",id:"业务组件-工作台--team-page",find:".ds-wb-card:has(.ds-chart-legend)",link:"/pattern/team-workbench",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{})}),code:l,anatomy:[{find:".ds-chart-summary",name:"摘要",need:"必有",note:"概括数据内容"},{find:".ds-chart-canvas",name:"绘图区",need:"自动",note:"用柱长表达数量"},{find:".ds-wb-card-head button",name:"数据表",need:"必有",note:"可逐项核对"}],states:[{title:"堆叠",note:"同时看总量和构成，系列不超过五个。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{stacked:!0,title:"各部门任务状态",data:["研发","设计","产品"].flatMap((t,r)=>[{category:t,series:"已完成",value:[18,12,15][r]},{category:t,series:"进行中",value:[9,6,4][r]},{category:t,series:"未开始",value:[5,3,7][r]}])})})},{title:"横向比较",note:"长名称放在横向柱左侧。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{horizontal:!0,title:"部门完成任务",data:[{category:"研发",series:"完成",value:18},{category:"设计",series:"完成",value:12},{category:"产品",series:"完成",value:15}]})})},{title:"加载中",note:"等待期间保留位置。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{title:"完成任务",data:[],state:"loading"})})},{title:"暂无数据",note:"无分类数据时不画空柱。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{title:"完成任务",data:[],state:"empty"})})},{title:"加载失败",note:"失败时说明图表未能读取。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{failed:!0})})}],fit:["分类间比较数量","长名称需要横向排列"],unfit:["连续变化，用趋势图","部分占整体，用环图"],rules:[["长名称用横向柱","给标签留空间"],["堆叠系列不超过五个","减少颜色辨认负担"],["保留数值表","精确比较相近的柱高"]]};function R(){return e.jsx(d,{guide:m})}export{R as Page};
