import{r as m,j as e}from"./Story-DSuaXLQp.js";import{ScenePage as s}from"./ScenePage-Bv4fkPV4.js";import{M as a}from"./ShellExamples-C_yl0Dc8.js";import{S as l}from"./AppShell-CQ91NGQa.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./WorkbenchCard-Dxl0ZBkX.js";import"./TopBar-DIiYcJQl.js";import"./GlobalSearch-ElVfnGdT.js";import"./nav-DaFkw2Zu.js";import"./index-BiG0EVB5.js";import"./index-DzmlCXiB.js";import"./UserMenu-Ck52bJEJ.js";import"./index-BnHV2XZf.js";import"./NotificationPopover-BcV5aqzZ.js";import"./ListView-RheSpmqW.js";import"./OverflowTip-BU2K9Anq.js";import"./index-5q0QLq78.js";import"./index.es-BS8qIsF-.js";import"./index-Dq5QBmbp.js";import"./index-DEIxruv6.js";import"./ShellBadge-CTV9F0oF.js";import"./index-CwEBmiEV.js";import"./ResultPage-B8Dl6fXK.js";import"./index-8F8VavKg.js";import"./index-s34Q39AQ.js";import"./index-jc3K81CO.js";import"./index-DhTcYSqC.js";import"./data-CNrjTK6Q.js";import"./index-q7CrU8kp.js";import"./index-DmEhQAEG.js";import"./index-CX8MV6Vv.js";import"./index-DEjYn6ld.js";function t({mode:i="accordion"}){const o=[{key:"work",label:"工作台"},{key:"team",label:"团队",children:[{key:"members",label:"成员管理"},{key:"roles",label:"角色管理"}]}],[n,r]=m.useState("members");return e.jsx(l,{variant:i,items:o,activeKey:n,onNavigate:r})}const p=`import { SideNav } from '@ds/business';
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
`,d={title:"侧边导航 SideNav",parts:["SideNav"],scenes:[{name:"侧边布局",note:"放在内容左侧，二级页面切换时能看见所属模块。",id:"业务组件-应用框架--side-page",find:".ds-shell-sidenav",link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})}),code:p,anatomy:[{find:".ds-shell-menu",name:"菜单",need:"必有",note:"容纳各级入口"},{find:".ds-shell-nav-label",name:"菜单名",need:"必有",note:"指明目标页面"},{find:".ds-shell-nav-chevron",name:"展开标记",need:"自动",note:"提示还有子页面"}],states:[{title:"四种形式",note:"比较折叠、分组、双列和图标导航。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{})})},{title:"收起后只剩图标",note:"图标模式可展开下级菜单。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{mode:"collapsed"})})}],fit:["一级菜单数量较多","同组页面频繁切换"],unfit:["少量一级页，用顶栏","页面内跳转，用锚点布局"],rules:[["最多两级","减少嵌套查找"],["隐藏不可访问项","避免无效入口"],["收起仍能进入子页","节省宽度不损失功能"]]};function _(){return e.jsx(s,{guide:d})}export{_ as Page};
