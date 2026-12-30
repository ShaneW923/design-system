import{r as n,j as t,B as s,M as m}from"./Story-0KeztqQK.js";import{T as d}from"./TableExamples-5kEJwg6a.js";import{ScenePage as p}from"./ScenePage-OSU9KGrB.js";import{P as c}from"./PageContainer-DVdW0D3i.js";import{T as l}from"./TableCard-C7HWHODC.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./QuickFilterBar-CAB6R3_v.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BigMI-x9.js";function e({back:r=!1}){const[o,i]=n.useState(2);return t.jsx(c,{title:"项目管理",onBack:r?()=>{m.info("返回项目列表")}:void 0,primaryAction:t.jsx(s,{type:"primary",onClick:()=>i(a=>a+1),children:"添加项目"}),children:t.jsxs(l,{children:["当前共 ",o," 个项目"]})})}const u=`import { PageContainer, TableCard } from '@ds/business';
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
`,f={title:"页面容器 PageContainer",parts:["PageContainer","TableCard"],scenes:[{name:"基础表格",note:"在表格和筛选区外统一留边，标题和新建入口始终位于内容之前。",id:"业务组件-表格-基础表格--default",find:"#root>div",link:"/pattern/basic-table",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{})}),code:u,anatomy:[{find:".ds-text-title-large",name:"页名",need:"必有",note:"标明数据范围"},{find:".arco-card",name:"内容卡片",need:"可选",note:"集中放置同一组信息"}],states:[{title:"放表格",note:"工具栏紧贴它控制的表格。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(d,{})})},{title:"返回上级",note:"返回箭头和标题并排，点箭头可看到返回提示。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{back:!0})})}],fit:["列表需要统一页头","多张卡片共享页面动作"],unfit:["多模块导航，用整体外壳","局部摘要，用工作台卡片"],rules:[["标题旁只放一个主要按钮","突出下一步"],["次要动作与更多入口分开","常用操作不用展开"],["标题放在卡片外","明确动作属于整个页面"]]};function L(){return t.jsx(p,{guide:f})}export{L as Page};
