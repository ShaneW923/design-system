import{j as o,b6 as n}from"./Story-BkPn2XHg.js";function t(){return o.jsxs(n,{style:{width:"92%",border:"1px solid var(--ds-color-border-medium)"},children:[o.jsx(n.Header,{style:{padding:12,borderBottom:"1px solid var(--ds-color-border-medium)"},children:"项目中心"}),o.jsxs(n,{children:[o.jsx(n.Sider,{width:96,style:{padding:12,boxShadow:"none"},children:"导航"}),o.jsx(n.Content,{style:{padding:12,minHeight:120,background:"var(--ds-color-background-secondary)"},children:"近期项目"})]})]})}const e=`import { Layout } from '@ds/react-arco';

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
`,d={name:"Layout",source:"import { Layout } from '@ds/react-arco';",sample:"<Layout><Layout.Header>项目中心</Layout.Header><Layout><Layout.Sider>导航</Layout.Sider><Layout.Content>近期项目</Layout.Content></Layout></Layout>",preview:o.jsx(t,{}),code:e,note:"把顶栏、侧栏和主内容放进独立区域。"};export{d as default};
