import{r as n,j as e}from"./Story-qSltfjsK.js";import{ScenePage as d}from"./ScenePage-DhLaKE0P.js";import{D as t}from"./DonutChart-l-hjHYa1.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./ChartCard-B8NUHaw0.js";import"./WorkbenchCard-Dwnp5M0j.js";import"./useSeriesOrder-CqvNBXmk.js";function r({failed:s=!1}){const[a,o]=n.useState(s),i=[{category:"研发",series:"完成",value:18},{category:"设计",series:"完成",value:12},{category:"产品",series:"完成",value:15}];return e.jsx(t,{state:a?"error":"ready",onRetry:()=>o(!1),title:"部门构成",data:i})}const m=`import { useState } from 'react';
import { DonutChart } from '@ds/business';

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
    <DonutChart
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      title="部门构成"
      data={data}
    />
  );
}
`,l={title:"环图 DonutChart",parts:["DonutChart"],scenes:[{name:"数据概览",note:"放在总量旁拆解来源，圆心总数与分类占比可以同时阅读。",id:"业务组件-数据概览--overview-page",find:".ds-wb-card:has(.ds-chart-donut)",link:"/pattern/dashboard",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{})}),code:m,anatomy:[{find:".ds-chart-donut",name:"圆环",need:"自动",note:"扇区表示占比"},{find:".ds-chart-total",name:"总量",need:"自动",note:"汇总各分类"},{find:".ds-chart-donut-legend",name:"分类明细",need:"自动",note:"对照名称和数值"}],states:[{title:"加载中",note:"等待数据时不显示总数。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{title:"部门构成",data:[],state:"loading"})})},{title:"暂无数据",note:"无数据时不绘制扇区。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{title:"部门构成",data:[],state:"empty"})})},{title:"加载失败",note:"卡片内展示失败提示。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{failed:!0})})}],fit:["比较少量类别的比例","需要同时看总量与分项"],unfit:["数量相近，用柱图","时间变化，用趋势图"],rules:[["类别过多合并为其他","避免细小扇区"],["圆心显示总量","给比例提供基数"],["图例保留具体数值","不必估算角度"]]};function R(){return e.jsx(d,{guide:l})}export{R as Page};
