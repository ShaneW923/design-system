import{r as o,j as e}from"./Story-DSuaXLQp.js";import{ScenePage as n}from"./ScenePage-Bv4fkPV4.js";import{c as m,L as a,a as d,b as l}from"./ListItemExamples-DO3wOPlY.js";import{a as t}from"./ListView-RheSpmqW.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./CardGrid-Bea0l5iX.js";import"./OverflowTip-BU2K9Anq.js";import"./ViewSwitch-DWOS6-mY.js";import"./index-FlHa3eOE.js";import"./index-DzmlCXiB.js";import"./ArticleListItem-D3CIhbTB.js";import"./index-CQPbH4yF.js";import"./index-DEjYn6ld.js";import"./index-OqEbAYc-.js";import"./index-Dq5QBmbp.js";import"./index-Bm9aYQJ8.js";import"./index-DMzfvk5R.js";import"./index-CsQ0V_01.js";import"./index-Dw7uWXRp.js";import"./index-5q0QLq78.js";import"./index.es-BS8qIsF-.js";import"./index-DEIxruv6.js";function p(){const[i,s]=o.useState(!1),r=()=>s(!i);return e.jsx(t,{onClick:r,title:"设计评审",description:i?"周五前提交本周的调整方案。请附上交付链接和评审结论。":"周五前提交本周的调整方案。",lines:2})}const c=`import { useState } from 'react';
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
`;function u(){return e.jsx(m,{title:"交付进度",fields:[{label:"已交付",value:"12 项"}]})}const x={title:"列表项 ListItem",parts:["ListItem","ListView","MediaProvider","CardListItem"],scenes:[{name:"组合列表",note:"放在合同条目内，用标题和摘要识别对象，不必展开整份合同。",id:"业务组件-列表--contract-page",find:".ds-list-item",link:"/pattern/contracts",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(p,{})}),code:c,anatomy:[{find:".ds-list-title",name:"标题",need:"必有",note:"标识这条记录"},{find:".ds-list-description",name:"摘要",need:"可选",note:"放在标题下方补充背景"}],states:[{title:"图片、标签和内容的组合",note:"对照不同大小、配图和附加字段。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{})})},{title:"可勾选",note:"观察选中、不可用和列表反馈。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(d,{})})},{title:"禁用",note:"不可用项保留可读的标题。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{disabled:!0,title:"已归档的评审记录"})})},{title:"长摘要",note:"摘要超过行数后省略。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{title:"上线准备",description:"核对方案、记录结果并安排复验。".repeat(12)})})},{title:"卡片式",note:"卡片内保留列表标题和补充信息。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(u,{})})},{title:"卡片里放指标和表格",note:"卡片也能容纳指标和简表。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(l,{})})}],fit:["逐条浏览带摘要的记录","列表项需要附带图片或指标"],unfit:["多列并排比较，用组合列表项","带作者和发布时间，用文章列表项"],rules:[["标题承载主要入口","不占用额外按钮"],["行内操作独立触发","避免误开详情"],["区分空列表和无结果","给出正确的恢复入口"]]};function O(){return e.jsx(n,{guide:x})}export{O as Page};
