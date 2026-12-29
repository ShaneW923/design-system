import{r,j as e}from"./Story-qSltfjsK.js";import{ScenePage as l}from"./ScenePage-DhLaKE0P.js";import{N as t}from"./NoticeCard-2JO89cpW.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./ListView-ttcnAlaW.js";import"./OverflowTip-B4_zMOve.js";import"./index-jPfjKNX_.js";import"./index.es-BS8qIsF-.js";import"./index-6jVi_Mj0.js";import"./index-ksDAeVHb.js";import"./WorkbenchCard-Dwnp5M0j.js";function s({failed:n=!1}){const[i,o]=r.useState(n),[a,d]=r.useState(!1),m=[{id:"1",title:"服务升级",time:"10:30",type:"通知",person:"陈二",body:"本周五升级服务。",read:a}];return e.jsx(t,{state:i?"error":"ready",onRetry:()=>o(!1),items:m,onRead:()=>d(!0)})}const p=`import { NoticeCard } from '@ds/business';
import { useState } from 'react';

export default function Example({ failed = false }) {
  const [error, setError] = useState(failed);
  const [read, setRead] = useState(false);
  const items = [
    {
      id: '1',
      title: '服务升级',
      time: '10:30',
      type: '通知',
      person: '陈二',
      body: '本周五升级服务。',
      read,
    },
  ];
  return (
    <NoticeCard
      state={error ? 'error' : 'ready'}
      onRetry={() => setError(false)}
      items={items}
      onRead={() => setRead(true)}
    />
  );
}
`,c={title:"公告 NoticeCard",parts:["NoticeCard"],scenes:[{name:"个人工作台",note:"公告独立放在工作台下方，用未读点区分新内容，避免与待处理任务混在一起。",id:"业务组件-工作台--personal-page",find:".ds-wb-card:has(.ds-wb-unread)",link:"/pattern/personal-workbench",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{})}),code:p,anatomy:[{find:".ds-wb-card-heading",name:"标题",need:"必有",note:"标识公告区域"},{find:".ds-wb-unread",name:"未读点",need:"自动",note:"阅读后保留占位"},{find:".ds-list-title",name:"公告名称",need:"必有",note:"打开正文"}],states:[{title:"加载中",note:"标题保留，正文等待加载。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{items:[],onRead:()=>{},state:"loading"})})},{title:"暂无数据",note:"暂无公告时显示空提示。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{items:[],onRead:()=>{},state:"empty"})})},{title:"加载失败",note:"在公告卡片内重试，恢复未读公告。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{failed:!0})})}],fit:["团队发布短公告","需要区分已读与未读"],unfit:["需要审批，用待办","跨模块消息，用通知"],rules:[["标题作为阅读入口","减少重复按钮"],["已读后保留圆点位置","标题保持对齐"],["补充发布时间","便于判断时效"]]};function D(){return e.jsx(l,{guide:c})}export{D as Page};
