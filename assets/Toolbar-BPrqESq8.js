import{r as o,j as e,ae as d,B as i,a2 as j,bI as b}from"./Story-BkPn2XHg.js";import{D as y,a}from"./DocPage-BCiiZo8-.js";import{u as g}from"./document-CpM55XRo.js";import{C}from"./button-CK0jyGPG.js";import{G as T,P as S,a as w}from"./Properties-D0MWBde2.js";import{T as x}from"./props-CPY_ia2m.js";import{P as I}from"./Probe-DzZ3AfP1.js";import{I as D}from"./index-tdPrdRoY.js";import{I as z}from"./index-xglGlTmw.js";import"./follow-eVbTy6Sf.js";const h=[{title:"项目",dataIndex:"name"},{title:"负责人",dataIndex:"owner"},{title:"更新时间",dataIndex:"time"}],P=[{id:"1",name:"年度预算",owner:"林一",time:"2026-11-27 14:30"},{id:"2",name:"官网改版",owner:"陈二",time:"2026-11-26 09:12"}];function f(){const[t,s]=o.useState("default"),[n,c]=o.useState([]),[m,u]=o.useState([]);return e.jsxs(e.Fragment,{children:[e.jsx(d,{left:"项目列表",selectedCount:m.length,onClearSelection:()=>u([]),batchActions:e.jsx(i,{size:"small",children:"批量导出"}),actions:e.jsx(i,{size:"small",children:"导出全部"}),density:t,onDensityChange:s,columns:h.map(l=>({key:l.dataIndex,title:l.title})),hiddenColumns:n,onHiddenColumnsChange:c}),e.jsx(j,{rowKey:"id",density:t,columns:h.filter(l=>!n.includes(l.dataIndex)),data:P,pagination:!1,rowSelection:{selectedRowKeys:m,onChange:u}})]})}const B=`import { useState } from 'react';
import { Button, Table } from '@ds/react-arco';
import { TableToolbar } from '@ds/business';
import type { TableDensity } from '@ds/spec';

const columns = [
  { title: '项目', dataIndex: 'name' },
  { title: '负责人', dataIndex: 'owner' },
  { title: '更新时间', dataIndex: 'time' },
];
const data = [
  { id: '1', name: '年度预算', owner: '林一', time: '2026-11-27 14:30' },
  { id: '2', name: '官网改版', owner: '陈二', time: '2026-11-26 09:12' },
];

export function ProjectTable() {
  const [density, setDensity] = useState<TableDensity>('default');
  const [hidden, setHidden] = useState<string[]>([]);
  const [selected, setSelected] = useState<(string | number)[]>([]);
  return (
    <>
      <TableToolbar
        left="项目列表"
        selectedCount={selected.length}
        onClearSelection={() => setSelected([])}
        batchActions={<Button size="small">批量导出</Button>}
        actions={<Button size="small">导出全部</Button>}
        density={density}
        onDensityChange={setDensity}
        columns={columns.map((c) => ({ key: c.dataIndex, title: c.title }))}
        hiddenColumns={hidden}
        onHiddenColumnsChange={setHidden}
      />
      <Table
        rowKey="id"
        density={density}
        columns={columns.filter((c) => !hidden.includes(c.dataIndex))}
        data={data}
        pagination={false}
        rowSelection={{ selectedRowKeys: selected, onChange: setSelected }}
      />
    </>
  );
}
`,r={width:680},k=[{key:"name",title:"项目"},{key:"owner",title:"负责人"},{key:"time",title:"更新时间"}];function v(){const[t,s]=o.useState("default"),[n,c]=o.useState([]);return e.jsx(d,{left:"项目列表",actions:e.jsx(i,{size:"small",icon:e.jsx(D,{}),children:"导出全部"}),onRefresh:()=>{},density:t,onDensityChange:s,columns:k,hiddenColumns:n,onHiddenColumnsChange:c})}function H(){const[t,s]=o.useState(3);return e.jsxs(e.Fragment,{children:[e.jsx(d,{left:"项目列表",selectedCount:t,onClearSelection:()=>s(0),batchActions:e.jsxs(e.Fragment,{children:[e.jsx(i,{size:"small",children:"批量导出"}),e.jsx(i,{size:"small",status:"danger",icon:e.jsx(z,{}),children:"批量删除"})]}),onRefresh:()=>{}}),!t&&e.jsx(i,{size:"small",type:"text",onClick:()=>s(3),children:"重新勾选 3 项"})]})}const p=[{title:"默认",desc:"左边是标题或快捷视图，右边是常驻操作和表格设置。",style:r,children:e.jsx(v,{})},{title:"已勾选",desc:"勾选后左边换成批量操作，右边不变。点“取消选择”恢复。",style:r,children:e.jsx(H,{})},{title:"带高级筛选",desc:"条件不多时，把筛选收进一个按钮。",style:r,children:e.jsx(d,{left:"项目列表",advancedFilter:e.jsx(i,{size:"small",icon:e.jsx(b,{}),children:"高级筛选"}),onRefresh:()=>{}})},{title:"配合表格",desc:"勾选、行高和列设置都可以操作。",style:r,children:e.jsx(f,{})}];function $(){const[t,s]=o.useState(0),n=g();return e.jsx(C,{children:e.jsxs(y,{title:"表格工具栏 TableToolbar",usage:[],children:[e.jsx(a,{id:"overview",title:"概览",plain:!0,children:e.jsx(T,{source:"import { TableToolbar } from '@ds/business';",sample:`<TableToolbar
  left="项目列表"
  onRefresh={reload}
/>`,stats:[["属性",x.length,n("props")],["用例",p.length,n("examples")],["颜色",t,n("examples")]],children:e.jsx("div",{className:"site-demo-box toolbar-hero",children:e.jsx(f,{})})})}),e.jsx(a,{id:"examples",title:"用例和颜色",plain:!0,children:e.jsx(I,{cases:p,onCount:s,boxed:!0})}),e.jsx(a,{id:"props",title:"属性",plain:!0,children:e.jsx(S,{rows:x,targets:{}})}),e.jsx(a,{id:"usage",title:"用法",plain:!0,children:e.jsx(w,{fit:["表格需要批量处理、刷新、切换行高或设置列","同一页有标题、快捷视图和导出等操作"],unfit:["只有几行、不需要操作的表格","三个以上的筛选条件，用查询列表的筛选栏"],note:"工具栏和表格共用勾选、行高和列设置",code:B.trim(),rules:["勾选至少一条后才出现批量操作，同时显示已选数量和“取消选择”。","不依赖勾选的操作常驻显示，如“导出全部”。","按钮都用小号 28，按钮之间 8，工具栏和表格之间 12。","危险操作放在批量操作的最后，点击后先确认。","只有图标的按钮，悬停时显示文字。"]})})]})})}export{$ as ToolbarPage};
