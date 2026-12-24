import{r as s,j as e,a2 as c,B as i,M as o,O as x,a6 as f,an as p,by as C,ac as j}from"./Story-DSuaXLQp.js";import{ScenePage as g}from"./ScenePage-Bv4fkPV4.js";import{I as b}from"./index-BnHV2XZf.js";import{I as y}from"./index-BIIIwKqz.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";const u=[{title:"项目",dataIndex:"name"},{title:"负责人",dataIndex:"owner"},{title:"更新时间",dataIndex:"time"}],S=[{id:"1",name:"年度预算",owner:"林一",time:"2026-11-27 14:30"},{id:"2",name:"官网改版",owner:"陈二",time:"2026-11-26 09:12"}];function h(){const[t,n]=s.useState("default"),[a,d]=s.useState([]),[r,m]=s.useState([]);return e.jsxs(e.Fragment,{children:[e.jsx(c,{left:"项目列表",selectedCount:r.length,onClearSelection:()=>m([]),batchActions:e.jsx(i,{size:"small",onClick:()=>o.info(`已选择${r.length}项`),children:"批量导出"}),actions:e.jsx(i,{size:"small",onClick:()=>o.info("已选择全部项目"),children:"导出全部"}),density:t,onDensityChange:n,columns:u.map(l=>({key:l.dataIndex,title:l.title})),hiddenColumns:a,onHiddenColumnsChange:d}),e.jsx(x,{rowKey:"id",density:t,columns:u.filter(l=>!a.includes(l.dataIndex)),data:S,pagination:!1,rowSelection:{selectedRowKeys:r,onChange:m}})]})}const k=`import { useState } from 'react';
import { Button, Table, Message } from '@ds/react-arco';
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
        batchActions={
          <Button size="small" onClick={() => Message.info(\`已选择\${selected.length}项\`)}>
            批量导出
          </Button>
        }
        actions={
          <Button size="small" onClick={() => Message.info('已选择全部项目')}>
            导出全部
          </Button>
        }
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
`,w=[{key:"name",title:"项目"},{key:"owner",title:"负责人"},{key:"time",title:"更新时间"}];function T(){const[t,n]=s.useState("default"),[a,d]=s.useState([]);return e.jsx(c,{left:"项目列表",actions:e.jsx(i,{onClick:()=>o.info("已选择全部项目"),size:"small",icon:e.jsx(b,{}),children:"导出全部"}),onRefresh:()=>{o.success("列表已刷新")},density:t,onDensityChange:n,columns:w,hiddenColumns:a,onHiddenColumnsChange:d})}function I(){const[t,n]=s.useState(3);return e.jsxs(e.Fragment,{children:[e.jsx(c,{left:"项目列表",selectedCount:t,onClearSelection:()=>n(0),batchActions:e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>o.info("已选择3项"),size:"small",children:"批量导出"}),e.jsx(i,{size:"small",onClick:()=>f.confirm({title:"删除选中的 3 个项目？",content:"可通过重置示例恢复。",onOk:()=>n(0)}),status:"danger",icon:e.jsx(y,{}),children:"批量删除"})]}),onRefresh:()=>{o.success("列表已刷新")}}),!t&&e.jsx(i,{size:"small",type:"text",onClick:()=>n(3),children:"重新勾选 3 项"})]})}function D(){const[t,n]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(c,{left:t?"我负责的项目 · 1":"全部项目 · 2",advancedFilter:e.jsx(p,{trigger:"click",content:e.jsx(j,{checked:t,onChange:n,children:"只看我负责的"}),children:e.jsx(i,{size:"small",icon:e.jsx(C,{}),children:"高级筛选"})}),onRefresh:()=>o.success("已刷新")}),e.jsxs("div",{children:["年度预算",t?"":"、官网改版"]})]})}const z={title:"表格工具栏 TableToolbar",parts:["TableToolbar"],scenes:[{name:"基础表格",note:"在快捷视图和表头之间，勾选记录后可以就近处理整批数据。",id:"业务组件-表格-基础表格--default",find:'div:has(> .arco-space [aria-label="密度"]):has(> .arco-space + .arco-space)',link:"/pattern/basic-table",width:1360}],hero:e.jsx("div",{className:"bs-strip",children:e.jsx(h,{})}),code:k,anatomy:[{find:".arco-space",name:"左侧内容",need:"可选",note:"标题和选中数量共用位置"},{find:'[aria-label="密度"]',name:"行高",need:"可选",note:"切换紧凑、适中和宽松"},{find:'[aria-label="列设置"]',name:"列设置",need:"可选",note:"控制表格中显示的字段"}],states:[{title:"默认",note:"用标题识别表格，右侧可以调整行高和列。",wide:!0,children:e.jsx(T,{})},{title:"已勾选",note:"取消选择后恢复标题，能重新勾选三项。",wide:!0,children:e.jsx(I,{})},{title:"带高级筛选",note:"条件收进筛选入口，展开后可按负责人筛选。",wide:!0,children:e.jsx(D,{})},{title:"配合表格",note:"勾选项目再取消，切换行高或隐藏一列看表格变化。",wide:!0,children:e.jsx(h,{})}],fit:["整表导出和批量操作共存","需要调整行高或隐藏部分字段"],unfit:["单条详情的动作，放在操作栏","多条件检索，用快捷筛选"],rules:[["勾选后用数量替换标题","核对本次处理范围"],["常驻操作放右侧","清空选择后仍能导出全部"],["列设置与表格共享字段顺序","避免误隐藏相邻列"]]};function q(){return e.jsx(g,{guide:z})}export{q as Page};
