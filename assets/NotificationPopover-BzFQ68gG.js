import{j as t}from"./Story-qSltfjsK.js";import{ScenePage as o}from"./ScenePage-DhLaKE0P.js";import{N as e}from"./ShellExamples-B1N0kbqw.js";import{O as n}from"./OpenExample-BkfkVpSh.js";import i from"./NotificationPopover-Dhoi0Dkg.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./WorkbenchCard-Dwnp5M0j.js";import"./AppShell-TQkwlDXt.js";import"./ShellBadge-CIvcdjOJ.js";import"./OverflowTip-B4_zMOve.js";import"./nav-DaFkw2Zu.js";import"./index-CcLKug2y.js";import"./TopBar-CKhH0xAU.js";import"./GlobalSearch-DlurmUe9.js";import"./index-Cvr5yPbp.js";import"./UserMenu-C35yw5wj.js";import"./NotificationPopover-QDwGOMVD.js";import"./ListView-ttcnAlaW.js";import"./index-jPfjKNX_.js";import"./index.es-BS8qIsF-.js";import"./index-6jVi_Mj0.js";import"./index-ksDAeVHb.js";import"./index-B-43o9B_.js";import"./ResultPage-Bz3-8m8-.js";import"./index-C1d3HEz9.js";import"./index-Bnekka9O.js";import"./index-DGU3Yuik.js";import"./index-D0gvyCrF.js";import"./data-Dr_k2RPG.js";import"./index-Bxn5FGe9.js";import"./index-yxwEMsJi.js";import"./index-Cm8wpcuU.js";import"./index-Bf2qGQtF.js";import"./Stage-CFMHNntL.js";const r=`import { NotificationPopover } from '@ds/business';
import { useState } from 'react';
export default function Example({
  empty = false,
  seen = false,
}) {
  const [read, setRead] = useState(seen);
  return (
    <NotificationPopover
      items={
        empty
          ? []
          : [
              {
                id: '1',
                type: '通知',
                title: '评审提醒',
                time: '10:30',
                body: '评审将在十分钟后开始。',
                read,
              },
            ]
      }
      onRead={() => setRead(true)}
      onReadAll={() => setRead(true)}
    />
  );
}
`,m={title:"通知 NotificationPopover",parts:["NotificationPopover"],scenes:[{name:"侧边布局",note:"顶栏铃铛提示未读数，用户不离开当前页面就能判断是否需要处理。",id:"业务组件-应用框架--side-page",find:'button[aria-label^="消息通知"]',link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(n,{name:"NotificationPopover"})}),code:r,anatomy:[{find:".ds-shell-notifications",name:"消息面板",need:"必有",note:"集中展示消息"},{find:".ds-shell-notification-list",name:"消息列表",need:"必有",note:"按当前分类排列"},{find:".ds-wb-unread",name:"未读标记",need:"自动",note:"已读后消失"}],states:[{title:"有未读和没有未读",note:"有未读时显示数量，全部读完后数量消失。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsxs(t.Fragment,{children:[t.jsx(e,{}),t.jsx(e,{empty:!0})]})})},{title:"消息已读",note:"已读消息仍可回看正文。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(i,{seen:!0})})},{title:"空收件箱",note:"空列表保留分类入口。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(i,{empty:!0})})}],fit:["跨模块查看未读消息","需要快速标记已读"],unfit:["集中处理任务，用待办","阅读团队消息，用公告"],rules:[["铃铛显示未读数","打开前知道是否有新消息"],["查看后更新已读","避免重复提醒"],["提供全部已读","减少重复点击"]]};function Z(){return t.jsx(o,{guide:m})}export{Z as Page};
