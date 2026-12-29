import{r as u,j as e}from"./Story-qSltfjsK.js";import{ScenePage as f}from"./ScenePage-DhLaKE0P.js";import{H as t}from"./HeatmapChart-DuP8GeJc.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./ChartCard-B8NUHaw0.js";import"./WorkbenchCard-Dwnp5M0j.js";function a({failed:r=!1}){const[s,o]=u.useState(r),i=["周一","周二","周三","周四","周五"],n=[[0,8],[4,10],[12,15],[7,9],[8,14]],d=i.flatMap((m,c)=>["上午","下午"].map((l,p)=>({category:m,series:l,value:n[c][p]})));return e.jsx(t,{state:s?"error":"ready",onRetry:()=>o(!1),title:"活跃时段",data:d})}const h=`import { useState } from 'react';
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
`,x={title:"热力图 HeatmapChart",parts:["HeatmapChart"],scenes:[{name:"数据概览",note:"按日期和时段交叉排列，用颜色深浅找到任务集中时段。",id:"业务组件-数据概览--overview-page",find:".ds-wb-card:has(.ds-dashboard-heat-legend)",link:"/pattern/dashboard",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{})}),code:h,anatomy:[{find:".ds-chart-canvas",name:"色块区",need:"自动",note:"每格对应两个维度的交点"},{find:".ds-dashboard-heat-legend",name:"色阶",need:"自动",note:"标明高低方向"},{find:".ds-wb-card-head button",name:"数据入口",need:"必有",note:"精确核对交点值"}],states:[{title:"加载中",note:"数据返回前不着色。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{title:"活跃时段",data:[],state:"loading"})})},{title:"暂无数据",note:"没有交点数据时显示空提示。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{title:"活跃时段",data:[],state:"empty"})})},{title:"加载失败",note:"读取失败时不显示强度。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{failed:!0})})}],fit:["对照星期和时段","识别密集区域"],unfit:["单维分类，用柱图","单个序列，用趋势图"],rules:[["同图共用连续色阶","深浅含义保持一致"],["保留高低图例","避免误读方向"],["提供数值表","接近的颜色难以精确区分"]]};function z(){return e.jsx(f,{guide:x})}export{z as Page};
