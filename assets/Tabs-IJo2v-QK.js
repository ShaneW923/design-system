import{j as e,Y as a}from"./Story-BkPn2XHg.js";function t(){return e.jsxs(a,{style:{width:"90%"},children:[e.jsx(a.TabPane,{title:"概览",children:"本月新增 12 个项目"},"1"),e.jsx(a.TabPane,{title:"成员",children:"林宁、陈晨"},"2")]})}const s=`import { Tabs } from '@ds/react-arco';

export default function Example() {
  return (
    <Tabs style={{ width: '90%' }}>
      <Tabs.TabPane key="1" title="概览">
        本月新增 12 个项目
      </Tabs.TabPane>
      <Tabs.TabPane key="2" title="成员">
        林宁、陈晨
      </Tabs.TabPane>
    </Tabs>
  );
}
`,T={name:"Tabs",source:"import { Tabs } from '@ds/react-arco';",sample:'<Tabs><Tabs.TabPane key="1" title="概览">项目概览</Tabs.TabPane></Tabs>',preview:e.jsx(t,{}),code:s,note:"在项目概览与成员之间切换。",groups:[{prop:"type",title:"类型",items:[["线条式",'<Tabs type="line"><Tabs.TabPane key="1" title="项目" /><Tabs.TabPane key="2" title="成员" /></Tabs>',e.jsxs(a,{type:"line",children:[e.jsx(a.TabPane,{title:"项目"},"1"),e.jsx(a.TabPane,{title:"成员"},"2")]})],["胶囊式",'<Tabs type="capsule"><Tabs.TabPane key="1" title="项目" /><Tabs.TabPane key="2" title="成员" /></Tabs>',e.jsxs(a,{type:"capsule",children:[e.jsx(a.TabPane,{title:"项目"},"1"),e.jsx(a.TabPane,{title:"成员"},"2")]})],["卡片式",'<Tabs type="card"><Tabs.TabPane key="1" title="项目" /><Tabs.TabPane key="2" title="成员" /></Tabs>',e.jsxs(a,{type:"card",children:[e.jsx(a.TabPane,{title:"项目"},"1"),e.jsx(a.TabPane,{title:"成员"},"2")]})]]}]};export{T as default};
