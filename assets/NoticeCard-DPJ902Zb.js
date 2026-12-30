import{r,j as e}from"./Story-0KeztqQK.js";import{ScenePage as p}from"./ScenePage-OSU9KGrB.js";import{N as t}from"./NoticeCard-BNd5Ari0.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./Person-CdNs1e9P.js";import"./ListView-DZNAqwNB.js";import"./OverflowTip-E1boOJAE.js";import"./EmptyValue-B5uukTwd.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-C4wOwn1d.js";import"./index.es-BS8qIsF-.js";import"./index-Cdwk910x.js";import"./index-DLWFLj4q.js";import"./index-CK35PzkS.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./index-CuMZxxsQ.js";import"./index-BigMI-x9.js";import"./index-Br80g08Q.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";function i({failed:o=!1}){const[s,n]=r.useState(o),[m,a]=r.useState(!1),d=[{id:"1",title:"服务升级",time:"10:30",type:"通知",person:"陈二",body:"本周五升级服务。",read:m}];return e.jsx(t,{state:s?"error":"ready",onRetry:()=>n(!1),items:d,onRead:()=>a(!0)})}const l=`import { NoticeCard } from '@ds/business';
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
`,c={title:"公告 NoticeCard",parts:["NoticeCard"],scenes:[{name:"个人工作台",note:"公告独立放在工作台下方，用未读点区分新内容，避免与待处理任务混在一起。",id:"业务组件-工作台--personal-page",find:".ds-wb-card:has(.ds-wb-unread)",link:"/pattern/personal-workbench",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{})}),code:l,anatomy:[{find:".ds-wb-card-heading",name:"标题",need:"必有",note:"标识公告区域"},{find:".ds-wb-unread",name:"未读点",need:"自动",note:"阅读后保留占位"},{find:".ds-list-title",name:"公告名称",need:"必有",note:"打开正文"}],states:[{title:"加载中",note:"标题保留，正文等待加载。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{items:[],onRead:()=>{},state:"loading"})})},{title:"暂无数据",note:"暂无公告时显示空提示。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{items:[],onRead:()=>{},state:"empty"})})},{title:"加载失败",note:"在公告卡片内重试，恢复未读公告。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{failed:!0})})}],fit:["团队发布短公告","需要区分已读与未读"],unfit:["需要审批，用待办","跨模块消息，用通知"],rules:[["标题作为阅读入口","减少重复按钮"],["已读后保留圆点位置","标题保持对齐"],["补充发布时间","便于判断时效"]]};function me(){return e.jsx(p,{guide:c})}export{me as Page};
