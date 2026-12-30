import{r,j as e}from"./Story-0KeztqQK.js";import{ScenePage as a}from"./ScenePage-OSU9KGrB.js";import{C as m,D as d,a as l,T as p}from"./ViewBlockExamples-Bg-XwAbL.js";import{K as c,T as i}from"./KanbanBoard-r-gXhxIn.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./CardGrid-RJBl7StE.js";import"./Person-CdNs1e9P.js";import"./OverflowTip-E1boOJAE.js";import"./ViewSwitch-CYqPU3XX.js";import"./index-DUmAxuMr.js";import"./index-NBUwBGqp.js";import"./PersonGroup-BoeC6_AG.js";import"./index-BO_aXZLz.js";import"./index-Bup1azeT.js";import"./index-DZ1eyC1d.js";import"./index-DgzBzuNo.js";import"./index-DwFxUzzj.js";import"./IconAction-DaeDoSEz.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";function u(){const[o,s]=r.useState("todo");return e.jsx(c,{columns:[{id:"todo",title:"待办"},{id:"done",title:"完成"}],items:[{id:"1",columnId:o}],onMove:(n,t)=>s(t),renderItem:(n,t)=>e.jsx(i,{title:"核对项目进度",actions:t})})}const x=`import { KanbanBoard, TaskCard } from '@ds/business';
import { useState } from 'react';

export default function Example() {
  const [column, setColumn] = useState('todo');

  return (
    <KanbanBoard
      columns={[
        { id: 'todo', title: '待办' },
        { id: 'done', title: '完成' },
      ]}
      items={[{ id: '1', columnId: column }]}
      onMove={(_, id) => setColumn(id)}
      renderItem={(_, actions) => (
        <TaskCard title="核对项目进度" actions={actions} />
      )}
    />
  );
}
`,b={title:"看板 KanbanBoard",parts:["KanbanBoard","KanbanColumn","TaskCard"],scenes:[{name:"任务看板",note:"在搜索区下按阶段分列，任务当前在哪一步和各列数量可以一起看。",id:"业务组件-表格-看板视图--simple",find:".ds-kanban-board",link:"/pattern/task-board",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(u,{})}),code:x,anatomy:[{find:".ds-kanban-heading",name:"阶段标题",need:"必有",note:"展示阶段名和当前数量"},{find:".ds-task-card",name:"任务卡片",need:"可选",note:"保留任务名称和移动入口"},{find:".ds-kanban-empty",name:"空列提示",need:"自动",note:"暂无任务时仍保留目标列"}],states:[{title:"空列",note:"空列仍能看见阶段名称和添加位置。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(m,{})})},{title:"拖动换列",note:"在已有任务之间拖动，可调整先后次序。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(d,{})})},{title:"拖拽中",note:"拖动时用占位线提示落点。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(l,{})})},{title:"卡片信息",note:"卡片中并列显示期限、进度和成员。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(p,{})})},{title:"长标题",note:"标题限制为两行，给状态留出空间。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{title:"确认下个版本所有成员的操作权限和审批流程，整理本轮走查记录并分派任务",lines:2,overdue:!0})})}],fit:["按阶段推进团队任务","需要比较各阶段积压量"],unfit:["逐行核对字段，用基础表格","浏览独立记录，用记录卡片"],rules:[["每列宽 280 像素，列间距 16 像素","移动时各列位置稳定"],["空列保留标题和数量","便于接收新任务"],["拖动之外保留移动菜单","键盘也能调整阶段"]]};function W(){return e.jsx(a,{guide:b})}export{W as Page};
