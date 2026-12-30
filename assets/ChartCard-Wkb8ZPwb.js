import{r as l,j as e}from"./Story-0KeztqQK.js";import{ScenePage as u}from"./ScenePage-OSU9KGrB.js";import{C as r}from"./ChartCard-B3qRbK6S.js";import{S as p}from"./Sparkline-CO7mOFJ8.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./index-BigMI-x9.js";function a({failed:s=!1}){const[i,o]=l.useState(s),t=[8,12,18],n=t.map((d,m)=>({category:"第"+(m+1)+"周",series:"累计",value:d}));return e.jsx(r,{state:i?"error":"ready",onRetry:()=>o(!1),data:n,title:"完成进度",summary:"共 "+t[t.length-1]+" 项",children:e.jsx(p,{label:"进度",values:t})})}const c=`import { useState } from 'react';
import { ChartCard, Sparkline } from '@ds/business';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const values = [8, 12, 18];
  const data = values.map((value, i) => ({
    category: '第' + (i + 1) + '周',
    series: '累计',
    value,
  }));
  return (
    <ChartCard
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      data={data}
      title="完成进度"
      summary={'共 ' + values[values.length - 1] + ' 项'}
    >
      <Sparkline label="进度" values={values} />
    </ChartCard>
  );
}
`,h={title:"图表卡片 ChartCard",parts:["ChartCard"],scenes:[{name:"数据概览",note:"在筛选栏下统一放图表、摘要与原始数值，查数据时保留筛选上下文。",id:"业务组件-数据概览--overview-page",find:".ds-wb-card:has(.ds-chart-summary)",link:"/pattern/dashboard",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{})}),code:c,anatomy:[{find:".ds-wb-card-heading",name:"标题",need:"可选",note:"标识统计主题"},{find:".ds-chart-summary",name:"摘要",need:"必有",note:"概述数据范围"},{find:".ds-wb-card-head button",name:"数据入口",need:"必有",note:"图表与表格相互切换"}],states:[{title:"加载中",note:"保留卡片标题等待数据。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{title:"完成进度",data:[],summary:"进度",state:"loading"})})},{title:"暂无数据",note:"没有数据时用空提示。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{title:"完成进度",data:[],summary:"进度",state:"empty"})})},{title:"加载失败",note:"点重试后恢复进度和数据入口。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{failed:!0})})}],fit:["图形需要文字摘要","需要查看精确数据"],unfit:["单一数字，用指标卡","普通内容，用工作台卡片"],rules:[["摘要解释趋势或范围","不依赖图形也能理解"],["表格和图共用数据","避免数值不一致"],["空结果不画趋势","不能把缺失当成零"]]};function G(){return e.jsx(u,{guide:h})}export{G as Page};
