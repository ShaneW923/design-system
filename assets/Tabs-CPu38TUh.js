import{j as e,O as l,Q as p}from"./Story-0KeztqQK.js";import{T as t}from"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";function n({type:a="line"}){const s={padding:a==="line"?"0 12px 16px":"8px 12px 16px",minHeight:44,lineHeight:"22px",boxSizing:"content-box"};return e.jsxs(t,{type:a,style:{width:"100%",minHeight:120},children:[e.jsx(t.TabPane,{title:"概览",children:e.jsxs("div",{style:s,children:[e.jsx("strong",{children:"订单中心"}),e.jsx("div",{children:"待发货 12 笔"})]})},"1"),e.jsx(t.TabPane,{title:"成员",children:e.jsx("div",{style:{...s,display:"flex",alignItems:"center",gap:"var(--ds-space-12)",flexWrap:"wrap"},children:["林宁","陈晨"].map((i,r)=>e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"var(--ds-space-6)"},children:[e.jsx(l,{size:24,children:e.jsx("img",{src:p[r+1],alt:""})}),i]},i))})},"2")]})}const o=`import { Tabs } from '@ds/react-arco';

export default function Example() {
  return (
    <Tabs>
      <Tabs.TabPane key="overview" title="概览">
        待发货 12 笔
      </Tabs.TabPane>
      <Tabs.TabPane key="members" title="成员">
        林宁、陈晨
      </Tabs.TabPane>
    </Tabs>
  );
}
`,T={name:"Tabs",source:"import { Avatar, Tabs } from '@ds/react-arco';",preview:e.jsx(n,{}),code:o,note:"在项目概览与成员之间切换。",skip:["线条式","胶囊式"],groups:[{minWidth:214,interactive:!0,prop:"type",title:"类型",items:["line","capsule","card"].map((a,s)=>[["线条式","胶囊式","卡片式"][s],`<Tabs type="${a}">
  <Tabs.TabPane key="1" title="概览">{overview}</Tabs.TabPane>
  <Tabs.TabPane key="2" title="成员">{members}</Tabs.TabPane>
</Tabs>`,e.jsx(n,{type:a})])}]};export{T as default};
