import{r as m,j as e}from"./Story-BymA7jlQ.js";import{ScenePage as p}from"./ScenePage-DuDLJHcD.js";import{S as d}from"./WorkbenchExamples-BFEZZ7Cp.js";import{S as a}from"./data-Dy7sW2sD.js";import"./props-DeTBMa4e.js";import"./Article-CwMEcFAh.js";import"./document-xXZT4U1X.js";import"./button-BITHnOEL.js";import"./Probe-_bh6GtAM.js";import"./DocPage-_tAZtUkF.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-Bn2ZVd09.js";import"./WorkbenchCard-DasJ9j5T.js";import"./MetricCard-iO7g4Gpa.js";import"./index-Ba2a3Vmy.js";import"./Sparkline-axJQwHh0.js";import"./ChartCard-CfkpdQzU.js";import"./index-CULfPC37.js";import"./index-DRLCjbyz.js";import"./TodoList-KfizZL1s.js";import"./ListView-CpDtFOHo.js";import"./OverflowTip-CNHx2Lmb.js";import"./index-BUVKOyEB.js";import"./index.es-BS8qIsF-.js";import"./index-C0qK5ob3.js";import"./index-B7Mut7OZ.js";import"./WelcomeBar-CkFt0ERW.js";import"./ShortcutGrid-CUHqA_cR.js";import"./confirm-VQ7HDEvE.js";import"./index-C5FwdY8w.js";import"./NoticeCard-BYQZadKo.js";import"./RankList-Br6MQbuW.js";import"./TrendChart-Dg57tAUE.js";import"./ChartLegend-CsULQTVX.js";import"./useSeriesOrder-v3-3pJO_.js";import"./BarChart-BAQ_UVb7.js";import"./DonutChart-CTim1Jsw.js";import"./index-D_2JDeRy.js";import"./PersonGroup-Cx8Q6kOv.js";function i({count:o=0}){const[n,r]=m.useState(["09:00","14:00"].slice(0,o).map((t,s)=>({id:String(s),date:"2026-12-24",start:t,minutes:45,title:s?"需求讨论":"交付评审",place:"会议室",people:["林宁"],type:"会议"})));return e.jsx(a,{today:new Date(2026,11,24),items:n,onAdd:t=>r([...n,t])})}const l=`import { ScheduleCard, type ScheduleItem } from '@ds/business';
import { useState } from 'react';
export default function Example({ count = 0 }) {
  const [items, setItems] = useState<ScheduleItem[]>(
    ['09:00', '14:00'].slice(0, count).map((start, i) => ({
      id: String(i),
      date: '2026-12-24',
      start,
      minutes: 45,
      title: i ? '需求讨论' : '交付评审',
      place: '会议室',
      people: ['林宁'],
      type: '会议',
    })),
  );
  return (
    <ScheduleCard
      today={new Date(2026, 11, 24)}
      items={items}
      onAdd={(item) => setItems([...items, item])}
    />
  );
}
`,c={title:"日程 ScheduleCard",parts:["ScheduleCard"],scenes:[{name:"个人工作台",note:"放在待办旁，查看任务时能同时核对当天时间安排。",id:"业务组件-工作台--personal-page",find:".ds-wb-card:has(.ds-wb-week)",link:"/pattern/personal-workbench",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{})}),code:l,anatomy:[{find:".ds-wb-week-head",name:"月份",need:"必有",note:"提供日期背景"},{find:".ds-wb-week",name:"一周日期",need:"必有",note:"切换当天安排"},{find:".ds-wb-state",name:"空提示",need:"自动",note:"当前日期没有日程时显示"}],states:[{title:"当天有安排",note:"切换日期查看不同安排。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(d,{})})},{title:"单场会议",note:"上午会议显示开始时间和地点。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{count:1})})},{title:"连续安排",note:"同日有多项时按时间对照。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{count:2})})}],fit:["一周内切换日期","在工作台快速添加会议"],unfit:["跨月总览，用日历","按状态处理事项，用待办"],rules:[["今天与选中日期分别标识","避免误读日期"],["同日按开始时间排序","便于安排先后"],["类型保留文字","颜色不能替代说明"]]};function $(){return e.jsx(p,{guide:c})}export{$ as Page};
