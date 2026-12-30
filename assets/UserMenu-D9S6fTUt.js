import{j as e}from"./Story-0KeztqQK.js";import{ScenePage as m}from"./ScenePage-OSU9KGrB.js";import{U as o}from"./ShellExamples-CzDBayqF.js";import{S as p}from"./ShellCase-GjPuIYmH.js";import{O as s}from"./OpenExample-Dg3uUkxz.js";import t from"./UserMenu-CdC9IEmy.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./index-BigMI-x9.js";import"./AppShell-n4OcFrrP.js";import"./ShellBadge-DXzdDPhD.js";import"./index-CCsKSGAq.js";import"./OverflowTip-E1boOJAE.js";import"./nav-DaFkw2Zu.js";import"./index-NBUwBGqp.js";import"./TopBar-Rkkrg7tx.js";import"./GlobalSearch-CZSMuQWD.js";import"./index-jb_vTbXB.js";import"./index-DAg5fBB5.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-Br80g08Q.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./UserMenu-JNJvYN8i.js";import"./confirm-BBOQE3fL.js";import"./modal-230hj-fW.js";import"./index-Bup1azeT.js";import"./index-edF17HQ5.js";import"./NotificationPopover-afDPuYY7.js";import"./ListView-DZNAqwNB.js";import"./EmptyValue-B5uukTwd.js";import"./index-C4wOwn1d.js";import"./index.es-BS8qIsF-.js";import"./index-Cdwk910x.js";import"./index-DLWFLj4q.js";import"./index-CK35PzkS.js";import"./Person-CdNs1e9P.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./index-CJ2pMJS1.js";import"./index-BWSxdH3f.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./index-CuMZxxsQ.js";import"./index-BVBxOEi3.js";import"./ResultPage-CpeY8fYZ.js";import"./index-BvmbQrdF.js";import"./index-DZ1eyC1d.js";import"./index-CqKo2f5b.js";import"./index-DyrQ0oAT.js";import"./data-0bgWNcK3.js";import"./index-D5xXYXXQ.js";import"./index-la3X4mTf.js";import"./index-CNjok9Fl.js";import"./index-F4mCCk4B.js";import"./ShellThemeBridge-I47I9Sn5.js";import"./Stage-CDRhNugd.js";const n=`import {
  UserMenu,
  type ShellThemePreference,
} from '@ds/business';
import { useState } from 'react';
export default function Example({
  admin = false,
  simple = false,
}) {
  const [theme, setTheme] =
    useState<ShellThemePreference>('light');
  return (
    <UserMenu
      name="林一"
      department={simple ? undefined : '产品组'}
      role={admin ? '管理员' : undefined}
      theme={theme}
      onThemeChange={setTheme}
    />
  );
}
`,l={title:"个人菜单 UserMenu",parts:["UserMenu"],scenes:[{name:"侧边布局",note:"在顶栏右端固定账号入口，个人偏好不会和业务设置混淆。",id:"业务组件-应用框架--side-page",find:".ds-shell-user-trigger",link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{name:"UserMenu"})}),code:n,anatomy:[{find:".ds-shell-user-heading",name:"身份信息",need:"必有",note:"核对账号和部门"},{find:".ds-shell-menu",name:"偏好菜单",need:"必有",note:"切换主题和账号操作"}],states:[{title:"切换主题",note:"切换主题后核对当前选项。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(e.Fragment,{children:e.jsx(p,{children:(i,r)=>e.jsx(o,{theme:i,onThemeChange:r})})})})},{title:"管理员",note:"附加角色标记，区分管理员身份。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{admin:!0})})},{title:"仅姓名",note:"只展示姓名，部门缺失时不填假值。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{simple:!0})})}],fit:["用户需要确认当前身份","集中修改个人偏好"],unfit:["团队权限，用权限矩阵","查看未读事项，用通知"],rules:[["先展示当前账号","避免切错身份"],["主题提供跟随系统","尊重设备偏好"],["退出先确认且聚焦取消","避免误触中断工作"]]};function Fe(){return e.jsx(m,{guide:l})}export{Fe as Page};
