import{r as o,j as e}from"./Story-DSuaXLQp.js";import{ScenePage as d}from"./ScenePage-Bv4fkPV4.js";import{T as s}from"./TrendChart-CBsxub8_.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./ChartCard-CDIjPtl1.js";import"./WorkbenchCard-Dxl0ZBkX.js";import"./ChartLegend-CdR2reN5.js";import"./useSeriesOrder-MimJaaU5.js";function a({failed:t=!1}){const[r,i]=o.useState(t),n=[{category:"第一周",series:"完成",value:18},{category:"第二周",series:"完成",value:12},{category:"第三周",series:"完成",value:15}];return e.jsx(s,{state:r?"error":"ready",onRetry:()=>i(!1),title:"每周完成量",data:n})}const l=`import { useState } from 'react';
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
`,m={title:"趋势图 TrendChart",parts:["TrendChart"],scenes:[{name:"个人工作台",note:"放在待办下方，处理眼前事项后还能查看一段时间内的任务变化。",id:"业务组件-工作台--personal-page",find:".ds-wb-card:has(.ds-chart-summary)",link:"/pattern/personal-workbench",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{})}),code:l,anatomy:[{find:".ds-wb-card-heading",name:"标题",need:"可选",note:"标出统计主题"},{find:".ds-chart-summary",name:"摘要",need:"必有",note:"给出最高和最低数值"},{find:".ds-chart-canvas",name:"折线",need:"自动",note:"按时间连接各点"},{find:".ds-wb-card-head button",name:"查看数据",need:"必有",note:"用同一批数据切换到表格"}],states:[{title:"和上期对比",note:"本期用实线、上期用虚线，不看颜色也能分清。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{title:"每周完成量",comparisonSeries:"上期",data:["第一周","第二周","第三周","第四周"].flatMap((t,r)=>[{category:t,series:"本期",value:[18,12,15,21][r]},{category:t,series:"上期",value:[14,15,11,16][r]}])})})},{title:"加载中",note:"等待时保留标题和绘图位置。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{title:"每周完成量",data:[],state:"loading"})})},{title:"暂无数据",note:"没有采样点时显示空提示。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{title:"每周完成量",data:[],state:"empty"})})},{title:"加载失败",note:"读取失败时不画一条虚假的零线。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{failed:!0})})}],fit:["观察随时间变化的数量","对照两个时期的走势"],unfit:["离散类别对比，用柱图","只看当前值，用指标卡"],rules:[["时间由早到晚排列","便于识别转折"],["对照系列改用虚线","无需只凭颜色辨认"],["保留查看数据入口","可核对每个时间点"]]};function S(){return e.jsx(d,{guide:m})}export{S as Page};
