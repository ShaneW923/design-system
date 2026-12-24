import{j as t}from"./Story-DSuaXLQp.js";import{ScenePage as o}from"./ScenePage-Bv4fkPV4.js";import{N as e}from"./ShellExamples-C_yl0Dc8.js";import{O as n}from"./OpenExample-DZYiS-U-.js";import i from"./NotificationPopover-De7lIH9O.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./WorkbenchCard-Dxl0ZBkX.js";import"./AppShell-CQ91NGQa.js";import"./ShellBadge-CTV9F0oF.js";import"./OverflowTip-BU2K9Anq.js";import"./nav-DaFkw2Zu.js";import"./index-DzmlCXiB.js";import"./TopBar-DIiYcJQl.js";import"./GlobalSearch-ElVfnGdT.js";import"./index-BiG0EVB5.js";import"./UserMenu-Ck52bJEJ.js";import"./index-BnHV2XZf.js";import"./NotificationPopover-BcV5aqzZ.js";import"./ListView-RheSpmqW.js";import"./index-5q0QLq78.js";import"./index.es-BS8qIsF-.js";import"./index-Dq5QBmbp.js";import"./index-DEIxruv6.js";import"./index-CwEBmiEV.js";import"./ResultPage-B8Dl6fXK.js";import"./index-8F8VavKg.js";import"./index-s34Q39AQ.js";import"./index-jc3K81CO.js";import"./index-DhTcYSqC.js";import"./data-CNrjTK6Q.js";import"./index-q7CrU8kp.js";import"./index-DmEhQAEG.js";import"./index-CX8MV6Vv.js";import"./index-DEjYn6ld.js";import"./Stage-B-rznIWq.js";const r=`import { NotificationPopover } from '@ds/business';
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
`,m={title:"通知 NotificationPopover",parts:["NotificationPopover"],scenes:[{name:"侧边布局",note:"顶栏铃铛提示未读数，用户不离开当前页面就能判断是否需要处理。",id:"业务组件-应用框架--side-page",find:'button[aria-label^="消息通知"]',link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(n,{name:"NotificationPopover"})}),code:r,anatomy:[{find:".ds-shell-notifications",name:"消息面板",need:"必有",note:"集中展示消息"},{find:".ds-shell-notification-list",name:"消息列表",need:"必有",note:"按当前分类排列"},{find:".ds-wb-unread",name:"未读标记",need:"自动",note:"已读后消失"}],states:[{title:"有未读和没有未读",note:"有未读时显示数量，全部读完后数量消失。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsxs(t.Fragment,{children:[t.jsx(e,{}),t.jsx(e,{empty:!0})]})})},{title:"消息已读",note:"已读消息仍可回看正文。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(i,{seen:!0})})},{title:"空收件箱",note:"空列表保留分类入口。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(i,{empty:!0})})}],fit:["跨模块查看未读消息","需要快速标记已读"],unfit:["集中处理任务，用待办","阅读团队消息，用公告"],rules:[["铃铛显示未读数","打开前知道是否有新消息"],["查看后更新已读","避免重复提醒"],["提供全部已读","减少重复点击"]]};function Y(){return t.jsx(o,{guide:m})}export{Y as Page};
