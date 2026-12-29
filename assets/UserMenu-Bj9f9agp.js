import{j as e}from"./Story-DT2heVNY.js";import{ScenePage as m}from"./ScenePage-D8Dro72y.js";import{U as s}from"./ShellExamples-B7y6He4j.js";import{S as o}from"./ShellCase-d_l30lRv.js";import{O as n}from"./OpenExample-DYSAy4Et.js";import t from"./UserMenu-ZZhaxXgP.js";import"./props-DeTBMa4e.js";import"./Article-B1eM-J3y.js";import"./document-BTUGcspV.js";import"./button-MdeLGieb.js";import"./Probe-DAjOaphx.js";import"./DocPage-jXiPm0Qr.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-BsdaB4do.js";import"./WorkbenchCard-CuSuSyyj.js";import"./AppShell-PP_oPwUU.js";import"./ShellBadge-BB7pfIX-.js";import"./OverflowTip-CpV5wixZ.js";import"./nav-DaFkw2Zu.js";import"./index-D1Hnd-LT.js";import"./TopBar-B0m2iJSx.js";import"./GlobalSearch-BpHaSrxu.js";import"./index-Dy23nZfg.js";import"./UserMenu-Bc59bbAH.js";import"./confirm-DdFkXzNi.js";import"./index-BivjB6Xl.js";import"./NotificationPopover-BIq8_gn0.js";import"./ListView-DwwhrFEA.js";import"./index-D7LxnAmV.js";import"./index.es-BS8qIsF-.js";import"./index-BC_E2FXb.js";import"./index-GyD40zsR.js";import"./index-0hEG4jMI.js";import"./ResultPage-B4F9UYZy.js";import"./index-PX_Uzvr7.js";import"./index-CvA2qKdR.js";import"./index-CjrT9_ef.js";import"./index-BPNSTU9t.js";import"./data-CDqdB7Vz.js";import"./index-Ba6m2nAY.js";import"./index-Drkve4Z8.js";import"./index-wnM9M47d.js";import"./index-BtbyKzt1.js";import"./ShellThemeBridge-4qudDDfN.js";import"./Stage-ihiO_qQg.js";const p=`import {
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
