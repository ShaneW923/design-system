import{j as r,M as a,y as d}from"./Story-0KeztqQK.js";import{B as e}from"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";function o(){return r.jsxs(e,{children:[r.jsx(e.Item,{href:"#/",children:"首页"}),r.jsx(e.Item,{children:"项目中心"}),r.jsx(e.Item,{children:"项目详情"})]})}const s=`import { Breadcrumb } from '@ds/react-arco';

export default function Example() {
  return (
    <Breadcrumb>
      <Breadcrumb.Item href="#/">首页</Breadcrumb.Item>
      <Breadcrumb.Item>项目中心</Breadcrumb.Item>
      <Breadcrumb.Item>项目详情</Breadcrumb.Item>
    </Breadcrumb>
  );
}
`,p={name:"Breadcrumb",source:"import { Breadcrumb } from '@ds/react-arco';",preview:r.jsx(o,{}),code:s,note:"从项目中心返回首页。",skip:["层级路径","自定义分隔符"],groups:[{minWidth:268,interactive:!0,prop:"separator",title:"分隔符",items:[!1,!0].map(m=>[m?"箭头":"斜线",`<Breadcrumb${m?" separator={<IconRight />}":""}><Breadcrumb.Item href="#/" onClick={home}>工作台</Breadcrumb.Item><Breadcrumb.Item href="#/" onClick={projects}>项目中心</Breadcrumb.Item><Breadcrumb.Item>项目详情</Breadcrumb.Item></Breadcrumb>`,r.jsxs(e,{separator:m?r.jsx(d,{}):void 0,children:[["工作台","项目中心"].map(t=>r.jsx(e.Item,{href:"#/",onClick:c=>{c.preventDefault(),a.info("返回"+t)},children:t},t)),r.jsx(e.Item,{children:"项目详情"})]})])}]};export{p as default};
