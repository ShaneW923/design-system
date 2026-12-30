import{r as n,j as e}from"./Story-0KeztqQK.js";import{ScenePage as d}from"./ScenePage-OSU9KGrB.js";import{S as c,R as u}from"./ShellExamples-CzDBayqF.js";import{O as h}from"./OpenExample-Dg3uUkxz.js";import{F as b}from"./DocPage-DJNgJnzv.js";import{P as x}from"./DocSite-DVMOpB3F.js";import{a as f}from"./AppShell-n4OcFrrP.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./follow-CnpPpc0A.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./index-BigMI-x9.js";import"./TopBar-Rkkrg7tx.js";import"./GlobalSearch-CZSMuQWD.js";import"./nav-DaFkw2Zu.js";import"./index-jb_vTbXB.js";import"./index-NBUwBGqp.js";import"./index-DAg5fBB5.js";import"./UserMenu-JNJvYN8i.js";import"./confirm-BBOQE3fL.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-Bup1azeT.js";import"./index-edF17HQ5.js";import"./NotificationPopover-afDPuYY7.js";import"./ListView-DZNAqwNB.js";import"./OverflowTip-E1boOJAE.js";import"./EmptyValue-B5uukTwd.js";import"./index-C4wOwn1d.js";import"./index.es-BS8qIsF-.js";import"./index-Cdwk910x.js";import"./index-DLWFLj4q.js";import"./index-CK35PzkS.js";import"./Person-CdNs1e9P.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./index-CuMZxxsQ.js";import"./index-Br80g08Q.js";import"./ShellBadge-DXzdDPhD.js";import"./index-CCsKSGAq.js";import"./index-BVBxOEi3.js";import"./ResultPage-CpeY8fYZ.js";import"./index-BvmbQrdF.js";import"./index-DZ1eyC1d.js";import"./index-CqKo2f5b.js";import"./index-DyrQ0oAT.js";import"./data-0bgWNcK3.js";import"./index-D5xXYXXQ.js";import"./index-la3X4mTf.js";import"./index-CNjok9Fl.js";import"./index-F4mCCk4B.js";import"./Stage-CDRhNugd.js";const s=[["side-page","顶部与侧边"],["top-page","顶部导航"],["mix-page","混合导航"],["dual-page","双列导航"]];function v(){const[t,i]=n.useState(0),[r,p]=s[t],o="业务组件-应用框架--"+r;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"site-pills",role:"group","aria-label":"布局",children:[s.map(([l,a],m)=>e.jsx("button",{onClick:()=>i(m),"aria-pressed":t===m,children:a},l)),e.jsx(b,{id:o})]}),e.jsx(x,{id:o,title:p},o)]})}const j=`import { AppShell } from '@ds/business';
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
  const current = items
    .flatMap((item) => item.children ?? [item])
    .find((item) => item.key === active);
  return (
    <AppShell
      items={items}
      activeKey={active}
      onNavigate={setActive}
      persistKey={false}
      style={{ height: 340 }}
    >
      <div style={{ padding: 24 }}>
        当前页面 · {current?.label}
      </div>
    </AppShell>
  );
}
`;function y(){const t=[{key:"work",label:"工作台"},{key:"team",label:"团队",children:[{key:"members",label:"成员管理"},{key:"roles",label:"角色管理"}]}],[i,r]=n.useState("members");return e.jsx(f,{items:t,activeKey:i,onNavigate:r})}const k={title:"整体外壳 AppShell",parts:["AppShell","AppBreadcrumb"],scenes:[{name:"侧边布局",note:"顶栏和左侧菜单围住内容区，切换模块时保留同一组导航入口。",id:"业务组件-应用框架--side-page",find:".ds-app-shell",link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(h,{name:"AppShell"})}),code:j,anatomy:[{find:".ds-shell-topbar",name:"顶栏",need:"必有",note:"产品和全局入口集中在顶部"},{find:".ds-shell-sidenav",name:"侧边导航",need:"自动",note:"根据布局显示模块树"},{find:".ds-shell-breadcrumb",name:"面包屑",need:"自动",note:"按当前路径显示层级"},{find:".ds-shell-page",name:"内容区",need:"必有",note:"承载选中的业务页面"}],states:[{title:"键盘跳到主要内容",note:"按 Tab 先出现「跳到主要内容」，不用逐个经过菜单。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(c,{})})},{title:"无法访问的页面",note:"没有权限、地址不存在、加载失败分别说明原因和下一步。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(u,{})})},{title:"四种布局",note:"切换布局对照导航所占空间。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(v,{})})},{title:"面包屑返回上级",note:"点击上级名称，查看所属模块的路径。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(y,{})})}],fit:["多个模块共享账号和导航","子页面需要显示所在层级"],unfit:["独立短表单，用页面容器","只需切换配置区，用设置布局"],rules:[["菜单较多用侧边布局","纵向容纳更多选项"],["少量一级入口放顶部","给正文保留宽度"],["一级少且子项多用混合布局","分开选择模块和页面"]]};function He(){return e.jsx(d,{guide:k})}export{He as Page};
