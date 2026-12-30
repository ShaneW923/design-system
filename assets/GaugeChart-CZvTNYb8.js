import{r as n,j as e}from"./Story-0KeztqQK.js";import{ScenePage as o}from"./ScenePage-OSU9KGrB.js";import{G as i}from"./GaugeChart-CmeD9q2a.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./ChartCard-B3qRbK6S.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./index-BigMI-x9.js";function t({initial:r="ready"}){const[s,a]=n.useState(r);return e.jsx(i,{title:"季度目标",state:s,onRetry:()=>a("ready"),value:86,target:100})}const d=`import { GaugeChart } from '@ds/business';
import { useState } from 'react';

export default function Example({
  initial = 'ready',
}: {
  initial?: 'ready' | 'loading' | 'empty' | 'error';
}) {
  const [state, setState] = useState(initial);

  return (
    <GaugeChart
      title="季度目标"
      state={state}
      onRetry={() => setState('ready')}
      value={86}
      target={100}
    />
  );
}
`,m={title:"仪表图 GaugeChart",parts:["GaugeChart"],scenes:[{name:"数据概览",note:"放在目标区域，直接对照本期完成数与计划值。",id:"业务组件-数据概览--overview-page",find:".ds-wb-card:has(.ds-dashboard-gauge)",link:"/pattern/dashboard",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})}),code:d,anatomy:[{find:".ds-dashboard-gauge",name:"半圆刻度",need:"自动",note:"弧长对应完成比例"},{find:".ds-dashboard-gauge-value",name:"进度值",need:"自动",note:"突出当前完成度"},{find:".ds-chart-summary",name:"摘要",need:"必有",note:"说明实际和目标"}],states:[{title:"达标",note:"完成量与目标相等，弧线填满。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{title:"季度目标",value:100,target:100})})},{title:"尚未开始",note:"已有目标但完成量为零。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{title:"季度目标",value:0,target:100})})},{title:"加载中",note:"等待目标数据时保留卡片。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{initial:"loading"})})},{title:"暂无数据",note:"没有记录时显示空提示。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{initial:"empty"})})},{title:"加载失败",note:"点重试恢复目标进度。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{initial:"error"})})}],fit:["追踪单一目标","需要强调距达标还有多少"],unfit:["多个团队比较，用柱图","历史进展，用趋势图"],rules:[["给出实际值与目标","解释比例的分母"],["半圆只表达一个目标","避免多重刻度混淆"],["区分零值和无数据","尚未开始也有明确进度"]]};function q(){return e.jsx(o,{guide:m})}export{q as Page};
