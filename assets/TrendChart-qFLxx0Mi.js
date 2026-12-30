import{r as n,j as e}from"./Story-0KeztqQK.js";import{ScenePage as d}from"./ScenePage-OSU9KGrB.js";import{T as s}from"./TrendChart-Bz1XUM6G.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./ChartCard-B3qRbK6S.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./index-BigMI-x9.js";import"./ChartLegend-4IQT8zz1.js";import"./useSeriesOrder-feT6Bkov.js";function a({failed:t=!1}){const[r,i]=n.useState(t),o=[{category:"第一周",series:"完成",value:18},{category:"第二周",series:"完成",value:12},{category:"第三周",series:"完成",value:15}];return e.jsx(s,{state:r?"error":"ready",onRetry:()=>i(!1),title:"每周完成量",data:o})}const m=`import { useState } from 'react';
import { TrendChart } from '@ds/business';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const data = [
    {
      category: '第一周',
      series: '完成',
      value: 18,
    },
    {
      category: '第二周',
      series: '完成',
      value: 12,
    },
    {
      category: '第三周',
      series: '完成',
      value: 15,
    },
  ];

  return (
    <TrendChart
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      title="每周完成量"
      data={data}
    />
  );
}
`,l={title:"趋势图 TrendChart",parts:["TrendChart"],scenes:[{name:"个人工作台",note:"放在待办下方，处理眼前事项后还能查看一段时间内的任务变化。",id:"业务组件-工作台--personal-page",find:".ds-wb-card:has(.ds-chart-summary)",link:"/pattern/personal-workbench",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{})}),code:m,anatomy:[{find:".ds-wb-card-heading",name:"标题",need:"可选",note:"标出统计主题"},{find:".ds-chart-summary",name:"摘要",need:"必有",note:"给出最高和最低数值"},{find:".ds-chart-canvas",name:"折线",need:"自动",note:"按时间连接各点"},{find:".ds-wb-card-head button",name:"查看数据",need:"必有",note:"用同一批数据切换到表格"}],states:[{title:"和上期对比",note:"本期用实线、上期用虚线，不看颜色也能分清。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{title:"每周完成量",comparisonSeries:"上期",data:["第一周","第二周","第三周","第四周"].flatMap((t,r)=>[{category:t,series:"本期",value:[18,12,15,21][r]},{category:t,series:"上期",value:[14,15,11,16][r]}])})})},{title:"加载中",note:"等待时保留标题和绘图位置。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{title:"每周完成量",data:[],state:"loading"})})},{title:"暂无数据",note:"没有采样点时显示空提示。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{title:"每周完成量",data:[],state:"empty"})})},{title:"加载失败",note:"读取失败时不画一条虚假的零线。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{failed:!0})})}],fit:["观察随时间变化的数量","对照两个时期的走势"],unfit:["离散类别对比，用柱图","只看当前值，用指标卡"],rules:[["时间由早到晚排列","便于识别转折"],["对照系列改用虚线","无需只凭颜色辨认"],["保留查看数据入口","可核对每个时间点"]]};function A(){return e.jsx(d,{guide:l})}export{A as Page};
