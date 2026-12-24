import{j as i}from"./Story-DSuaXLQp.js";import{D as t}from"./index-Cuqx3QH_.js";function r(){return i.jsx("div",{style:{width:"85%"},children:i.jsx(t,{orientation:"left",children:"基本信息"})})}const o=`import { Divider } from '@ds/react-arco';

export default function Example() {
  return (
    <div style={{ width: '85%' }}>
      <Divider orientation="left">基本信息</Divider>
    </div>
  );
}
`,s={name:"Divider",source:"import { Divider } from '@ds/react-arco';",sample:'<div style={{width:"85%"}}><Divider orientation="left">基本信息</Divider></div>',preview:i.jsx(r,{}),code:o,note:"用分组标题划分长表单。",groups:[{minWidth:220,prop:"type",title:"方向",items:["horizontal","vertical"].map(e=>[e==="horizontal"?"水平":"垂直",`<div>订单信息<Divider type="${e}" />物流信息</div>`,i.jsxs("div",{style:{textAlign:"center"},children:["订单信息",i.jsx(t,{type:e}),"物流信息"]})])}]};export{s as default};
