import{r as m,j as e}from"./Story-qSltfjsK.js";import{ScenePage as p}from"./ScenePage-DhLaKE0P.js";import{S as d}from"./WorkbenchExamples-Djkb6Nno.js";import{S as a}from"./data-B3i8vHOF.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./WorkbenchCard-Dwnp5M0j.js";import"./MetricCard-BQ2xXrls.js";import"./index-BB-YISdi.js";import"./Sparkline-DeMJdcYd.js";import"./ChartCard-B8NUHaw0.js";import"./index-BzB7Frsr.js";import"./index-Bnekka9O.js";import"./TodoList-B7aPYAdg.js";import"./ListView-ttcnAlaW.js";import"./OverflowTip-B4_zMOve.js";import"./index-jPfjKNX_.js";import"./index.es-BS8qIsF-.js";import"./index-6jVi_Mj0.js";import"./index-ksDAeVHb.js";import"./WelcomeBar-DXxIxNxX.js";import"./ShortcutGrid-B2uS8RcC.js";import"./index-CcLKug2y.js";import"./NoticeCard-2JO89cpW.js";import"./RankList-CILz22-R.js";import"./TrendChart-8hqKq7zP.js";import"./ChartLegend-BVcIWCfh.js";import"./useSeriesOrder-CqvNBXmk.js";import"./BarChart-8EUGTbWl.js";import"./DonutChart-l-hjHYa1.js";import"./index-yxwEMsJi.js";import"./PersonGroup-kNHIA_MO.js";function i({count:s=0}){const[n,r]=m.useState(["09:00","14:00"].slice(0,s).map((t,o)=>({id:String(o),date:"2026-12-24",start:t,minutes:45,title:o?"需求讨论":"交付评审",place:"会议室",people:["林宁"],type:"会议"})));return e.jsx(a,{today:new Date(2026,11,24),items:n,onAdd:t=>r([...n,t])})}const l=`import { ScheduleCard, type ScheduleItem } from '@ds/business';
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
`,c={title:"日程 ScheduleCard",parts:["ScheduleCard"],scenes:[{name:"个人工作台",note:"放在待办旁，查看任务时能同时核对当天时间安排。",id:"业务组件-工作台--personal-page",find:".ds-wb-card:has(.ds-wb-week)",link:"/pattern/personal-workbench",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{})}),code:l,anatomy:[{find:".ds-wb-week-head",name:"月份",need:"必有",note:"提供日期背景"},{find:".ds-wb-week",name:"一周日期",need:"必有",note:"切换当天安排"},{find:".ds-wb-state",name:"空提示",need:"自动",note:"当前日期没有日程时显示"}],states:[{title:"当天有安排",note:"切换日期查看不同安排。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(d,{})})},{title:"单场会议",note:"上午会议显示开始时间和地点。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{count:1})})},{title:"连续安排",note:"同日有多项时按时间对照。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{count:2})})}],fit:["一周内切换日期","在工作台快速添加会议"],unfit:["跨月总览，用日历","按状态处理事项，用待办"],rules:[["今天与选中日期分别标识","避免误读日期"],["同日按开始时间排序","便于安排先后"],["类型保留文字","颜色不能替代说明"]]};function ee(){return e.jsx(p,{guide:c})}export{ee as Page};
