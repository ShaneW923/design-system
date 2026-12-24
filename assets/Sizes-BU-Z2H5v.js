import{j as e,S as s,I as o,B as t,M as i}from"./Story-DSuaXLQp.js";function l(){return e.jsxs(s,{children:[e.jsx(o,{size:"small",style:{width:120},placeholder:"客户名称"}),e.jsx(t,{size:"small",children:"查询"})]})}const a=`import { Input, Button, Space } from '@ds/react-arco';

export default function Example() {
  return (
    <Space>
      <Input size="small" style={{ width: 120 }} placeholder="客户名称" />
      <Button size="small">查询</Button>
    </Space>
  );
}
`;function n(){i.info("查到 12 个项目")}const u={name:"Sizes",source:"import { Input, Button, Space } from '@ds/react-arco';",sample:'<Space><Input size="small" style={{width:120}} placeholder="客户名称" /><Button size="small">查询</Button></Space>',preview:e.jsx(l,{}),code:a,note:"筛选栏中的输入框与查询按钮同高。",groups:[{interactive:!0,prop:"size",title:"控件高度",items:[["24",'<Button onClick={query} size="mini">查询</Button>',e.jsx(t,{onClick:n,size:"mini",children:"查询"})],["28",'<Button onClick={query} size="small">查询</Button>',e.jsx(t,{onClick:n,size:"small",children:"查询"})],["32",'<Button onClick={query} size="default">查询</Button>',e.jsx(t,{onClick:n,size:"default",children:"查询"})],["36",'<Button onClick={query} size="large">查询</Button>',e.jsx(t,{onClick:n,size:"large",children:"查询"})]]}]};export{u as default};
