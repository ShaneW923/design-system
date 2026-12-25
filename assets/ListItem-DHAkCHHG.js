import{r as o,j as e}from"./Story-BExv71Oe.js";import{ScenePage as n}from"./ScenePage-WO_16eDY.js";import{c as m,L as a,a as d,b as l}from"./ListItemExamples-D-K5sjw4.js";import{a as t}from"./ListView-AwWaAMYX.js";import"./props-DeTBMa4e.js";import"./Article-JelCrgqs.js";import"./document-lwFbIF42.js";import"./button-Cq1_jFoO.js";import"./Probe-DMr1nGbp.js";import"./DocPage-Bewg8pOg.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-gl2AR4Kr.js";import"./CardGrid-s4MGaZnm.js";import"./OverflowTip-GNXh_4p5.js";import"./ViewSwitch-CVpFlRDb.js";import"./index-U1jwwBOD.js";import"./index-BTDW_HMa.js";import"./ArticleListItem-COMzWpjL.js";import"./index-FUc_ExGm.js";import"./index-BQ_vQBf9.js";import"./index-962xH6qS.js";import"./index-iwIWMBo6.js";import"./index-BysdBwzK.js";import"./index-BPHeb_Tg.js";import"./index-TScQO_HD.js";import"./index-CV3heboA.js";import"./index-C9mOtDw_.js";import"./index.es-BS8qIsF-.js";import"./index-Doi3oi7I.js";function p(){const[i,s]=o.useState(!1),r=()=>s(!i);return e.jsx(t,{onClick:r,title:"设计评审",description:i?"周五前提交本周的调整方案。请附上交付链接和评审结论。":"周五前提交本周的调整方案。",lines:2})}const c=`import { useState } from 'react';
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
