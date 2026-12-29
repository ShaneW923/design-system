import{r as o,j as e,P as s,Q as d,B as m,M as c}from"./Story-qSltfjsK.js";import{T as l}from"./TableExamples-DvuXDlGQ.js";import{ScenePage as p}from"./ScenePage-DhLaKE0P.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";function t({back:a=!1}){const[n,r]=o.useState(2);return e.jsx(s,{title:"项目管理",onBack:a?()=>{c.info("返回项目列表")}:void 0,primaryAction:e.jsx(m,{type:"primary",onClick:()=>r(i=>i+1),children:"添加项目"}),children:e.jsxs(d,{children:["当前共 ",n," 个项目"]})})}const u=`import { PageContainer, TableCard } from '@ds/business';
import { Button, Message } from '@ds/react-arco';
import { useState } from 'react';
export default function Example({ back = false }) {
  const [count, add] = useState(2);
  return (
    <PageContainer
      title="项目管理"
      onBack={
        back
          ? () => {
              Message.info('返回项目列表');
            }
          : undefined
      }
      primaryAction={
        <Button
          type="primary"
          onClick={() => add((n) => n + 1)}
        >
          添加项目
        </Button>
      }
    >
      <TableCard>当前共 {count} 个项目</TableCard>
    </PageContainer>
  );
}
`,f={title:"页面容器 PageContainer",parts:["PageContainer","TableCard"],scenes:[{name:"基础表格",note:"在表格和筛选区外统一留边，标题和新建入口始终位于内容之前。",id:"业务组件-表格-基础表格--default",find:"#root>div",link:"/pattern/basic-table",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})}),code:u,anatomy:[{find:".ds-text-title-large",name:"页名",need:"必有",note:"标明数据范围"},{find:".arco-card",name:"内容卡片",need:"可选",note:"集中放置同一组信息"}],states:[{title:"放表格",note:"工具栏紧贴它控制的表格。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(l,{})})},{title:"返回上级",note:"返回箭头和标题并排，点箭头可看到返回提示。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{back:!0})})}],fit:["列表需要统一页头","多张卡片共享页面动作"],unfit:["多模块导航，用整体外壳","局部摘要，用工作台卡片"],rules:[["标题旁只放一个主要按钮","突出下一步"],["次要动作与更多入口分开","常用操作不用展开"],["标题放在卡片外","明确动作属于整个页面"]]};function S(){return e.jsx(p,{guide:f})}export{S as Page};
