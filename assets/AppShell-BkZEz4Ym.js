import{r as m,j as e}from"./Story-qSltfjsK.js";import{ScenePage as d}from"./ScenePage-DhLaKE0P.js";import{S as c,R as u}from"./ShellExamples-B1N0kbqw.js";import{O as h}from"./OpenExample-BkfkVpSh.js";import{F as b}from"./DocPage-CM7g6hoX.js";import{P as x}from"./document-B5AMh8lQ.js";import{a as f}from"./AppShell-TQkwlDXt.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./follow-CnpPpc0A.js";import"./WorkbenchCard-Dwnp5M0j.js";import"./TopBar-CKhH0xAU.js";import"./GlobalSearch-DlurmUe9.js";import"./nav-DaFkw2Zu.js";import"./index-Cvr5yPbp.js";import"./index-CcLKug2y.js";import"./UserMenu-C35yw5wj.js";import"./NotificationPopover-QDwGOMVD.js";import"./ListView-ttcnAlaW.js";import"./OverflowTip-B4_zMOve.js";import"./index-jPfjKNX_.js";import"./index.es-BS8qIsF-.js";import"./index-6jVi_Mj0.js";import"./index-ksDAeVHb.js";import"./ShellBadge-CIvcdjOJ.js";import"./index-B-43o9B_.js";import"./ResultPage-Bz3-8m8-.js";import"./index-C1d3HEz9.js";import"./index-Bnekka9O.js";import"./index-DGU3Yuik.js";import"./index-D0gvyCrF.js";import"./data-Dr_k2RPG.js";import"./index-Bxn5FGe9.js";import"./index-yxwEMsJi.js";import"./index-Cm8wpcuU.js";import"./index-Bf2qGQtF.js";import"./Stage-CFMHNntL.js";const o=[["side-page","顶部与侧边"],["top-page","顶部导航"],["mix-page","混合导航"],["dual-page","双列导航"]];function v(){const[t,i]=m.useState(0),[s,l]=o[t],r="业务组件-应用框架--"+s;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"site-pills",role:"group","aria-label":"布局",children:[o.map(([a,p],n)=>e.jsx("button",{onClick:()=>i(n),"aria-pressed":t===n,children:p},a)),e.jsx(b,{id:r})]}),e.jsx(x,{id:r,title:l},r)]})}const j=`import { AppShell } from '@ds/business';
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
`;function y(){const t=[{key:"work",label:"工作台"},{key:"team",label:"团队",children:[{key:"members",label:"成员管理"},{key:"roles",label:"角色管理"}]}],[i,s]=m.useState("members");return e.jsx(f,{items:t,activeKey:i,onNavigate:s})}const k={title:"整体外壳 AppShell",parts:["AppShell","AppBreadcrumb"],scenes:[{name:"侧边布局",note:"顶栏和左侧菜单围住内容区，切换模块时保留同一组导航入口。",id:"业务组件-应用框架--side-page",find:".ds-app-shell",link:"/pattern/personal-workbench",width:1360,fill:!0}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(h,{name:"AppShell"})}),code:j,anatomy:[{find:".ds-shell-topbar",name:"顶栏",need:"必有",note:"产品和全局入口集中在顶部"},{find:".ds-shell-sidenav",name:"侧边导航",need:"自动",note:"根据布局显示模块树"},{find:".ds-shell-breadcrumb",name:"面包屑",need:"自动",note:"按当前路径显示层级"},{find:".ds-shell-page",name:"内容区",need:"必有",note:"承载选中的业务页面"}],states:[{title:"键盘跳到主要内容",note:"按 Tab 先出现「跳到主要内容」，不用逐个经过菜单。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(c,{})})},{title:"无法访问的页面",note:"没有权限、地址不存在、加载失败分别说明原因和下一步。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(u,{})})},{title:"四种布局",note:"切换布局对照导航所占空间。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(v,{})})},{title:"面包屑返回上级",note:"点击上级名称，查看所属模块的路径。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(y,{})})}],fit:["多个模块共享账号和导航","子页面需要显示所在层级"],unfit:["独立短表单，用页面容器","只需切换配置区，用设置布局"],rules:[["菜单较多用侧边布局","纵向容纳更多选项"],["少量一级入口放顶部","给正文保留宽度"],["一级少且子项多用混合布局","分开选择模块和页面"]]};function de(){return e.jsx(d,{guide:k})}export{de as Page};
