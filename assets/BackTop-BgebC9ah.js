import{r as o,j as e}from"./Story-BkPn2XHg.js";import{B as n}from"./index-BRXiBzsm.js";import"./index-D99sIlie.js";function i(){const r=o.useRef(null);return o.useEffect(()=>{r.current&&(r.current.scrollTop=180)},[]),e.jsxs("div",{style:{position:"relative",width:"100%"},children:[e.jsx("div",{ref:r,style:{height:200,overflow:"auto",width:"100%",overscrollBehavior:"contain"},children:e.jsx("div",{style:{paddingInline:12},children:Array.from({length:24},(s,t)=>e.jsxs("p",{children:["第 ",t+1," 条操作记录"]},t))})}),e.jsx(n,{target:()=>r.current,visibleHeight:100,style:{position:"absolute",right:18,bottom:18}})]})}const l=`import { BackTop } from '@ds/react-arco';
import { useEffect, useRef } from 'react';
export default function Example() {
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // 先滚下去一段，直接看到按钮
    if (scroller.current) scroller.current.scrollTop = 180;
  }, []);
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <div
        ref={scroller}
        style={{ height: 200, overflow: 'auto', width: '100%', overscrollBehavior: 'contain' }}
      >
        <div style={{ paddingInline: 12 }}>
          {Array.from({ length: 24 }, (_, i) => (
            <p key={i}>第 {i + 1} 条操作记录</p>
          ))}
        </div>
      </div>
      <BackTop
        target={() => scroller.current!}
        visibleHeight={100}
        style={{ position: 'absolute', right: 18, bottom: 18 }}
      />
    </div>
  );
}
`,u={name:"BackTop",source:"import { BackTop } from '@ds/react-arco';",sample:"<BackTop target={()=>scroller.current!} visibleHeight={100} />",preview:e.jsx(i,{}),code:l,note:"滚动一百像素后在容器内显示返回入口。"};export{u as default};
