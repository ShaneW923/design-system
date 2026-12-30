import{r as n,j as t}from"./Story-0KeztqQK.js";import{ScenePage as p}from"./ScenePage-OSU9KGrB.js";import{M as s}from"./ShellExamples-CzDBayqF.js";import{S as a}from"./AppShell-n4OcFrrP.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./index-BigMI-x9.js";import"./TopBar-Rkkrg7tx.js";import"./GlobalSearch-CZSMuQWD.js";import"./nav-DaFkw2Zu.js";import"./index-jb_vTbXB.js";import"./index-NBUwBGqp.js";import"./index-DAg5fBB5.js";import"./UserMenu-JNJvYN8i.js";import"./confirm-BBOQE3fL.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-Bup1azeT.js";import"./index-edF17HQ5.js";import"./NotificationPopover-afDPuYY7.js";import"./ListView-DZNAqwNB.js";import"./OverflowTip-E1boOJAE.js";import"./EmptyValue-B5uukTwd.js";import"./index-C4wOwn1d.js";import"./index.es-BS8qIsF-.js";import"./index-Cdwk910x.js";import"./index-DLWFLj4q.js";import"./index-CK35PzkS.js";import"./Person-CdNs1e9P.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./index-CuMZxxsQ.js";import"./index-Br80g08Q.js";import"./ShellBadge-DXzdDPhD.js";import"./index-CCsKSGAq.js";import"./index-BVBxOEi3.js";import"./ResultPage-CpeY8fYZ.js";import"./index-BvmbQrdF.js";import"./index-DZ1eyC1d.js";import"./index-CqKo2f5b.js";import"./index-DyrQ0oAT.js";import"./data-0bgWNcK3.js";import"./index-D5xXYXXQ.js";import"./index-la3X4mTf.js";import"./index-CNjok9Fl.js";import"./index-F4mCCk4B.js";function e({mode:i="accordion"}){const o=[{key:"work",label:"工作台"},{key:"team",label:"团队",children:[{key:"members",label:"成员管理"},{key:"roles",label:"角色管理"}]}],[r,m]=n.useState("members");return t.jsx(a,{variant:i,items:o,activeKey:r,onNavigate:m})}const l=`import { SideNav } from '@ds/business';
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
`,d={title:"侧边导航 SideNav",parts:["SideNav"],scenes:[{name:"侧边布局",note:"放在内容左侧，二级页面切换时能看见所属模块。",id:"业务组件-应用框架--side-page",find:".ds-shell-sidenav",link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{})}),code:l,anatomy:[{find:".ds-shell-menu",name:"菜单",need:"必有",note:"容纳各级入口"},{find:".ds-shell-nav-label",name:"菜单名",need:"必有",note:"指明目标页面"},{find:".ds-shell-nav-chevron",name:"展开标记",need:"自动",note:"提示还有子页面"}],states:[{title:"四种形式",note:"比较折叠、分组、双列和图标导航。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(s,{})})},{title:"收起后只剩图标",note:"图标模式可展开下级菜单。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{mode:"collapsed"})})}],fit:["一级菜单数量较多","同组页面频繁切换"],unfit:["少量一级页，用顶栏","页面内跳转，用锚点布局"],rules:[["最多两级","减少嵌套查找"],["隐藏不可访问项","避免无效入口"],["收起仍能进入子页","节省宽度不损失功能"]]};function Pt(){return t.jsx(p,{guide:d})}export{Pt as Page};
