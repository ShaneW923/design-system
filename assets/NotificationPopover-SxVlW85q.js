import{j as t}from"./Story-0KeztqQK.js";import{ScenePage as e}from"./ScenePage-OSU9KGrB.js";import{N as i}from"./ShellExamples-CzDBayqF.js";import{O as r}from"./OpenExample-Dg3uUkxz.js";import o from"./NotificationPopover-CqB73BQg.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./index-BigMI-x9.js";import"./AppShell-n4OcFrrP.js";import"./ShellBadge-DXzdDPhD.js";import"./index-CCsKSGAq.js";import"./OverflowTip-E1boOJAE.js";import"./nav-DaFkw2Zu.js";import"./index-NBUwBGqp.js";import"./TopBar-Rkkrg7tx.js";import"./GlobalSearch-CZSMuQWD.js";import"./index-jb_vTbXB.js";import"./index-DAg5fBB5.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-Br80g08Q.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./UserMenu-JNJvYN8i.js";import"./confirm-BBOQE3fL.js";import"./modal-230hj-fW.js";import"./index-Bup1azeT.js";import"./index-edF17HQ5.js";import"./NotificationPopover-afDPuYY7.js";import"./ListView-DZNAqwNB.js";import"./EmptyValue-B5uukTwd.js";import"./index-C4wOwn1d.js";import"./index.es-BS8qIsF-.js";import"./index-Cdwk910x.js";import"./index-DLWFLj4q.js";import"./index-CK35PzkS.js";import"./Person-CdNs1e9P.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./index-CJ2pMJS1.js";import"./index-BWSxdH3f.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./index-CuMZxxsQ.js";import"./index-BVBxOEi3.js";import"./ResultPage-CpeY8fYZ.js";import"./index-BvmbQrdF.js";import"./index-DZ1eyC1d.js";import"./index-CqKo2f5b.js";import"./index-DyrQ0oAT.js";import"./data-0bgWNcK3.js";import"./index-D5xXYXXQ.js";import"./index-la3X4mTf.js";import"./index-CNjok9Fl.js";import"./index-F4mCCk4B.js";import"./Stage-CDRhNugd.js";const m=`import { NotificationPopover } from '@ds/business';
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
`,p={title:"通知 NotificationPopover",parts:["NotificationPopover"],scenes:[{name:"侧边布局",note:"顶栏铃铛提示未读数，用户不离开当前页面就能判断是否需要处理。",id:"业务组件-应用框架--side-page",find:'button[aria-label^="消息通知"]',link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(r,{name:"NotificationPopover"})}),code:m,anatomy:[{find:".ds-shell-notifications",name:"消息面板",need:"必有",note:"集中展示消息"},{find:".ds-shell-notification-list",name:"消息列表",need:"必有",note:"按当前分类排列"},{find:".ds-wb-unread",name:"未读标记",need:"自动",note:"已读后消失"}],states:[{title:"有未读和没有未读",note:"有未读时显示数量，全部读完后数量消失。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsxs(t.Fragment,{children:[t.jsx(i,{}),t.jsx(i,{empty:!0})]})})},{title:"消息已读",note:"已读消息仍可回看正文。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{seen:!0})})},{title:"空收件箱",note:"空列表保留分类入口。",wide:!1,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{empty:!0})})}],fit:["跨模块查看未读消息","需要快速标记已读"],unfit:["集中处理任务，用待办","阅读团队消息，用公告"],rules:[["铃铛显示未读数","打开前知道是否有新消息"],["查看后更新已读","避免重复提醒"],["提供全部已读","减少重复点击"]]};function kt(){return t.jsx(e,{guide:p})}export{kt as Page};
