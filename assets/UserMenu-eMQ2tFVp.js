import{j as e}from"./Story-qSltfjsK.js";import{ScenePage as m}from"./ScenePage-DhLaKE0P.js";import{U as s}from"./ShellExamples-B1N0kbqw.js";import{S as o}from"./ShellCase-BaEjpMhJ.js";import{O as n}from"./OpenExample-BkfkVpSh.js";import t from"./UserMenu-C97qMebg.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./WorkbenchCard-Dwnp5M0j.js";import"./AppShell-TQkwlDXt.js";import"./ShellBadge-CIvcdjOJ.js";import"./OverflowTip-B4_zMOve.js";import"./nav-DaFkw2Zu.js";import"./index-CcLKug2y.js";import"./TopBar-CKhH0xAU.js";import"./GlobalSearch-DlurmUe9.js";import"./index-Cvr5yPbp.js";import"./UserMenu-C35yw5wj.js";import"./NotificationPopover-QDwGOMVD.js";import"./ListView-ttcnAlaW.js";import"./index-jPfjKNX_.js";import"./index.es-BS8qIsF-.js";import"./index-6jVi_Mj0.js";import"./index-ksDAeVHb.js";import"./index-B-43o9B_.js";import"./ResultPage-Bz3-8m8-.js";import"./index-C1d3HEz9.js";import"./index-Bnekka9O.js";import"./index-DGU3Yuik.js";import"./index-D0gvyCrF.js";import"./data-Dr_k2RPG.js";import"./index-Bxn5FGe9.js";import"./index-yxwEMsJi.js";import"./index-Cm8wpcuU.js";import"./index-Bf2qGQtF.js";import"./ShellThemeBridge-C79SMjsl.js";import"./Stage-CFMHNntL.js";const p=`import {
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
`,l={title:"个人菜单 UserMenu",parts:["UserMenu"],scenes:[{name:"侧边布局",note:"在顶栏右端固定账号入口，个人偏好不会和业务设置混淆。",id:"业务组件-应用框架--side-page",find:".ds-shell-user-trigger",link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{name:"UserMenu"})}),code:p,anatomy:[{find:".ds-shell-user-heading",name:"身份信息",need:"必有",note:"核对账号和部门"},{find:".ds-shell-menu",name:"偏好菜单",need:"必有",note:"切换主题和账号操作"}],states:[{title:"切换主题",note:"切换主题后核对当前选项。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(e.Fragment,{children:e.jsx(o,{children:(i,r)=>e.jsx(s,{theme:i,onThemeChange:r})})})})},{title:"管理员",note:"附加角色标记，区分管理员身份。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{admin:!0})})},{title:"仅姓名",note:"只展示姓名，部门缺失时不填假值。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{simple:!0})})}],fit:["用户需要确认当前身份","集中修改个人偏好"],unfit:["团队权限，用权限矩阵","查看未读事项，用通知"],rules:[["先展示当前账号","避免切错身份"],["主题提供跟随系统","尊重设备偏好"],["退出先确认且聚焦取消","避免误触中断工作"]]};function ie(){return e.jsx(m,{guide:l})}export{ie as Page};
