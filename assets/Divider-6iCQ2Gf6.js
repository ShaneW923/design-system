import{j as i}from"./Story-BymA7jlQ.js";import{D as r}from"./index-89j5vnMv.js";function t(){return i.jsx("div",{style:{width:"85%"},children:i.jsx(r,{orientation:"left",children:"基本信息"})})}const o=`import { Divider } from '@ds/react-arco';

export default function Example() {
  return <Divider orientation="left">基本信息</Divider>;
}
`,s={name:"Divider",source:"import { Divider } from '@ds/react-arco';",preview:i.jsx(t,{}),code:o,note:"用分组标题划分长表单。",skip:["水平 / 带文字 / 竖直"],groups:[{minWidth:220,prop:"type",title:"方向",items:["horizontal","vertical"].map(e=>[e==="horizontal"?"水平":"垂直",`<div>订单信息<Divider type="${e}" />物流信息</div>`,i.jsxs("div",{style:{textAlign:"center"},children:["订单信息",i.jsx(r,{type:e}),"物流信息"]})])}]};export{s as default};
