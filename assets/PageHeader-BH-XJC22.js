import{j as e,M as s,r as c,B as d}from"./Story-0KeztqQK.js";import{P as o}from"./index-CJ2pMJS1.js";import{B as l}from"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";function p(){return e.jsxs(o,{style:{width:"100%"},title:"客户详情",subTitle:"C10001",backIcon:!0,onBack:()=>s.info("返回客户列表"),children:[e.jsx("p",{children:"星河科技 · 负责人 林宁"}),e.jsx("p",{children:"已签约　杭州"})]})}const m=`import { PageHeader, Message } from '@ds/react-arco';

export default function Example() {
  return (
    <PageHeader
      style={{ width: '100%' }}
      title="客户详情"
      subTitle="C10001"
      backIcon
      onBack={() => Message.info('返回客户列表')}
    >
      <p>星河科技 · 负责人 林宁</p>
      <p>已签约　杭州</p>
    </PageHeader>
  );
}
`;function u({path:r}){const[a,n]=c.useState(!1),i=["客户管理","客户列表","详情"].map(t=>e.jsx(l.Item,{children:t},t));return e.jsxs(o,{style:{paddingBlock:"var(--ds-space-12)"},title:"星河科技",backIcon:!0,onBack:()=>s.info("返回客户列表"),breadcrumb:r?{children:i}:void 0,extra:e.jsx(d,{size:"small",type:a?"secondary":"primary","aria-pressed":a,onClick:()=>n(!a),children:a?"已关注":"关注"}),children:[e.jsx("strong",{children:"客户编号 C10001"}),e.jsx("div",{style:{marginTop:"var(--ds-space-6)"},children:"负责人 林宁 · 杭州 · 已签约"})]})}const j={name:"PageHeader",source:"import { PageHeader, Message } from '@ds/react-arco';",preview:e.jsx(p,{}),code:m,note:"详情标题旁同时提供返回箭头和事件。",skip:["标题与返回","面包屑路径"],groups:[{minWidth:312,interactive:!0,prop:"breadcrumb",title:"导航路径",items:[!1,!0].map(r=>[r?"带面包屑":"基础页头",`<PageHeader title="星河科技" backIcon onBack={goBack}${r?" breadcrumb={{children:crumbs}}":""} extra={follow}>{details}</PageHeader>`,e.jsx(u,{path:r})])}]};export{j as default};
