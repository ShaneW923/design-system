import{j as t}from"./Story-0KeztqQK.js";import{O as e}from"./OpenExample-Dg3uUkxz.js";import{ScenePage as m}from"./ScenePage-OSU9KGrB.js";import{H as p}from"./ShellExamples-CzDBayqF.js";import{S as n}from"./ShellCase-GjPuIYmH.js";import i from"./GlobalSearch-BpVoJcMI.js";import"./Stage-CDRhNugd.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./index-BigMI-x9.js";import"./AppShell-n4OcFrrP.js";import"./ShellBadge-DXzdDPhD.js";import"./index-CCsKSGAq.js";import"./OverflowTip-E1boOJAE.js";import"./nav-DaFkw2Zu.js";import"./index-NBUwBGqp.js";import"./TopBar-Rkkrg7tx.js";import"./GlobalSearch-CZSMuQWD.js";import"./index-jb_vTbXB.js";import"./index-DAg5fBB5.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-Br80g08Q.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./UserMenu-JNJvYN8i.js";import"./confirm-BBOQE3fL.js";import"./modal-230hj-fW.js";import"./index-Bup1azeT.js";import"./index-edF17HQ5.js";import"./NotificationPopover-afDPuYY7.js";import"./ListView-DZNAqwNB.js";import"./EmptyValue-B5uukTwd.js";import"./index-C4wOwn1d.js";import"./index.es-BS8qIsF-.js";import"./index-Cdwk910x.js";import"./index-DLWFLj4q.js";import"./index-CK35PzkS.js";import"./Person-CdNs1e9P.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./index-CJ2pMJS1.js";import"./index-BWSxdH3f.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./index-CuMZxxsQ.js";import"./index-BVBxOEi3.js";import"./ResultPage-CpeY8fYZ.js";import"./index-BvmbQrdF.js";import"./index-DZ1eyC1d.js";import"./index-CqKo2f5b.js";import"./index-DyrQ0oAT.js";import"./data-0bgWNcK3.js";import"./index-D5xXYXXQ.js";import"./index-la3X4mTf.js";import"./index-CNjok9Fl.js";import"./index-F4mCCk4B.js";import"./ShellThemeBridge-I47I9Sn5.js";const s=`import { TopBar } from '@ds/business';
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
`,a={title:"顶栏 TopBar",parts:["TopBar","TopNav","GlobalSearch"],scenes:[{name:"侧边布局",note:"固定在内容区上方，切换业务模块后仍可找到搜索和账号入口。",id:"业务组件-应用框架--side-page",find:".ds-shell-topbar",link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{name:"TopBar"})}),code:s,anatomy:[{find:".ds-shell-brand",name:"品牌区",need:"必有",note:"标明当前产品"},{find:".ds-shell-top-tools",name:"工具区",need:"必有",note:"集中搜索和常用入口"}],states:[{title:"侧边布局和顶部布局",note:"侧边布局只放品牌，顶部布局再加一级菜单。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(t.Fragment,{children:t.jsx(n,{children:(r,o)=>t.jsx(p,{theme:r,onThemeChange:o})})})})},{title:"搜索页面",note:"输入「成员」，用方向键选择结果，按回车定位。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(i,{})})},{title:"没有可访问的页面",note:"没有可访问入口时不返回无权限页面。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(i,{empty:!0})})}],fit:["多页面共享搜索","需要统一产品和用户入口"],unfit:["只显示页标题，用页面容器","只处理记录，用操作栏"],rules:[["顶栏高 56 像素","统一页面起点"],["常用图标最多三个","留出搜索空间"],["搜索只列可访问页面","避免进入后无权操作"]]};function Pt(){return t.jsx(m,{guide:a})}export{Pt as Page};
