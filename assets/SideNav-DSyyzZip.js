import{r as m,j as e}from"./Story-qSltfjsK.js";import{ScenePage as s}from"./ScenePage-DhLaKE0P.js";import{M as a}from"./ShellExamples-B1N0kbqw.js";import{S as p}from"./AppShell-TQkwlDXt.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./WorkbenchCard-Dwnp5M0j.js";import"./TopBar-CKhH0xAU.js";import"./GlobalSearch-DlurmUe9.js";import"./nav-DaFkw2Zu.js";import"./index-Cvr5yPbp.js";import"./index-CcLKug2y.js";import"./UserMenu-C35yw5wj.js";import"./NotificationPopover-QDwGOMVD.js";import"./ListView-ttcnAlaW.js";import"./OverflowTip-B4_zMOve.js";import"./index-jPfjKNX_.js";import"./index.es-BS8qIsF-.js";import"./index-6jVi_Mj0.js";import"./index-ksDAeVHb.js";import"./ShellBadge-CIvcdjOJ.js";import"./index-B-43o9B_.js";import"./ResultPage-Bz3-8m8-.js";import"./index-C1d3HEz9.js";import"./index-Bnekka9O.js";import"./index-DGU3Yuik.js";import"./index-D0gvyCrF.js";import"./data-Dr_k2RPG.js";import"./index-Bxn5FGe9.js";import"./index-yxwEMsJi.js";import"./index-Cm8wpcuU.js";import"./index-Bf2qGQtF.js";function t({mode:i="accordion"}){const o=[{key:"work",label:"工作台"},{key:"team",label:"团队",children:[{key:"members",label:"成员管理"},{key:"roles",label:"角色管理"}]}],[n,r]=m.useState("members");return e.jsx(p,{variant:i,items:o,activeKey:n,onNavigate:r})}const l=`import { SideNav } from '@ds/business';
import { useState } from 'react';
export default function Example({
  mode = 'accordion',
}: {
  mode?: 'dual' | 'collapsed' | 'accordion';
}) {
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
    <SideNav
      variant={mode}
      items={items}
      activeKey={active}
      onNavigate={setActive}
    />
  );
}
`,d={title:"侧边导航 SideNav",parts:["SideNav"],scenes:[{name:"侧边布局",note:"放在内容左侧，二级页面切换时能看见所属模块。",id:"业务组件-应用框架--side-page",find:".ds-shell-sidenav",link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})}),code:l,anatomy:[{find:".ds-shell-menu",name:"菜单",need:"必有",note:"容纳各级入口"},{find:".ds-shell-nav-label",name:"菜单名",need:"必有",note:"指明目标页面"},{find:".ds-shell-nav-chevron",name:"展开标记",need:"自动",note:"提示还有子页面"}],states:[{title:"四种形式",note:"比较折叠、分组、双列和图标导航。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{})})},{title:"收起后只剩图标",note:"图标模式可展开下级菜单。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{mode:"collapsed"})})}],fit:["一级菜单数量较多","同组页面频繁切换"],unfit:["少量一级页，用顶栏","页面内跳转，用锚点布局"],rules:[["最多两级","减少嵌套查找"],["隐藏不可访问项","避免无效入口"],["收起仍能进入子页","节省宽度不损失功能"]]};function $(){return e.jsx(s,{guide:d})}export{$ as Page};
