import{j as o}from"./Story-BymA7jlQ.js";import{E as e}from"./BackTop-CH3cOhz5.js";import"./index-BrYPtehs.js";const r=`import { BackTop } from '@ds/react-arco';

export default function Example() {
  return <BackTop visibleHeight={200} />;
}
`,s={name:"BackTop",source:"import { BackTop, Button } from '@ds/react-arco';",preview:o.jsx(e,{}),code:r,note:"滚动一百像素后在容器内显示返回入口。",skip:["区域内返回","自定义按钮"],groups:[{minWidth:272,interactive:!0,prop:"children",title:"返回入口",items:[!1,!0].map(t=>[t?"文字按钮":"默认图标",`<BackTop target={()=>scroller.current!} visibleHeight={100} style={{position:"absolute",right:18,bottom:18}}${t?'><Button size="small" type="primary">回到首条</Button></BackTop>':" />"}`,o.jsx(e,{custom:t})])}]};export{s as default};
