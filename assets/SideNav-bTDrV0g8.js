import{r as m,j as e}from"./Story-BExv71Oe.js";import{ScenePage as s}from"./ScenePage-WO_16eDY.js";import{M as a}from"./ShellExamples-D2cAoaty.js";import{S as p}from"./AppShell-CA6xXI1t.js";import"./props-DeTBMa4e.js";import"./Article-JelCrgqs.js";import"./document-lwFbIF42.js";import"./button-Cq1_jFoO.js";import"./Probe-DMr1nGbp.js";import"./DocPage-Bewg8pOg.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-gl2AR4Kr.js";import"./WorkbenchCard-PQEOqEEj.js";import"./TopBar-D2BQT6xM.js";import"./GlobalSearch-sdaaf3ED.js";import"./nav-DaFkw2Zu.js";import"./index-D9XNCniY.js";import"./index-BTDW_HMa.js";import"./UserMenu-B5ZL0WQk.js";import"./confirm-DFr4QxH6.js";import"./index-DM3rHupX.js";import"./NotificationPopover-DewM0mdB.js";import"./ListView-AwWaAMYX.js";import"./OverflowTip-GNXh_4p5.js";import"./index-C9mOtDw_.js";import"./index.es-BS8qIsF-.js";import"./index-iwIWMBo6.js";import"./index-Doi3oi7I.js";import"./ShellBadge-C1GCSRZj.js";import"./index-D69AoWa5.js";import"./ResultPage-CszJ2qtY.js";import"./index-CkFQyNnq.js";import"./index-tw96ehRc.js";import"./index-CCR2lYij.js";import"./index-BY5__r84.js";import"./data-BmrgGS3o.js";import"./index-D-C93Nvq.js";import"./index-CJarYrt1.js";import"./index-fVV7Rkq3.js";import"./index-BQ_vQBf9.js";function t({mode:i="accordion"}){const o=[{key:"work",label:"工作台"},{key:"team",label:"团队",children:[{key:"members",label:"成员管理"},{key:"roles",label:"角色管理"}]}],[n,r]=m.useState("members");return e.jsx(p,{variant:i,items:o,activeKey:n,onNavigate:r})}const l=`import { SideNav } from '@ds/business';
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
