import{j as e}from"./Story-DT2heVNY.js";import{O as o}from"./OpenExample-DYSAy4Et.js";import{ScenePage as m}from"./ScenePage-D8Dro72y.js";import{H as n}from"./ShellExamples-B7y6He4j.js";import{S as s}from"./ShellCase-d_l30lRv.js";import t from"./GlobalSearch-DN7dIsJl.js";import"./Stage-ihiO_qQg.js";import"./props-DeTBMa4e.js";import"./Article-B1eM-J3y.js";import"./document-BTUGcspV.js";import"./button-MdeLGieb.js";import"./Probe-DAjOaphx.js";import"./DocPage-jXiPm0Qr.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-BsdaB4do.js";import"./WorkbenchCard-CuSuSyyj.js";import"./AppShell-PP_oPwUU.js";import"./ShellBadge-BB7pfIX-.js";import"./OverflowTip-CpV5wixZ.js";import"./nav-DaFkw2Zu.js";import"./index-D1Hnd-LT.js";import"./TopBar-B0m2iJSx.js";import"./GlobalSearch-BpHaSrxu.js";import"./index-Dy23nZfg.js";import"./UserMenu-Bc59bbAH.js";import"./confirm-DdFkXzNi.js";import"./index-BivjB6Xl.js";import"./NotificationPopover-BIq8_gn0.js";import"./ListView-DwwhrFEA.js";import"./index-D7LxnAmV.js";import"./index.es-BS8qIsF-.js";import"./index-BC_E2FXb.js";import"./index-GyD40zsR.js";import"./index-0hEG4jMI.js";import"./ResultPage-B4F9UYZy.js";import"./index-PX_Uzvr7.js";import"./index-CvA2qKdR.js";import"./index-CjrT9_ef.js";import"./index-BPNSTU9t.js";import"./data-CDqdB7Vz.js";import"./index-Ba6m2nAY.js";import"./index-Drkve4Z8.js";import"./index-wnM9M47d.js";import"./index-BtbyKzt1.js";import"./ShellThemeBridge-4qudDDfN.js";const p=`import { TopBar } from '@ds/business';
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
