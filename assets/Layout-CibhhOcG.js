import{j as o,aT as e,r as i,B as p,aU as l,d as m}from"./Story-DSuaXLQp.js";import{I as x}from"./index-_h78b_H0.js";import{I as L}from"./index-DniFFELR.js";function g(){return o.jsxs(e,{style:{width:"92%",border:"1px solid var(--ds-color-border-medium)"},children:[o.jsx(e.Header,{style:{padding:12,borderBottom:"1px solid var(--ds-color-border-medium)"},children:"项目中心"}),o.jsxs(e,{children:[o.jsx(e.Sider,{width:96,style:{padding:12,boxShadow:"none"},children:"导航"}),o.jsx(e.Content,{style:{padding:12,minHeight:120,background:"var(--ds-color-background-secondary)"},children:"近期项目"})]})]})}const h=`import { Layout } from '@ds/react-arco';

export default function Example() {
  return (
    <Layout style={{ width: '92%', border: '1px solid var(--ds-color-border-medium)' }}>
      <Layout.Header
        style={{ padding: 12, borderBottom: '1px solid var(--ds-color-border-medium)' }}
      >
        项目中心
      </Layout.Header>
      <Layout>
        <Layout.Sider width={96} style={{ padding: 12, boxShadow: 'none' }}>
          导航
        </Layout.Sider>
        <Layout.Content
          style={{
            padding: 12,
            minHeight: 120,
            background: 'var(--ds-color-background-secondary)',
          }}
        >
          近期项目
        </Layout.Content>
      </Layout>
    </Layout>
  );
}
`;function b({initial:t}){const[r,u]=i.useState(t),[a,c]=i.useState("工作台"),d=[["工作台",o.jsx(x,{}),"近期项目","订单中心"],["成员",o.jsx(L,{}),"团队成员","林宁、陈晨"],["设置",o.jsx(m,{}),"项目权限","团队可见"]],s=d.find(([n])=>n===a);return o.jsxs(e,{style:{border:"1px solid var(--ds-color-border-weak)",borderRadius:8,overflow:"hidden"},children:[o.jsxs(e.Header,{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 12px",background:"var(--ds-color-background-primary)",borderBottom:"1px solid var(--ds-color-border-weak)"},children:[o.jsx("strong",{children:"项目中心"}),o.jsx(p,{type:"text",size:"small","aria-expanded":!r,onClick:()=>u(!r),children:r?"展开侧栏":"收起侧栏"})]}),o.jsxs(e,{children:[o.jsx(e.Sider,{collapsible:!0,trigger:null,collapsed:r,width:116,collapsedWidth:48,style:{boxShadow:"none",background:"var(--ds-color-background-primary)"},children:o.jsx(l,{selectedKeys:[a],onClickMenuItem:c,children:d.map(([n,y])=>o.jsxs(l.Item,{children:[y,n]},n))})}),o.jsxs(e.Content,{style:{minHeight:162,background:"var(--ds-color-background-secondary)",padding:16},children:[o.jsx("strong",{children:s[2]}),o.jsx("p",{children:s[3]})]})]})]})}const S={name:"Layout",source:"import { Layout } from '@ds/react-arco';",sample:"<Layout><Layout.Header>项目中心</Layout.Header><Layout><Layout.Sider>导航</Layout.Sider><Layout.Content>近期项目</Layout.Content></Layout></Layout>",preview:o.jsx(g,{}),code:h,note:"把顶栏、侧栏和主内容放进独立区域。",groups:[{minWidth:310,interactive:!0,prop:"collapsed",title:"侧栏初始状态",items:[!1,!0].map(t=>[t?"默认收起":"默认展开",`<Layout><Layout.Header>项目中心{toggle}</Layout.Header><Layout><Layout.Sider collapsible trigger={null} collapsed={${t}} width={116} collapsedWidth={48}>{menu}</Layout.Sider><Layout.Content>{content}</Layout.Content></Layout></Layout>`,o.jsx(b,{initial:t})])}]};export{S as default};
