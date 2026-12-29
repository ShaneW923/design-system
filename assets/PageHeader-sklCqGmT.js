import{j as e,aD as t,M as o,r as i,aV as d,B as l}from"./Story-DT2heVNY.js";function p(){return e.jsxs(t,{style:{width:"100%"},title:"客户详情",subTitle:"C10001",backIcon:!0,onBack:()=>o.info("返回客户列表"),children:[e.jsx("p",{children:"星河科技 · 负责人 林宁"}),e.jsx("p",{children:"已签约　杭州"})]})}const m=`import { PageHeader, Message } from '@ds/react-arco';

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
`;function u({path:a}){const[r,n]=i.useState(!1),c=["客户管理","客户列表","详情"].map(s=>e.jsx(d.Item,{children:s},s));return e.jsxs(t,{style:{paddingBlock:"var(--ds-space-12)"},title:"星河科技",backIcon:!0,onBack:()=>o.info("返回客户列表"),breadcrumb:a?{children:c}:void 0,extra:e.jsx(l,{size:"small",type:r?"secondary":"primary","aria-pressed":r,onClick:()=>n(!r),children:r?"已关注":"关注"}),children:[e.jsx("strong",{children:"客户编号 C10001"}),e.jsx("div",{style:{marginTop:"var(--ds-space-6)"},children:"负责人 林宁 · 杭州 · 已签约"})]})}const x={name:"PageHeader",source:"import { PageHeader, Message } from '@ds/react-arco';",preview:e.jsx(p,{}),code:m,note:"详情标题旁同时提供返回箭头和事件。",skip:["标题与返回","面包屑路径"],groups:[{minWidth:312,interactive:!0,prop:"breadcrumb",title:"导航路径",items:[!1,!0].map(a=>[a?"带面包屑":"基础页头",`<PageHeader title="星河科技" backIcon onBack={goBack}${a?" breadcrumb={{children:crumbs}}":""} extra={follow}>{details}</PageHeader>`,e.jsx(u,{path:a})])}]};export{x as default};
