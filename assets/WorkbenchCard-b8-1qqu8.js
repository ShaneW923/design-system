import{r as m,j as t}from"./Story-0KeztqQK.js";import{ScenePage as p}from"./ScenePage-OSU9KGrB.js";import{C as s}from"./WorkbenchExamples-u3ugZk5o.js";import{W as n}from"./WorkbenchCard-RNT2DFo7.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./Person-CdNs1e9P.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./index-BigMI-x9.js";import"./index-CK35PzkS.js";import"./index-Br80g08Q.js";import"./MetricCard-CofDqIHL.js";import"./index-3hECcU6e.js";import"./Sparkline-CO7mOFJ8.js";import"./ChartCard-B3qRbK6S.js";import"./index-BO_aXZLz.js";import"./index-DZ1eyC1d.js";import"./index-DAg5fBB5.js";import"./data-BxHi4Ddn.js";import"./confirm-BBOQE3fL.js";import"./PersonGroup-BoeC6_AG.js";import"./index-CC0Nj8Ey.js";import"./index-harkFgqA.js";import"./row-zexRycOa.js";import"./TodoList-YWP87svz.js";import"./ListView-DZNAqwNB.js";import"./OverflowTip-E1boOJAE.js";import"./index-C4wOwn1d.js";import"./index.es-BS8qIsF-.js";import"./index-Cdwk910x.js";import"./index-DLWFLj4q.js";import"./WelcomeBar-CW54z-Bx.js";import"./ShortcutGrid-Dw-1s-ln.js";import"./index-NBUwBGqp.js";import"./index-CzhI0Dw3.js";import"./NoticeCard-BNd5Ari0.js";import"./RankList-Cy5vzUBe.js";import"./TrendChart-Bz1XUM6G.js";import"./ChartLegend-4IQT8zz1.js";import"./useSeriesOrder-feT6Bkov.js";import"./BarChart-BxGdfeDd.js";import"./DonutChart-CoohOCN5.js";import"./index-la3X4mTf.js";import"./TableCard-C7HWHODC.js";function r({initial:i="ready"}){const[o,e]=m.useState(i);return t.jsxs(n,{title:"本周安排",subtitle:"产品设计组",state:o,emptyText:"今日暂无安排",onRetry:()=>e("ready"),children:[t.jsx("strong",{children:"周四 14:00"}),t.jsx("p",{children:"产品方案评审 · 第二会议室"})]})}const a=`import {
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
`,d={title:"工作台卡片 WorkbenchCard",parts:["WorkbenchCard","WorkbenchGrid"],scenes:[{name:"个人工作台",note:"待办和日程各占一张卡，单个数据源失败时能看清受影响的范围。",id:"业务组件-工作台--personal-page",find:".ds-wb-card:has(.ds-wb-todos)",link:"/pattern/personal-workbench",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(r,{})}),code:a,anatomy:[{find:".ds-wb-card-heading",name:"标题",need:"可选",note:"说明信息范围"},{find:".ds-wb-card-body",name:"内容",need:"必有",note:"随加载结果变化"}],states:[{title:"四种数据状态",note:"正常、加载中、空和失败，标题始终保留。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(s,{})})},{title:"当日无安排",note:"没有安排时展示当天的空提示。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(r,{initial:"empty"})})},{title:"单卡重试",note:"点重试，只恢复这张安排卡。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(r,{initial:"error"})})}],fit:["工作台汇集多个数据源","需要单独刷新一块信息"],unfit:["整页留边，用页面容器","专门绘图，用图表卡片"],rules:[["标题保留在内容外","加载时仍可辨认模块"],["错误限制在当前卡","其他任务可继续"],["更多入口靠近标题","便于查看完整列表"]]};function Tt(){return t.jsx(p,{guide:d})}export{Tt as Page};
