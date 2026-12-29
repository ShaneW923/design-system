import{r as o,j as t}from"./Story-qSltfjsK.js";import{ScenePage as n}from"./ScenePage-DhLaKE0P.js";import{c as m,L as a,a as d,b as l}from"./ListItemExamples-C_hg9kj1.js";import{a as e}from"./ListView-ttcnAlaW.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./CardGrid-DByFlJ9I.js";import"./OverflowTip-B4_zMOve.js";import"./ViewSwitch-CVUzCZaG.js";import"./index-D7MUfqEN.js";import"./index-CcLKug2y.js";import"./ArticleListItem-DQPxPGqu.js";import"./index-T8Xz7Ehk.js";import"./index-Bf2qGQtF.js";import"./index-Bb1rxuqv.js";import"./index-6jVi_Mj0.js";import"./index-DGlSCsoo.js";import"./index-niTcdolH.js";import"./index-BB-YISdi.js";import"./index-DC5Py58K.js";import"./index-jPfjKNX_.js";import"./index.es-BS8qIsF-.js";import"./index-ksDAeVHb.js";function p(){const[i,s]=o.useState(!1),r=()=>s(!i);return t.jsx(e,{onClick:r,title:"设计评审",description:i?"周五前提交本周的调整方案。请附上交付链接和评审结论。":"周五前提交本周的调整方案。",lines:2})}const c=`import { useState } from 'react';
import { ListItem } from '@ds/business';

export default function Example() {
  const [open, change] = useState(false);
  const toggle = () => change(!open);

  return (
    <ListItem
      onClick={toggle}
      title="设计评审"
      description={
        open
          ? '周五前提交本周的调整方案。请附上交付链接和评审结论。'
          : '周五前提交本周的调整方案。'
      }
      lines={2}
    />
  );
}
`;function u(){return t.jsx(m,{title:"交付进度",fields:[{label:"已交付",value:"12 项"}]})}const x={title:"列表项 ListItem",parts:["ListItem","ListView","MediaProvider","CardListItem"],scenes:[{name:"组合列表",note:"放在合同条目内，用标题和摘要识别对象，不必展开整份合同。",id:"业务组件-列表--contract-page",find:".ds-list-item",link:"/pattern/contracts",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(p,{})}),code:c,anatomy:[{find:".ds-list-title",name:"标题",need:"必有",note:"标识这条记录"},{find:".ds-list-description",name:"摘要",need:"可选",note:"放在标题下方补充背景"}],states:[{title:"图片、标签和内容的组合",note:"对照不同大小、配图和附加字段。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(a,{})})},{title:"可勾选",note:"观察选中、不可用和列表反馈。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(d,{})})},{title:"禁用",note:"不可用项保留可读的标题。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{disabled:!0,title:"已归档的评审记录"})})},{title:"长摘要",note:"摘要超过行数后省略。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{title:"上线准备",description:"核对方案、记录结果并安排复验。".repeat(12)})})},{title:"卡片式",note:"卡片内保留列表标题和补充信息。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(u,{})})},{title:"卡片里放指标和表格",note:"卡片也能容纳指标和简表。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(l,{})})}],fit:["逐条浏览带摘要的记录","列表项需要附带图片或指标"],unfit:["多列并排比较，用组合列表项","带作者和发布时间，用文章列表项"],rules:[["标题承载主要入口","不占用额外按钮"],["行内操作独立触发","避免误开详情"],["区分空列表和无结果","给出正确的恢复入口"]]};function T(){return t.jsx(n,{guide:x})}export{T as Page};
