import{j as t}from"./Story-BymA7jlQ.js";import{ScenePage as o}from"./ScenePage-DuDLJHcD.js";import{N as e}from"./ShellExamples-t8eE_2CZ.js";import{O as n}from"./OpenExample-DIOPeyQx.js";import i from"./NotificationPopover-B5rkRcIO.js";import"./props-DeTBMa4e.js";import"./Article-CwMEcFAh.js";import"./document-xXZT4U1X.js";import"./button-BITHnOEL.js";import"./Probe-_bh6GtAM.js";import"./DocPage-_tAZtUkF.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-Bn2ZVd09.js";import"./WorkbenchCard-DasJ9j5T.js";import"./AppShell-CqFUV4AM.js";import"./ShellBadge-qWZvfirI.js";import"./OverflowTip-CNHx2Lmb.js";import"./nav-DaFkw2Zu.js";import"./index-C5FwdY8w.js";import"./TopBar-BDaC-Dpf.js";import"./GlobalSearch-BRYomm44.js";import"./index-DG9nREz_.js";import"./UserMenu-BH_PW8K9.js";import"./confirm-VQ7HDEvE.js";import"./index-gaoqhihv.js";import"./NotificationPopover-D9fS1QdI.js";import"./ListView-CpDtFOHo.js";import"./index-BUVKOyEB.js";import"./index.es-BS8qIsF-.js";import"./index-C0qK5ob3.js";import"./index-B7Mut7OZ.js";import"./index-7Si0Zveq.js";import"./ResultPage-vfjkhwn0.js";import"./index-DE4WP9kt.js";import"./index-DRLCjbyz.js";import"./index-DW8UXbbT.js";import"./index-o7qwInP8.js";import"./data-Df7GU65g.js";import"./index-CJ7fwhLo.js";import"./index-D_2JDeRy.js";import"./index-DX5OypLy.js";import"./index-roaLu-fl.js";import"./Stage-CGjdGEbN.js";const r=`import { NotificationPopover } from '@ds/business';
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
