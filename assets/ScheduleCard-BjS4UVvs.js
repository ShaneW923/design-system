import{r as s,j as t}from"./Story-0KeztqQK.js";import{ScenePage as n}from"./ScenePage-OSU9KGrB.js";import{S as d}from"./WorkbenchExamples-u3ugZk5o.js";import{S as a}from"./data-BxHi4Ddn.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./Person-CdNs1e9P.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./index-BigMI-x9.js";import"./index-CK35PzkS.js";import"./index-Br80g08Q.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./MetricCard-CofDqIHL.js";import"./index-3hECcU6e.js";import"./Sparkline-CO7mOFJ8.js";import"./ChartCard-B3qRbK6S.js";import"./index-BO_aXZLz.js";import"./index-DZ1eyC1d.js";import"./index-DAg5fBB5.js";import"./TodoList-YWP87svz.js";import"./ListView-DZNAqwNB.js";import"./OverflowTip-E1boOJAE.js";import"./index-C4wOwn1d.js";import"./index.es-BS8qIsF-.js";import"./index-Cdwk910x.js";import"./index-DLWFLj4q.js";import"./WelcomeBar-CW54z-Bx.js";import"./ShortcutGrid-Dw-1s-ln.js";import"./confirm-BBOQE3fL.js";import"./index-NBUwBGqp.js";import"./index-CzhI0Dw3.js";import"./NoticeCard-BNd5Ari0.js";import"./RankList-Cy5vzUBe.js";import"./TrendChart-Bz1XUM6G.js";import"./ChartLegend-4IQT8zz1.js";import"./useSeriesOrder-feT6Bkov.js";import"./BarChart-BxGdfeDd.js";import"./DonutChart-CoohOCN5.js";import"./index-la3X4mTf.js";import"./PersonGroup-BoeC6_AG.js";import"./index-CC0Nj8Ey.js";import"./index-harkFgqA.js";import"./row-zexRycOa.js";function i({count:m=0}){const[r,p]=s.useState(["09:00","14:00"].slice(0,m).map((e,o)=>({id:String(o),date:"2026-12-24",start:e,minutes:45,title:o?"需求讨论":"交付评审",place:"会议室",people:["林宁"],type:"会议"})));return t.jsx(a,{currentUser:"林宁",today:new Date(2026,11,24),items:r,onAdd:e=>p([...r,e])})}const c=`import { ScheduleCard, type ScheduleItem } from '@ds/business';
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
      currentUser="林宁"
      today={new Date(2026, 11, 24)}
      items={items}
      onAdd={(item) => setItems([...items, item])}
    />
  );
}
`,l={title:"日程 ScheduleCard",parts:["ScheduleCard"],scenes:[{name:"个人工作台",note:"放在待办旁，查看任务时能同时核对当天时间安排。",id:"业务组件-工作台--personal-page",find:".ds-wb-card:has(.ds-wb-week)",link:"/pattern/personal-workbench",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(i,{})}),code:c,anatomy:[{find:".ds-wb-week-head",name:"月份",need:"必有",note:"提供日期背景"},{find:".ds-wb-week",name:"一周日期",need:"必有",note:"切换当天安排"},{find:".ds-wb-state",name:"空提示",need:"自动",note:"当前日期没有日程时显示"}],states:[{title:"当天有安排",note:"切换日期查看不同安排。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(d,{})})},{title:"单场会议",note:"上午会议显示开始时间和地点。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(i,{count:1})})},{title:"连续安排",note:"同日有多项时按时间对照。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(i,{count:2})})}],fit:["一周内切换日期","在工作台快速添加会议"],unfit:["跨月总览，用日历","按状态处理事项，用待办"],rules:[["今天与选中日期分别标识","避免误读日期"],["同日按开始时间排序","便于安排先后"],["类型保留文字","颜色不能替代说明"]]};function Rt(){return t.jsx(n,{guide:l})}export{Rt as Page};
