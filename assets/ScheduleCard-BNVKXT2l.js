import{r as m,j as e}from"./Story-DSuaXLQp.js";import{ScenePage as p}from"./ScenePage-Bv4fkPV4.js";import{S as d}from"./WorkbenchExamples-B12BhsKf.js";import{S as a}from"./data-Dn8AhL1C.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./WorkbenchCard-Dxl0ZBkX.js";import"./MetricCard-Cym4JHCy.js";import"./index-CsQ0V_01.js";import"./Sparkline-CH5-_nwq.js";import"./ChartCard-CDIjPtl1.js";import"./index-z4O74vO7.js";import"./index-s34Q39AQ.js";import"./TodoList-Dv4dpAa0.js";import"./ListView-RheSpmqW.js";import"./OverflowTip-BU2K9Anq.js";import"./index-5q0QLq78.js";import"./index.es-BS8qIsF-.js";import"./index-Dq5QBmbp.js";import"./index-DEIxruv6.js";import"./WelcomeBar-CmpCa7dY.js";import"./ShortcutGrid-DKAnBIRv.js";import"./index-DzmlCXiB.js";import"./NoticeCard-D9BHQ_fQ.js";import"./RankList-BPSNN2I2.js";import"./TrendChart-CBsxub8_.js";import"./ChartLegend-CdR2reN5.js";import"./useSeriesOrder-MimJaaU5.js";import"./BarChart-Y1kCRDyJ.js";import"./DonutChart-Cqk7PlB6.js";import"./index-DmEhQAEG.js";import"./PersonGroup-BAaZuSbU.js";function i({count:o=0}){const[n,r]=m.useState(["09:00","14:00"].slice(0,o).map((t,s)=>({id:String(s),date:"2026-12-24",start:t,minutes:45,title:s?"需求讨论":"交付评审",place:"会议室",people:["林宁"],type:"会议"})));return e.jsx(a,{today:new Date(2026,11,24),items:n,onAdd:t=>r([...n,t])})}const l=`import { ScheduleCard, type ScheduleItem } from '@ds/business';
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
`,c={title:"日程 ScheduleCard",parts:["ScheduleCard"],scenes:[{name:"个人工作台",note:"放在待办旁，查看任务时能同时核对当天时间安排。",id:"业务组件-工作台--personal-page",find:".ds-wb-card:has(.ds-wb-week)",link:"/pattern/personal-workbench",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{})}),code:l,anatomy:[{find:".ds-wb-week-head",name:"月份",need:"必有",note:"提供日期背景"},{find:".ds-wb-week",name:"一周日期",need:"必有",note:"切换当天安排"},{find:".ds-wb-state",name:"空提示",need:"自动",note:"当前日期没有日程时显示"}],states:[{title:"当天有安排",note:"切换日期查看不同安排。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(d,{})})},{title:"单场会议",note:"上午会议显示开始时间和地点。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{count:1})})},{title:"连续安排",note:"同日有多项时按时间对照。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{count:2})})}],fit:["一周内切换日期","在工作台快速添加会议"],unfit:["跨月总览，用日历","按状态处理事项，用待办"],rules:[["今天与选中日期分别标识","避免误读日期"],["同日按开始时间排序","便于安排先后"],["类型保留文字","颜色不能替代说明"]]};function _(){return e.jsx(p,{guide:c})}export{_ as Page};
