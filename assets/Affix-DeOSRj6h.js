import{r as e,j as r,B as o}from"./Story-BkPn2XHg.js";import{A as i}from"./index-vubR1pcN.js";function n(){const t=e.useRef(null);return r.jsxs("div",{ref:t,style:{height:200,overflow:"auto",width:"100%",overscrollBehavior:"contain",clipPath:"inset(0)"},children:[r.jsx("p",{children:"向下滚动查看固定操作"}),r.jsx(i,{target:()=>t.current,targetContainer:()=>window,offsetTop:8,children:r.jsx(o,{type:"primary",children:"保存"})}),r.jsx("div",{style:{height:640,marginTop:12,padding:12,background:"var(--ds-color-fill-secondary)"},children:"项目设置"})]})}const s=`import { Affix, Button } from '@ds/react-arco';
import { useRef } from 'react';
export default function Example() {
  const scroller = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={scroller}
      style={{
        height: 200,
        overflow: 'auto',
        width: '100%',
        overscrollBehavior: 'contain',
        clipPath: 'inset(0)',
      }}
    >
      <p>向下滚动查看固定操作</p>
      <Affix target={() => scroller.current} targetContainer={() => window} offsetTop={8}>
        <Button type="primary">保存</Button>
      </Affix>
      <div
        style={{
          height: 640,
          marginTop: 12,
          padding: 12,
          background: 'var(--ds-color-fill-secondary)',
        }}
      >
        项目设置
      </div>
    </div>
  );
}
`,f={name:"Affix",source:"import { Affix, Button } from '@ds/react-arco';",sample:"<Affix target={()=>scroller.current}><Button>保存</Button></Affix>",preview:r.jsx(n,{}),code:s,note:"仅在当前滚动区固定保存操作。"};export{f as default};
