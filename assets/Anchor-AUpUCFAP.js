import{r as l,j as e}from"./Story-D08SCmFM.js";import{A as t}from"./anchor-C4OMlHlm.js";import"./index-BOw2g04s.js";function h(){const s="part"+l.useId().replace(/:/g,""),[r,a]=l.useState(null),o=["基本信息","联系人","附件"];return e.jsxs("div",{style:{display:"flex",width:"100%"},children:[r&&e.jsx(t,{affix:!1,hash:!1,scrollContainer:r,children:o.map((i,n)=>e.jsx(t.Link,{href:"#"+s+n,title:i},i))}),e.jsx("div",{ref:a,style:{height:200,overflow:"auto",width:"100%",overscrollBehavior:"contain"},children:o.map((i,n)=>e.jsxs("div",{id:s+n,style:{height:220},children:[i,"内容"]},i))})]})}const c=`import { Anchor } from '@ds/react-arco';
import { useId, useState } from 'react';
export default function Example() {
  const id = 'part' + useId().replace(/:/g, '');
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const titles = ['基本信息', '联系人', '附件'];
  return (
    <div style={{ display: 'flex', width: '100%' }}>
      {host && (
        <Anchor affix={false} hash={false} scrollContainer={host}>
          {titles.map((title, i) => (
            <Anchor.Link key={title} href={'#' + id + i} title={title} />
          ))}
        </Anchor>
      )}
      <div
        ref={setHost}
        style={{ height: 200, overflow: 'auto', width: '100%', overscrollBehavior: 'contain' }}
      >
        {titles.map((title, i) => (
          <div key={title} id={id + i} style={{ height: 220 }}>
            {title}内容
          </div>
        ))}
      </div>
    </div>
  );
}
`,x={name:"Anchor",source:"import { Anchor } from '@ds/react-arco';",sample:'<Anchor affix={false} hash={false} scrollContainer={host}><Anchor.Link href="#base" title="基本信息" /></Anchor>',preview:e.jsx(h,{}),code:c,note:"点击分组名称只滚动右侧内容。",groups:[{prop:"direction",title:"方向",items:[["垂直",'<Anchor affix={false} hash={false} direction="vertical"><Anchor.Link href="#usage" title="用法"/><Anchor.Link href="#info" title="信息"/></Anchor>',e.jsxs(t,{affix:!1,hash:!1,direction:"vertical",children:[e.jsx(t.Link,{href:"#usage",title:"用法"}),e.jsx(t.Link,{href:"#info",title:"信息"})]})],["水平",'<Anchor affix={false} hash={false} direction="horizontal"><Anchor.Link href="#usage" title="用法"/><Anchor.Link href="#info" title="信息"/></Anchor>',e.jsxs(t,{affix:!1,hash:!1,direction:"horizontal",children:[e.jsx(t.Link,{href:"#usage",title:"用法"}),e.jsx(t.Link,{href:"#info",title:"信息"})]})]]}]};export{x as default};
