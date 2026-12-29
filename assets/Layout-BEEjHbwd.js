import{j as e,aT as o,r as i,B as y,aU as c,d as x}from"./Story-DT2heVNY.js";import{I as m}from"./index-BlOcJmaY.js";import{I as h}from"./index-B99V5has.js";function g(){return e.jsxs(o,{style:{width:"92%",border:"1px solid var(--ds-color-border-medium)"},children:[e.jsx(o.Header,{style:{padding:"var(--ds-space-12)",borderBottom:"1px solid var(--ds-color-border-medium)"},children:"项目中心"}),e.jsxs(o,{children:[e.jsx(o.Sider,{width:96,style:{padding:"var(--ds-space-12)",boxShadow:"none"},children:"导航"}),e.jsx(o.Content,{style:{padding:"var(--ds-space-12)",minHeight:120,background:"var(--ds-color-background-secondary)"},children:"近期项目"})]})]})}const L=`import { Layout } from '@ds/react-arco';

export default function Example() {
  return (
    <Layout>
      <Layout.Header>项目中心</Layout.Header>
      <Layout>
        <Layout.Sider width={220}>导航</Layout.Sider>
        <Layout.Content>近期项目</Layout.Content>
      </Layout>
    </Layout>
  );
}
`;function j({initial:t}){const[r,l]=i.useState(t),[n,u]=i.useState("工作台"),s=[["工作台",e.jsx(m,{}),"近期项目","订单中心"],["成员",e.jsx(h,{}),"团队成员","林宁、陈晨"],["设置",e.jsx(x,{}),"项目权限","团队可见"]],d=s.find(([a])=>a===n);return e.jsxs(o,{style:{border:"1px solid var(--ds-color-border-weak)",borderRadius:"var(--ds-radius-8)",overflow:"hidden"},children:[e.jsxs(o.Header,{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"var(--ds-space-8) var(--ds-space-12)",background:"var(--ds-color-background-primary)",borderBottom:"1px solid var(--ds-color-border-weak)"},children:[e.jsx("strong",{children:"项目中心"}),e.jsx(y,{type:"text",size:"small","aria-expanded":!r,onClick:()=>l(!r),children:r?"展开侧栏":"收起侧栏"})]}),e.jsxs(o,{children:[e.jsx(o.Sider,{collapsible:!0,trigger:null,collapsed:r,width:116,collapsedWidth:48,style:{boxShadow:"none",background:"var(--ds-color-background-primary)"},children:e.jsx(c,{selectedKeys:[n],onClickMenuItem:u,children:s.map(([a,p])=>e.jsxs(c.Item,{children:[p,a]},a))})}),e.jsxs(o.Content,{style:{minHeight:162,background:"var(--ds-color-background-secondary)",padding:"var(--ds-space-16)"},children:[e.jsx("strong",{children:d[2]}),e.jsx("p",{children:d[3]})]})]})]})}const k={name:"Layout",source:"import { Layout } from '@ds/react-arco';",preview:e.jsx(g,{}),code:L,note:"把顶栏、侧栏和主内容放进独立区域。",skip:["侧边栏布局"],groups:[{minWidth:310,interactive:!0,prop:"collapsed",title:"侧栏初始状态",items:[!1,!0].map(t=>[t?"默认收起":"默认展开",`<Layout><Layout.Header>项目中心{toggle}</Layout.Header><Layout><Layout.Sider collapsible trigger={null} collapsed={${t}} width={116} collapsedWidth={48}>{menu}</Layout.Sider><Layout.Content>{content}</Layout.Content></Layout></Layout>`,e.jsx(j,{initial:t})])}]};export{k as default};
