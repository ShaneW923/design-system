import{j as t,B as r}from"./Story-0KeztqQK.js";import{P as n}from"./index-BneXq0Eg.js";import"./Combination-BKglUx6I.js";function i({position:o="top"}){return t.jsx("div",{style:{position:"relative",width:"100%",height:236,contain:"paint",display:"grid",placeItems:o==="top"?"end center":"start center",paddingBlock:28},children:t.jsx(n,{position:o,triggerProps:{autoFitPosition:!1},defaultPopupVisible:!0,getPopupContainer:e=>e.parentElement,title:"将项目移到回收站？",okText:"移到回收站",children:t.jsx(r,{children:"移到回收站"})})})}const p=`import { Button, Popconfirm } from '@ds/react-arco';

export default function Example() {
  return (
    <Popconfirm title="将项目移到回收站？" okText="移到回收站">
      <Button>移到回收站</Button>
    </Popconfirm>
  );
}
`,s={name:"Popconfirm",source:"import { Popconfirm, Button } from '@ds/react-arco';",preview:t.jsx(i,{}),code:p,note:"在移除入口旁确认，取消后仍可重新触发。",skip:["移到回收站"]};export{s as default};
