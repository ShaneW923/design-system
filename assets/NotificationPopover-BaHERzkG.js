import{j as t}from"./Story-BExv71Oe.js";import{ScenePage as o}from"./ScenePage-WO_16eDY.js";import{N as e}from"./ShellExamples-D2cAoaty.js";import{O as n}from"./OpenExample-00r9y3bD.js";import i from"./NotificationPopover-Cs7LQ_la.js";import"./props-DeTBMa4e.js";import"./Article-JelCrgqs.js";import"./document-lwFbIF42.js";import"./button-Cq1_jFoO.js";import"./Probe-DMr1nGbp.js";import"./DocPage-Bewg8pOg.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-gl2AR4Kr.js";import"./WorkbenchCard-PQEOqEEj.js";import"./AppShell-CA6xXI1t.js";import"./ShellBadge-C1GCSRZj.js";import"./OverflowTip-GNXh_4p5.js";import"./nav-DaFkw2Zu.js";import"./index-BTDW_HMa.js";import"./TopBar-D2BQT6xM.js";import"./GlobalSearch-sdaaf3ED.js";import"./index-D9XNCniY.js";import"./UserMenu-B5ZL0WQk.js";import"./confirm-DFr4QxH6.js";import"./index-DM3rHupX.js";import"./NotificationPopover-DewM0mdB.js";import"./ListView-AwWaAMYX.js";import"./index-C9mOtDw_.js";import"./index.es-BS8qIsF-.js";import"./index-iwIWMBo6.js";import"./index-Doi3oi7I.js";import"./index-D69AoWa5.js";import"./ResultPage-CszJ2qtY.js";import"./index-CkFQyNnq.js";import"./index-tw96ehRc.js";import"./index-CCR2lYij.js";import"./index-BY5__r84.js";import"./data-BmrgGS3o.js";import"./index-D-C93Nvq.js";import"./index-CJarYrt1.js";import"./index-fVV7Rkq3.js";import"./index-BQ_vQBf9.js";import"./Stage-CxTRMNMo.js";const r=`import { NotificationPopover } from '@ds/business';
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
