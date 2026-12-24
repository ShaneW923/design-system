import{r as a,j as e}from"./Story-DSuaXLQp.js";import{ScenePage as r}from"./ScenePage-Bv4fkPV4.js";import{C as d,D as m,a as l,T as c}from"./ViewBlockExamples-DcB72-So.js";import{K as u,T as i}from"./KanbanBoard-CVVWWAW5.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./CardGrid-Bea0l5iX.js";import"./OverflowTip-BU2K9Anq.js";import"./ViewSwitch-DWOS6-mY.js";import"./index-FlHa3eOE.js";import"./index-DzmlCXiB.js";import"./PersonGroup-BAaZuSbU.js";import"./index-z4O74vO7.js";import"./index-s34Q39AQ.js";import"./index-DMzfvk5R.js";import"./index-B_84tiYr.js";function p(){const[s,n]=a.useState("todo");return e.jsx(u,{columns:[{id:"todo",title:"待办"},{id:"done",title:"完成"}],items:[{id:"1",columnId:s}],onMove:(o,t)=>n(t),renderItem:(o,t)=>e.jsx(i,{title:"核对项目进度",actions:t})})}const x=`import { KanbanBoard, TaskCard } from '@ds/business';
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
`,b={title:"看板 KanbanBoard",parts:["KanbanBoard","KanbanColumn","TaskCard"],scenes:[{name:"任务看板",note:"在搜索区下按阶段分列，任务当前在哪一步和各列数量可以一起看。",id:"业务组件-表格-看板视图--simple",find:".ds-kanban-board",link:"/pattern/task-board",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(p,{})}),code:x,anatomy:[{find:".ds-kanban-heading",name:"阶段标题",need:"必有",note:"展示阶段名和当前数量"},{find:".ds-task-card",name:"任务卡片",need:"可选",note:"保留任务名称和移动入口"},{find:".ds-kanban-empty",name:"空列提示",need:"自动",note:"暂无任务时仍保留目标列"}],states:[{title:"空列",note:"空列仍能看见阶段名称和添加位置。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(d,{})})},{title:"拖动换列",note:"在已有任务之间拖动，可调整先后次序。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(m,{})})},{title:"拖拽中",note:"拖动时用占位线提示落点。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(l,{})})},{title:"卡片信息",note:"卡片中并列显示期限、进度和成员。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(c,{})})},{title:"长标题",note:"标题限制为两行，给状态留出空间。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{title:"确认下个版本所有成员的操作权限和审批流程，整理本轮走查记录并分派任务",lines:2,overdue:!0})})}],fit:["按阶段推进团队任务","需要比较各阶段积压量"],unfit:["逐行核对字段，用基础表格","浏览独立记录，用记录卡片"],rules:[["每列宽 280 像素，列间距 16 像素","移动时各列位置稳定"],["空列保留标题和数量","便于接收新任务"],["拖动之外保留移动菜单","键盘也能调整阶段"]]};function A(){return e.jsx(r,{guide:b})}export{A as Page};
