import{j as e}from"./Story-BkPn2XHg.js";import{C as a}from"./collapse-4RGpdOIK.js";function l(){return e.jsxs(a,{style:{width:"94%"},defaultActiveKey:["base"],children:[e.jsx(a.Item,{name:"base",header:"项目设置",children:"成员可查看进度"}),e.jsx(a.Item,{name:"role",header:"成员权限",children:"管理员可编辑"})]})}const s=`import { Collapse } from '@ds/react-arco';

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
`,t={name:"Collapse",source:"import { Collapse } from '@ds/react-arco';",sample:'<Collapse><Collapse.Item name="base" header="项目设置">成员可查看进度</Collapse.Item></Collapse>',preview:e.jsx(l,{}),code:s,note:"允许同时展开设置和权限。",groups:[{prop:"bordered",title:"边框",items:[["有边框",'<Collapse><Collapse.Item header="范围" name="a">全部</Collapse.Item></Collapse>',e.jsx(a,{children:e.jsx(a.Item,{header:"范围",name:"a",children:"全部"})})],["无边框",'<Collapse bordered={false}><Collapse.Item header="范围" name="a">全部</Collapse.Item></Collapse>',e.jsx(a,{bordered:!1,children:e.jsx(a.Item,{header:"范围",name:"a",children:"全部"})})]]}]};export{t as default};
