import{r as u,j as t}from"./Story-0KeztqQK.js";import{ScenePage as f}from"./ScenePage-OSU9KGrB.js";import{H as e}from"./HeatmapChart-Bf-HDNXR.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./ChartCard-B3qRbK6S.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./index-BigMI-x9.js";function a({failed:r=!1}){const[s,o]=u.useState(r),i=["周一","周二","周三","周四","周五"],n=[[0,8],[4,10],[12,15],[7,9],[8,14]],d=i.flatMap((m,p)=>["上午","下午"].map((c,l)=>({category:m,series:c,value:n[p][l]})));return t.jsx(e,{state:s?"error":"ready",onRetry:()=>o(!1),title:"活跃时段",data:d})}const h=`import { useState } from 'react';
import { HeatmapChart } from '@ds/business';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const days = ['周一', '周二', '周三', '周四', '周五'];
  const counts = [
    [0, 8],
    [4, 10],
    [12, 15],
    [7, 9],
    [8, 14],
  ];
  const data = days.flatMap((category, i) =>
    ['上午', '下午'].map((series, j) => ({
      category,
      series,
      value: counts[i][j],
    })),
  );
  return (
    <HeatmapChart
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      title="活跃时段"
      data={data}
    />
  );
}
`,x={title:"热力图 HeatmapChart",parts:["HeatmapChart"],scenes:[{name:"数据概览",note:"按日期和时段交叉排列，用颜色深浅找到任务集中时段。",id:"业务组件-数据概览--overview-page",find:".ds-wb-card:has(.ds-dashboard-heat-legend)",link:"/pattern/dashboard",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(a,{})}),code:h,anatomy:[{find:".ds-chart-canvas",name:"色块区",need:"自动",note:"每格对应两个维度的交点"},{find:".ds-dashboard-heat-legend",name:"色阶",need:"自动",note:"标明高低方向"},{find:".ds-wb-card-head button",name:"数据入口",need:"必有",note:"精确核对交点值"}],states:[{title:"加载中",note:"数据返回前不着色。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{title:"活跃时段",data:[],state:"loading"})})},{title:"暂无数据",note:"没有交点数据时显示空提示。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{title:"活跃时段",data:[],state:"empty"})})},{title:"加载失败",note:"读取失败时不显示强度。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(a,{failed:!0})})}],fit:["对照星期和时段","识别密集区域"],unfit:["单维分类，用柱图","单个序列，用趋势图"],rules:[["同图共用连续色阶","深浅含义保持一致"],["保留高低图例","避免误读方向"],["提供数值表","接近的颜色难以精确区分"]]};function G(){return t.jsx(f,{guide:x})}export{G as Page};
