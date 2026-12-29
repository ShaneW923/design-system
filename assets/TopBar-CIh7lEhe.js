import{j as e}from"./Story-qSltfjsK.js";import{O as o}from"./OpenExample-BkfkVpSh.js";import{ScenePage as m}from"./ScenePage-DhLaKE0P.js";import{H as n}from"./ShellExamples-B1N0kbqw.js";import{S as s}from"./ShellCase-BaEjpMhJ.js";import t from"./GlobalSearch-CdNrKiYi.js";import"./Stage-CFMHNntL.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./WorkbenchCard-Dwnp5M0j.js";import"./AppShell-TQkwlDXt.js";import"./ShellBadge-CIvcdjOJ.js";import"./OverflowTip-B4_zMOve.js";import"./nav-DaFkw2Zu.js";import"./index-CcLKug2y.js";import"./TopBar-CKhH0xAU.js";import"./GlobalSearch-DlurmUe9.js";import"./index-Cvr5yPbp.js";import"./UserMenu-C35yw5wj.js";import"./NotificationPopover-QDwGOMVD.js";import"./ListView-ttcnAlaW.js";import"./index-jPfjKNX_.js";import"./index.es-BS8qIsF-.js";import"./index-6jVi_Mj0.js";import"./index-ksDAeVHb.js";import"./index-B-43o9B_.js";import"./ResultPage-Bz3-8m8-.js";import"./index-C1d3HEz9.js";import"./index-Bnekka9O.js";import"./index-DGU3Yuik.js";import"./index-D0gvyCrF.js";import"./data-Dr_k2RPG.js";import"./index-Bxn5FGe9.js";import"./index-yxwEMsJi.js";import"./index-Cm8wpcuU.js";import"./index-Bf2qGQtF.js";import"./ShellThemeBridge-C79SMjsl.js";const p=`import { TopBar } from '@ds/business';
import { useState } from 'react';
export default function Example() {
  const items = [
    { key: 'work', label: '工作台' },
    {
      key: 'team',
      label: '团队',
      children: [
        { key: 'members', label: '成员管理' },
        { key: 'roles', label: '角色管理' },
      ],
    },
  ];
  const [active, setActive] = useState('members');
  return (
    <TopBar
      items={items}
      activeKey={active}
      onNavigate={setActive}
    />
  );
}
`,a={title:"顶栏 TopBar",parts:["TopBar","TopNav","GlobalSearch"],scenes:[{name:"侧边布局",note:"固定在内容区上方，切换业务模块后仍可找到搜索和账号入口。",id:"业务组件-应用框架--side-page",find:".ds-shell-topbar",link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(o,{name:"TopBar"})}),code:p,anatomy:[{find:".ds-shell-brand",name:"品牌区",need:"必有",note:"标明当前产品"},{find:".ds-shell-top-tools",name:"工具区",need:"必有",note:"集中搜索和常用入口"}],states:[{title:"侧边布局和顶部布局",note:"侧边布局只放品牌，顶部布局再加一级菜单。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(e.Fragment,{children:e.jsx(s,{children:(i,r)=>e.jsx(n,{theme:i,onThemeChange:r})})})})},{title:"搜索页面",note:"输入「成员」，用方向键选择结果，按回车定位。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})})},{title:"没有可访问的页面",note:"没有可访问入口时不返回无权限页面。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{empty:!0})})}],fit:["多页面共享搜索","需要统一产品和用户入口"],unfit:["只显示页标题，用页面容器","只处理记录，用操作栏"],rules:[["顶栏高 56 像素","统一页面起点"],["常用图标最多三个","留出搜索空间"],["搜索只列可访问页面","避免进入后无权操作"]]};function ie(){return e.jsx(m,{guide:a})}export{ie as Page};
