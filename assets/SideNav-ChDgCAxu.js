import{r as m,j as e}from"./Story-DT2heVNY.js";import{ScenePage as s}from"./ScenePage-D8Dro72y.js";import{M as a}from"./ShellExamples-B7y6He4j.js";import{S as p}from"./AppShell-PP_oPwUU.js";import"./props-DeTBMa4e.js";import"./Article-B1eM-J3y.js";import"./document-BTUGcspV.js";import"./button-MdeLGieb.js";import"./Probe-DAjOaphx.js";import"./DocPage-jXiPm0Qr.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-BsdaB4do.js";import"./WorkbenchCard-CuSuSyyj.js";import"./TopBar-B0m2iJSx.js";import"./GlobalSearch-BpHaSrxu.js";import"./nav-DaFkw2Zu.js";import"./index-Dy23nZfg.js";import"./index-D1Hnd-LT.js";import"./UserMenu-Bc59bbAH.js";import"./confirm-DdFkXzNi.js";import"./index-BivjB6Xl.js";import"./NotificationPopover-BIq8_gn0.js";import"./ListView-DwwhrFEA.js";import"./OverflowTip-CpV5wixZ.js";import"./index-D7LxnAmV.js";import"./index.es-BS8qIsF-.js";import"./index-BC_E2FXb.js";import"./index-GyD40zsR.js";import"./ShellBadge-BB7pfIX-.js";import"./index-0hEG4jMI.js";import"./ResultPage-B4F9UYZy.js";import"./index-PX_Uzvr7.js";import"./index-CvA2qKdR.js";import"./index-CjrT9_ef.js";import"./index-BPNSTU9t.js";import"./data-CDqdB7Vz.js";import"./index-Ba6m2nAY.js";import"./index-Drkve4Z8.js";import"./index-wnM9M47d.js";import"./index-BtbyKzt1.js";function t({mode:i="accordion"}){const o=[{key:"work",label:"工作台"},{key:"team",label:"团队",children:[{key:"members",label:"成员管理"},{key:"roles",label:"角色管理"}]}],[n,r]=m.useState("members");return e.jsx(p,{variant:i,items:o,activeKey:n,onNavigate:r})}const l=`import { SideNav } from '@ds/business';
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
