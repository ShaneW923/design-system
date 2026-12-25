import{r as s,j as t}from"./Story-BExv71Oe.js";import{ScenePage as n}from"./ScenePage-WO_16eDY.js";import{C as m}from"./WorkbenchExamples-CZxJg4-0.js";import{W as a}from"./WorkbenchCard-PQEOqEEj.js";import"./props-DeTBMa4e.js";import"./Article-JelCrgqs.js";import"./document-lwFbIF42.js";import"./button-Cq1_jFoO.js";import"./Probe-DMr1nGbp.js";import"./DocPage-Bewg8pOg.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-gl2AR4Kr.js";import"./MetricCard-BugLqOiO.js";import"./index-TScQO_HD.js";import"./Sparkline-ByLieGUL.js";import"./ChartCard-BxS2U2sX.js";import"./index-DQNcKsXQ.js";import"./index-tw96ehRc.js";import"./data-Da_Q30Su.js";import"./confirm-DFr4QxH6.js";import"./PersonGroup-3HV8LFY7.js";import"./TodoList-D2CY5M4g.js";import"./ListView-AwWaAMYX.js";import"./OverflowTip-GNXh_4p5.js";import"./index-C9mOtDw_.js";import"./index.es-BS8qIsF-.js";import"./index-iwIWMBo6.js";import"./index-Doi3oi7I.js";import"./WelcomeBar-Bs6Q2KGU.js";import"./ShortcutGrid-DowOaBB6.js";import"./index-BTDW_HMa.js";import"./NoticeCard-DQYTAOGB.js";import"./RankList-BpYAdIlO.js";import"./TrendChart-ersdzFei.js";import"./ChartLegend-CjZK9olv.js";import"./useSeriesOrder-B0RTunfg.js";import"./BarChart-BABJaoAr.js";import"./DonutChart-D8yzbrSR.js";import"./index-CJarYrt1.js";function e({initial:r="ready"}){const[i,o]=s.useState(r);return t.jsxs(a,{title:"本周安排",subtitle:"产品设计组",state:i,emptyText:"今日暂无安排",onRetry:()=>o("ready"),children:[t.jsx("strong",{children:"周四 14:00"}),t.jsx("p",{children:"产品方案评审 · 第二会议室"})]})}const p=`import {
  WorkbenchCard,
  type WorkbenchState,
} from '@ds/business';
import { useState } from 'react';
export default function Example({
  initial = 'ready',
}: {
  initial?: WorkbenchState;
}) {
  const [state, set] = useState(initial);
  return (
    <WorkbenchCard
      title="本周安排"
      subtitle="产品设计组"
      state={state}
      emptyText="今日暂无安排"
      onRetry={() => set('ready')}
    >
      <strong>周四 14:00</strong>
      <p>产品方案评审 · 第二会议室</p>
    </WorkbenchCard>
  );
}
`,d={title:"工作台卡片 WorkbenchCard",parts:["WorkbenchCard","WorkbenchGrid"],scenes:[{name:"个人工作台",note:"待办和日程各占一张卡，单个数据源失败时能看清受影响的范围。",id:"业务组件-工作台--personal-page",find:".ds-wb-card:has(.ds-wb-todos)",link:"/pattern/personal-workbench",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{})}),code:p,anatomy:[{find:".ds-wb-card-heading",name:"标题",need:"可选",note:"说明信息范围"},{find:".ds-wb-card-body",name:"内容",need:"必有",note:"随加载结果变化"}],states:[{title:"四种数据状态",note:"正常、加载中、空和失败，标题始终保留。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(m,{})})},{title:"当日无安排",note:"没有安排时展示当天的空提示。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{initial:"empty"})})},{title:"单卡重试",note:"点重试，只恢复这张安排卡。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{initial:"error"})})}],fit:["工作台汇集多个数据源","需要单独刷新一块信息"],unfit:["整页留边，用页面容器","专门绘图，用图表卡片"],rules:[["标题保留在内容外","加载时仍可辨认模块"],["错误限制在当前卡","其他任务可继续"],["更多入口靠近标题","便于查看完整列表"]]};function Z(){return t.jsx(n,{guide:d})}export{Z as Page};
