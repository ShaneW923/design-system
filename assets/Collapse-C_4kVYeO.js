import{j as e}from"./Story-DSuaXLQp.js";import{C as a}from"./collapse-D_SQpgkz.js";function t(){return e.jsxs(a,{style:{width:"94%"},defaultActiveKey:["base"],children:[e.jsx(a.Item,{name:"base",header:"项目设置",children:"成员可查看进度"}),e.jsx(a.Item,{name:"role",header:"成员权限",children:"管理员可编辑"})]})}const s=`import { Collapse } from '@ds/react-arco';

export default function Example() {
  return (
    <Collapse style={{ width: '94%' }} defaultActiveKey={['base']}>
      <Collapse.Item name="base" header="项目设置">
        成员可查看进度
      </Collapse.Item>
      <Collapse.Item name="role" header="成员权限">
        管理员可编辑
      </Collapse.Item>
    </Collapse>
  );
}
`,m={name:"Collapse",source:"import { Collapse } from '@ds/react-arco';",sample:'<Collapse><Collapse.Item name="base" header="项目设置">成员可查看进度</Collapse.Item></Collapse>',preview:e.jsx(t,{}),code:s,note:"允许同时展开设置和权限。",groups:[{minWidth:252,interactive:!0,prop:"bordered",title:"边框",items:[!0,!1].map(l=>[l?"有边框":"无边框",`<Collapse bordered={${l}} defaultActiveKey={["a"]}><Collapse.Item name="a" header="项目设置">成员可查看进度</Collapse.Item><Collapse.Item name="b" header="成员权限">管理员可编辑</Collapse.Item></Collapse>`,e.jsxs(a,{bordered:l,defaultActiveKey:["a"],children:[e.jsx(a.Item,{name:"a",header:"项目设置",children:"成员可查看进度"}),e.jsx(a.Item,{name:"b",header:"成员权限",children:"管理员可编辑"})]})])}]};export{m as default};
