import{r as m,j as e}from"./Story-BymA7jlQ.js";import{ScenePage as s}from"./ScenePage-DuDLJHcD.js";import{M as a}from"./ShellExamples-t8eE_2CZ.js";import{S as p}from"./AppShell-CqFUV4AM.js";import"./props-DeTBMa4e.js";import"./Article-CwMEcFAh.js";import"./document-xXZT4U1X.js";import"./button-BITHnOEL.js";import"./Probe-_bh6GtAM.js";import"./DocPage-_tAZtUkF.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-Bn2ZVd09.js";import"./WorkbenchCard-DasJ9j5T.js";import"./TopBar-BDaC-Dpf.js";import"./GlobalSearch-BRYomm44.js";import"./nav-DaFkw2Zu.js";import"./index-DG9nREz_.js";import"./index-C5FwdY8w.js";import"./UserMenu-BH_PW8K9.js";import"./confirm-VQ7HDEvE.js";import"./index-gaoqhihv.js";import"./NotificationPopover-D9fS1QdI.js";import"./ListView-CpDtFOHo.js";import"./OverflowTip-CNHx2Lmb.js";import"./index-BUVKOyEB.js";import"./index.es-BS8qIsF-.js";import"./index-C0qK5ob3.js";import"./index-B7Mut7OZ.js";import"./ShellBadge-qWZvfirI.js";import"./index-7Si0Zveq.js";import"./ResultPage-vfjkhwn0.js";import"./index-DE4WP9kt.js";import"./index-DRLCjbyz.js";import"./index-DW8UXbbT.js";import"./index-o7qwInP8.js";import"./data-Df7GU65g.js";import"./index-CJ7fwhLo.js";import"./index-D_2JDeRy.js";import"./index-DX5OypLy.js";import"./index-roaLu-fl.js";function t({mode:i="accordion"}){const o=[{key:"work",label:"工作台"},{key:"team",label:"团队",children:[{key:"members",label:"成员管理"},{key:"roles",label:"角色管理"}]}],[n,r]=m.useState("members");return e.jsx(p,{variant:i,items:o,activeKey:n,onNavigate:r})}const l=`import { SideNav } from '@ds/business';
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
