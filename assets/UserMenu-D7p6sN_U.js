import{j as e}from"./Story-BymA7jlQ.js";import{ScenePage as m}from"./ScenePage-DuDLJHcD.js";import{U as s}from"./ShellExamples-t8eE_2CZ.js";import{S as o}from"./ShellCase-C1CYDNvE.js";import{O as n}from"./OpenExample-DIOPeyQx.js";import t from"./UserMenu-B85l0bLo.js";import"./props-DeTBMa4e.js";import"./Article-CwMEcFAh.js";import"./document-xXZT4U1X.js";import"./button-BITHnOEL.js";import"./Probe-_bh6GtAM.js";import"./DocPage-_tAZtUkF.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-Bn2ZVd09.js";import"./WorkbenchCard-DasJ9j5T.js";import"./AppShell-CqFUV4AM.js";import"./ShellBadge-qWZvfirI.js";import"./OverflowTip-CNHx2Lmb.js";import"./nav-DaFkw2Zu.js";import"./index-C5FwdY8w.js";import"./TopBar-BDaC-Dpf.js";import"./GlobalSearch-BRYomm44.js";import"./index-DG9nREz_.js";import"./UserMenu-BH_PW8K9.js";import"./confirm-VQ7HDEvE.js";import"./index-gaoqhihv.js";import"./NotificationPopover-D9fS1QdI.js";import"./ListView-CpDtFOHo.js";import"./index-BUVKOyEB.js";import"./index.es-BS8qIsF-.js";import"./index-C0qK5ob3.js";import"./index-B7Mut7OZ.js";import"./index-7Si0Zveq.js";import"./ResultPage-vfjkhwn0.js";import"./index-DE4WP9kt.js";import"./index-DRLCjbyz.js";import"./index-DW8UXbbT.js";import"./index-o7qwInP8.js";import"./data-Df7GU65g.js";import"./index-CJ7fwhLo.js";import"./index-D_2JDeRy.js";import"./index-DX5OypLy.js";import"./index-roaLu-fl.js";import"./ShellThemeBridge-DlIaV1Q7.js";import"./Stage-CGjdGEbN.js";const p=`import {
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
