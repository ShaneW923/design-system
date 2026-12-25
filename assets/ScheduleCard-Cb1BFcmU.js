import{r as m,j as e}from"./Story-BExv71Oe.js";import{ScenePage as p}from"./ScenePage-WO_16eDY.js";import{S as d}from"./WorkbenchExamples-CZxJg4-0.js";import{S as a}from"./data-Da_Q30Su.js";import"./props-DeTBMa4e.js";import"./Article-JelCrgqs.js";import"./document-lwFbIF42.js";import"./button-Cq1_jFoO.js";import"./Probe-DMr1nGbp.js";import"./DocPage-Bewg8pOg.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-gl2AR4Kr.js";import"./WorkbenchCard-PQEOqEEj.js";import"./MetricCard-BugLqOiO.js";import"./index-TScQO_HD.js";import"./Sparkline-ByLieGUL.js";import"./ChartCard-BxS2U2sX.js";import"./index-DQNcKsXQ.js";import"./index-tw96ehRc.js";import"./TodoList-D2CY5M4g.js";import"./ListView-AwWaAMYX.js";import"./OverflowTip-GNXh_4p5.js";import"./index-C9mOtDw_.js";import"./index.es-BS8qIsF-.js";import"./index-iwIWMBo6.js";import"./index-Doi3oi7I.js";import"./WelcomeBar-Bs6Q2KGU.js";import"./ShortcutGrid-DowOaBB6.js";import"./confirm-DFr4QxH6.js";import"./index-BTDW_HMa.js";import"./NoticeCard-DQYTAOGB.js";import"./RankList-BpYAdIlO.js";import"./TrendChart-ersdzFei.js";import"./ChartLegend-CjZK9olv.js";import"./useSeriesOrder-B0RTunfg.js";import"./BarChart-BABJaoAr.js";import"./DonutChart-D8yzbrSR.js";import"./index-CJarYrt1.js";import"./PersonGroup-3HV8LFY7.js";function i({count:o=0}){const[n,r]=m.useState(["09:00","14:00"].slice(0,o).map((t,s)=>({id:String(s),date:"2026-12-24",start:t,minutes:45,title:s?"需求讨论":"交付评审",place:"会议室",people:["林宁"],type:"会议"})));return e.jsx(a,{today:new Date(2026,11,24),items:n,onAdd:t=>r([...n,t])})}const l=`import { ScheduleCard, type ScheduleItem } from '@ds/business';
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
