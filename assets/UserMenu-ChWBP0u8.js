import{j as e}from"./Story-DSuaXLQp.js";import{ScenePage as m}from"./ScenePage-Bv4fkPV4.js";import{U as s}from"./ShellExamples-C_yl0Dc8.js";import{S as o}from"./ShellCase-CcL0HM4p.js";import{O as n}from"./OpenExample-DZYiS-U-.js";import t from"./UserMenu-CAe781ST.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./WorkbenchCard-Dxl0ZBkX.js";import"./AppShell-CQ91NGQa.js";import"./ShellBadge-CTV9F0oF.js";import"./OverflowTip-BU2K9Anq.js";import"./nav-DaFkw2Zu.js";import"./index-DzmlCXiB.js";import"./TopBar-DIiYcJQl.js";import"./GlobalSearch-ElVfnGdT.js";import"./index-BiG0EVB5.js";import"./UserMenu-Ck52bJEJ.js";import"./index-BnHV2XZf.js";import"./NotificationPopover-BcV5aqzZ.js";import"./ListView-RheSpmqW.js";import"./index-5q0QLq78.js";import"./index.es-BS8qIsF-.js";import"./index-Dq5QBmbp.js";import"./index-DEIxruv6.js";import"./index-CwEBmiEV.js";import"./ResultPage-B8Dl6fXK.js";import"./index-8F8VavKg.js";import"./index-s34Q39AQ.js";import"./index-jc3K81CO.js";import"./index-DhTcYSqC.js";import"./data-CNrjTK6Q.js";import"./index-q7CrU8kp.js";import"./index-DmEhQAEG.js";import"./index-CX8MV6Vv.js";import"./index-DEjYn6ld.js";import"./ShellThemeBridge-D__Vjyu0.js";import"./Stage-B-rznIWq.js";const p=`import {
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
`,l={title:"个人菜单 UserMenu",parts:["UserMenu"],scenes:[{name:"侧边布局",note:"在顶栏右端固定账号入口，个人偏好不会和业务设置混淆。",id:"业务组件-应用框架--side-page",find:".ds-shell-user-trigger",link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{name:"UserMenu"})}),code:p,anatomy:[{find:".ds-shell-user-heading",name:"身份信息",need:"必有",note:"核对账号和部门"},{find:".ds-shell-menu",name:"偏好菜单",need:"必有",note:"切换主题和账号操作"}],states:[{title:"切换主题",note:"切换主题后核对当前选项。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(e.Fragment,{children:e.jsx(o,{children:(i,r)=>e.jsx(s,{theme:i,onThemeChange:r})})})})},{title:"管理员",note:"附加角色标记，区分管理员身份。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{admin:!0})})},{title:"仅姓名",note:"只展示姓名，部门缺失时不填假值。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{simple:!0})})}],fit:["用户需要确认当前身份","集中修改个人偏好"],unfit:["团队权限，用权限矩阵","查看未读事项，用通知"],rules:[["先展示当前账号","避免切错身份"],["主题提供跟随系统","尊重设备偏好"],["退出先确认且聚焦取消","避免误触中断工作"]]};function te(){return e.jsx(m,{guide:l})}export{te as Page};
