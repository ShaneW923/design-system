import{r as i,j as e}from"./Story-DSuaXLQp.js";import{ScenePage as o}from"./ScenePage-Bv4fkPV4.js";import{R as n,G as a}from"./ViewBlockExamples-DcB72-So.js";import{R as s}from"./CardGrid-Bea0l5iX.js";import{V as d}from"./ViewSwitch-DWOS6-mY.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./KanbanBoard-CVVWWAW5.js";import"./PersonGroup-BAaZuSbU.js";import"./index-z4O74vO7.js";import"./index-s34Q39AQ.js";import"./index-DMzfvk5R.js";import"./index-B_84tiYr.js";import"./OverflowTip-BU2K9Anq.js";import"./index-FlHa3eOE.js";import"./index-DzmlCXiB.js";function l(){const[t,r]=i.useState(!1);return e.jsx(s,{title:"协作平台",footer:t?"周五交付 · 请先上传评审记录":"周五交付",onClick:()=>r(!t),fields:[{label:"版本",value:"第二期"},{label:"阶段",value:"交互评审"},{label:"团队",value:"产品设计组"}],person:"王四"})}const m=`import { useState } from 'react';
import { RecordCard } from '@ds/business';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <RecordCard
      title="协作平台"
      footer={
        open
          ? '周五交付 · 请先上传评审记录'
          : '周五交付'
      }
      onClick={() => setOpen(!open)}
      fields={[
        { label: '版本', value: '第二期' },
        { label: '阶段', value: '交互评审' },
        { label: '团队', value: '产品设计组' },
      ]}
      person="王四"
    />
  );
}
`;function c(){const[t,r]=i.useState("card");return e.jsx(d,{views:["list","card","board"],value:t,onChange:r})}const p={title:"记录卡片 RecordCard",parts:["RecordCard","CardGrid","ViewSwitch"],scenes:[{name:"卡片列表",note:"把审批记录排成网格，先看申请类型，再核对日期和申请人。",id:"业务组件-表格-卡片视图--default",find:".ds-record-card",link:"/pattern/cards",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(l,{})}),code:m,anatomy:[{find:"h3",name:"记录名",need:"必有",note:"提示卡片对应的对象"},{find:".ds-record-fields",name:"摘要字段",need:"必有",note:"对齐名称和值"},{find:".ds-record-footer",name:"底栏",need:"可选",note:"承载人员和补充说明"}],states:[{title:"带状态标签",note:"状态和补充信息与标题分层。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{})})},{title:"多张排列",note:"多张记录按容器宽度换行。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{})})},{title:"长标题",note:"过长的名称在卡片边缘省略。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{title:"协作平台二期跨部门项目管理与权限审批流程联合走查及问题追踪",fields:[]})})},{title:"视图切换",note:"切换列表、卡片和看板，选中标记同步变化。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(c,{})})}],fit:["按对象浏览项目摘要","同一结果需要列表和卡片两种密度"],unfit:["多列精确对比，用表格","按阶段移动，用看板"],rules:[["标题和状态放上方","先识别对象"],["按可用宽度换行","窄屏仍能读完一张卡"],["切视图保留查询条件","继续浏览同一批记录"]]};function A(){return e.jsx(o,{guide:p})}export{A as Page};
