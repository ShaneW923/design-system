import{j as e,S as s,I as i,B as t,M as o}from"./Story-BExv71Oe.js";function l(){return e.jsxs(s,{children:[e.jsx(i,{size:"small",style:{width:120},placeholder:"客户名称"}),e.jsx(t,{size:"small",children:"查询"})]})}const r=`import { Input, Button, Space } from '@ds/react-arco';

export default function Example() {
  return (
    <Space>
      <Input size="small" style={{ width: 120 }} placeholder="客户名称" />
      <Button size="small">查询</Button>
    </Space>
  );
}
`;function n(){o.info("查到 12 个项目")}const a={name:"Sizes",source:"import { Input, Button, Space } from '@ds/react-arco';",preview:e.jsx(l,{}),code:r,note:"筛选栏中的输入框与查询按钮同高。",skip:["四档尺寸","同一行对齐"],groups:[{interactive:!0,prop:"size",title:"控件高度",items:[["24",'<Button onClick={query} size="mini">查询</Button>',e.jsx(t,{onClick:n,size:"mini",children:"查询"})],["28",'<Button onClick={query} size="small">查询</Button>',e.jsx(t,{onClick:n,size:"small",children:"查询"})],["32",'<Button onClick={query} size="default">查询</Button>',e.jsx(t,{onClick:n,size:"default",children:"查询"})],["36",'<Button onClick={query} size="large">查询</Button>',e.jsx(t,{onClick:n,size:"large",children:"查询"})]]}]};export{a as default};
