import{j as e}from"./Story-DSuaXLQp.js";import{O as o}from"./OpenExample-DZYiS-U-.js";import{ScenePage as m}from"./ScenePage-Bv4fkPV4.js";import{H as n}from"./ShellExamples-C_yl0Dc8.js";import{S as s}from"./ShellCase-CcL0HM4p.js";import t from"./GlobalSearch-GGDstBHo.js";import"./Stage-B-rznIWq.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./WorkbenchCard-Dxl0ZBkX.js";import"./AppShell-CQ91NGQa.js";import"./ShellBadge-CTV9F0oF.js";import"./OverflowTip-BU2K9Anq.js";import"./nav-DaFkw2Zu.js";import"./index-DzmlCXiB.js";import"./TopBar-DIiYcJQl.js";import"./GlobalSearch-ElVfnGdT.js";import"./index-BiG0EVB5.js";import"./UserMenu-Ck52bJEJ.js";import"./index-BnHV2XZf.js";import"./NotificationPopover-BcV5aqzZ.js";import"./ListView-RheSpmqW.js";import"./index-5q0QLq78.js";import"./index.es-BS8qIsF-.js";import"./index-Dq5QBmbp.js";import"./index-DEIxruv6.js";import"./index-CwEBmiEV.js";import"./ResultPage-B8Dl6fXK.js";import"./index-8F8VavKg.js";import"./index-s34Q39AQ.js";import"./index-jc3K81CO.js";import"./index-DhTcYSqC.js";import"./data-CNrjTK6Q.js";import"./index-q7CrU8kp.js";import"./index-DmEhQAEG.js";import"./index-CX8MV6Vv.js";import"./index-DEjYn6ld.js";import"./ShellThemeBridge-D__Vjyu0.js";const p=`import { TopBar } from '@ds/business';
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
`,a={title:"顶栏 TopBar",parts:["TopBar","TopNav","GlobalSearch"],scenes:[{name:"侧边布局",note:"固定在内容区上方，切换业务模块后仍可找到搜索和账号入口。",id:"业务组件-应用框架--side-page",find:".ds-shell-topbar",link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(o,{name:"TopBar"})}),code:p,anatomy:[{find:".ds-shell-brand",name:"品牌区",need:"必有",note:"标明当前产品"},{find:".ds-shell-top-tools",name:"工具区",need:"必有",note:"集中搜索和常用入口"}],states:[{title:"侧边布局和顶部布局",note:"侧边布局只放品牌，顶部布局再加一级菜单。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(e.Fragment,{children:e.jsx(s,{children:(i,r)=>e.jsx(n,{theme:i,onThemeChange:r})})})})},{title:"搜索页面",note:"输入「成员」，用方向键选择结果，按回车定位。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})})},{title:"没有可访问的页面",note:"没有可访问入口时不返回无权限页面。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{empty:!0})})}],fit:["多页面共享搜索","需要统一产品和用户入口"],unfit:["只显示页标题，用页面容器","只处理记录，用操作栏"],rules:[["顶栏高 56 像素","统一页面起点"],["常用图标最多三个","留出搜索空间"],["搜索只列可访问页面","避免进入后无权操作"]]};function te(){return e.jsx(m,{guide:a})}export{te as Page};
