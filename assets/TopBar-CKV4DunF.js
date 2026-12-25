import{j as e}from"./Story-BExv71Oe.js";import{O as o}from"./OpenExample-00r9y3bD.js";import{ScenePage as m}from"./ScenePage-WO_16eDY.js";import{H as n}from"./ShellExamples-D2cAoaty.js";import{S as s}from"./ShellCase-QHwbo-Fh.js";import t from"./GlobalSearch-C3mcffhL.js";import"./Stage-CxTRMNMo.js";import"./props-DeTBMa4e.js";import"./Article-JelCrgqs.js";import"./document-lwFbIF42.js";import"./button-Cq1_jFoO.js";import"./Probe-DMr1nGbp.js";import"./DocPage-Bewg8pOg.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-gl2AR4Kr.js";import"./WorkbenchCard-PQEOqEEj.js";import"./AppShell-CA6xXI1t.js";import"./ShellBadge-C1GCSRZj.js";import"./OverflowTip-GNXh_4p5.js";import"./nav-DaFkw2Zu.js";import"./index-BTDW_HMa.js";import"./TopBar-D2BQT6xM.js";import"./GlobalSearch-sdaaf3ED.js";import"./index-D9XNCniY.js";import"./UserMenu-B5ZL0WQk.js";import"./confirm-DFr4QxH6.js";import"./index-DM3rHupX.js";import"./NotificationPopover-DewM0mdB.js";import"./ListView-AwWaAMYX.js";import"./index-C9mOtDw_.js";import"./index.es-BS8qIsF-.js";import"./index-iwIWMBo6.js";import"./index-Doi3oi7I.js";import"./index-D69AoWa5.js";import"./ResultPage-CszJ2qtY.js";import"./index-CkFQyNnq.js";import"./index-tw96ehRc.js";import"./index-CCR2lYij.js";import"./index-BY5__r84.js";import"./data-BmrgGS3o.js";import"./index-D-C93Nvq.js";import"./index-CJarYrt1.js";import"./index-fVV7Rkq3.js";import"./index-BQ_vQBf9.js";import"./ShellThemeBridge-D08UnP7u.js";const p=`import { TopBar } from '@ds/business';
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
