import{j as e}from"./Story-BExv71Oe.js";import{ScenePage as m}from"./ScenePage-WO_16eDY.js";import{U as s}from"./ShellExamples-D2cAoaty.js";import{S as o}from"./ShellCase-QHwbo-Fh.js";import{O as n}from"./OpenExample-00r9y3bD.js";import t from"./UserMenu-Cb1caBu7.js";import"./props-DeTBMa4e.js";import"./Article-JelCrgqs.js";import"./document-lwFbIF42.js";import"./button-Cq1_jFoO.js";import"./Probe-DMr1nGbp.js";import"./DocPage-Bewg8pOg.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-gl2AR4Kr.js";import"./WorkbenchCard-PQEOqEEj.js";import"./AppShell-CA6xXI1t.js";import"./ShellBadge-C1GCSRZj.js";import"./OverflowTip-GNXh_4p5.js";import"./nav-DaFkw2Zu.js";import"./index-BTDW_HMa.js";import"./TopBar-D2BQT6xM.js";import"./GlobalSearch-sdaaf3ED.js";import"./index-D9XNCniY.js";import"./UserMenu-B5ZL0WQk.js";import"./confirm-DFr4QxH6.js";import"./index-DM3rHupX.js";import"./NotificationPopover-DewM0mdB.js";import"./ListView-AwWaAMYX.js";import"./index-C9mOtDw_.js";import"./index.es-BS8qIsF-.js";import"./index-iwIWMBo6.js";import"./index-Doi3oi7I.js";import"./index-D69AoWa5.js";import"./ResultPage-CszJ2qtY.js";import"./index-CkFQyNnq.js";import"./index-tw96ehRc.js";import"./index-CCR2lYij.js";import"./index-BY5__r84.js";import"./data-BmrgGS3o.js";import"./index-D-C93Nvq.js";import"./index-CJarYrt1.js";import"./index-fVV7Rkq3.js";import"./index-BQ_vQBf9.js";import"./ShellThemeBridge-D08UnP7u.js";import"./Stage-CxTRMNMo.js";const p=`import {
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
