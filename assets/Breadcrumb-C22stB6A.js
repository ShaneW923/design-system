import{j as e,aV as r,M as c,A as d}from"./Story-DSuaXLQp.js";function u(){return e.jsxs(r,{children:[e.jsx(r.Item,{href:"#/",children:"首页"}),e.jsx(r.Item,{children:"项目中心"}),e.jsx(r.Item,{children:"项目详情"})]})}const s=`import { Breadcrumb } from '@ds/react-arco';

export default function Example() {
  return (
    <Breadcrumb>
      <Breadcrumb.Item href="#/">首页</Breadcrumb.Item>
      <Breadcrumb.Item>项目中心</Breadcrumb.Item>
      <Breadcrumb.Item>项目详情</Breadcrumb.Item>
    </Breadcrumb>
  );
}
`,b={name:"Breadcrumb",source:"import { Breadcrumb } from '@ds/react-arco';",sample:'<Breadcrumb><Breadcrumb.Item href="#/">首页</Breadcrumb.Item><Breadcrumb.Item>项目中心</Breadcrumb.Item></Breadcrumb>',preview:e.jsx(u,{}),code:s,note:"从项目中心返回首页。",groups:[{minWidth:268,interactive:!0,prop:"separator",title:"分隔符",items:[!1,!0].map(m=>[m?"箭头":"斜线",`<Breadcrumb${m?" separator={<IconRight />}":""}><Breadcrumb.Item href="#/" onClick={home}>工作台</Breadcrumb.Item><Breadcrumb.Item href="#/" onClick={projects}>项目中心</Breadcrumb.Item><Breadcrumb.Item>项目详情</Breadcrumb.Item></Breadcrumb>`,e.jsxs(r,{separator:m?e.jsx(d,{}):void 0,children:[["工作台","项目中心"].map(t=>e.jsx(r.Item,{href:"#/",onClick:a=>{a.preventDefault(),c.info("返回"+t)},children:t},t)),e.jsx(r.Item,{children:"项目详情"})]})])}]};export{b as default};
