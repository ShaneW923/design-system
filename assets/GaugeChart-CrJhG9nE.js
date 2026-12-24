import{r as n,j as e}from"./Story-DSuaXLQp.js";import{ScenePage as d}from"./ScenePage-Bv4fkPV4.js";import{G as i}from"./GaugeChart-CDoymmCb.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./ChartCard-CDIjPtl1.js";import"./WorkbenchCard-Dxl0ZBkX.js";function t({initial:s="ready"}){const[a,r]=n.useState(s);return e.jsx(i,{title:"季度目标",state:a,onRetry:()=>r("ready"),value:86,target:100})}const o=`import { GaugeChart } from '@ds/business';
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
`,l={title:"仪表图 GaugeChart",parts:["GaugeChart"],scenes:[{name:"数据概览",note:"放在目标区域，直接对照本期完成数与计划值。",id:"业务组件-数据概览--overview-page",find:".ds-wb-card:has(.ds-dashboard-gauge)",link:"/pattern/dashboard",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})}),code:o,anatomy:[{find:".ds-dashboard-gauge",name:"半圆刻度",need:"自动",note:"弧长对应完成比例"},{find:".ds-dashboard-gauge-value",name:"进度值",need:"自动",note:"突出当前完成度"},{find:".ds-chart-summary",name:"摘要",need:"必有",note:"说明实际和目标"}],states:[{title:"达标",note:"完成量与目标相等，弧线填满。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{title:"季度目标",value:100,target:100})})},{title:"尚未开始",note:"已有目标但完成量为零。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{title:"季度目标",value:0,target:100})})},{title:"加载中",note:"等待目标数据时保留卡片。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{initial:"loading"})})},{title:"暂无数据",note:"没有记录时显示空提示。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{initial:"empty"})})},{title:"加载失败",note:"点重试恢复目标进度。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{initial:"error"})})}],fit:["追踪单一目标","需要强调距达标还有多少"],unfit:["多个团队比较，用柱图","历史进展，用趋势图"],rules:[["给出实际值与目标","解释比例的分母"],["半圆只表达一个目标","避免多重刻度混淆"],["区分零值和无数据","尚未开始也有明确进度"]]};function G(){return e.jsx(d,{guide:l})}export{G as Page};
