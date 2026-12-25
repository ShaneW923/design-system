import{j as e}from"./Story-BymA7jlQ.js";import{O as o}from"./OpenExample-DIOPeyQx.js";import{ScenePage as m}from"./ScenePage-DuDLJHcD.js";import{H as n}from"./ShellExamples-t8eE_2CZ.js";import{S as s}from"./ShellCase-C1CYDNvE.js";import t from"./GlobalSearch-I0i0qGPJ.js";import"./Stage-CGjdGEbN.js";import"./props-DeTBMa4e.js";import"./Article-CwMEcFAh.js";import"./document-xXZT4U1X.js";import"./button-BITHnOEL.js";import"./Probe-_bh6GtAM.js";import"./DocPage-_tAZtUkF.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-Bn2ZVd09.js";import"./WorkbenchCard-DasJ9j5T.js";import"./AppShell-CqFUV4AM.js";import"./ShellBadge-qWZvfirI.js";import"./OverflowTip-CNHx2Lmb.js";import"./nav-DaFkw2Zu.js";import"./index-C5FwdY8w.js";import"./TopBar-BDaC-Dpf.js";import"./GlobalSearch-BRYomm44.js";import"./index-DG9nREz_.js";import"./UserMenu-BH_PW8K9.js";import"./confirm-VQ7HDEvE.js";import"./index-gaoqhihv.js";import"./NotificationPopover-D9fS1QdI.js";import"./ListView-CpDtFOHo.js";import"./index-BUVKOyEB.js";import"./index.es-BS8qIsF-.js";import"./index-C0qK5ob3.js";import"./index-B7Mut7OZ.js";import"./index-7Si0Zveq.js";import"./ResultPage-vfjkhwn0.js";import"./index-DE4WP9kt.js";import"./index-DRLCjbyz.js";import"./index-DW8UXbbT.js";import"./index-o7qwInP8.js";import"./data-Df7GU65g.js";import"./index-CJ7fwhLo.js";import"./index-D_2JDeRy.js";import"./index-DX5OypLy.js";import"./index-roaLu-fl.js";import"./ShellThemeBridge-DlIaV1Q7.js";const p=`import { TopBar } from '@ds/business';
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
