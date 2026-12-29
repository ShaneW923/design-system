import{r as d,j as e,al as h,a0 as b,M as p,B as x}from"./Story-qSltfjsK.js";import{W as a}from"./WorkbenchCard-Dwnp5M0j.js";import{T as c}from"./TodoList-B7aPYAdg.js";import{ScenePage as T}from"./ScenePage-DhLaKE0P.js";import"./ListView-ttcnAlaW.js";import"./OverflowTip-B4_zMOve.js";import"./index-jPfjKNX_.js";import"./index.es-BS8qIsF-.js";import"./index-6jVi_Mj0.js";import"./index-ksDAeVHb.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";const m=[{id:"T1",title:"整理项目评审材料",scope:"todo",person:"林一",due:"2026-12-09 18:00"},{id:"T2",title:"确认接口联调计划",scope:"todo",person:"周宁",due:"2026-12-08 18:00",overdue:!0},{id:"T3",title:"更新协作规范文档",scope:"todo",person:"陈禾",due:"2026-12-10 12:00"},{id:"A1",title:"项目资源调整申请",scope:"approval",person:"许川",due:"2026-12-09 17:00",status:"待审批"}];function j(){const[t,n]=d.useState(m),[o,r]=d.useState();return e.jsxs(a,{title:"我的待办",children:[e.jsx(c,{items:t,onChange:n,onOpen:r,onMore:()=>n(m)}),e.jsx(h,{visible:!!o,onClose:()=>r(void 0),record:o&&{id:o.id,title:o.title,fields:[{label:"发起人",value:e.jsx(b,{name:o.person})},{label:"截止时间",value:o.due}]}})]})}const w=`import { useState } from 'react';
import { DetailDrawer, Person, TodoList, WorkbenchCard, type TodoItem } from '@ds/business';

const initial: TodoItem[] = [
  { id: 'T1', title: '整理项目评审材料', scope: 'todo', person: '林一', due: '2026-12-09 18:00' },
  {
    id: 'T2',
    title: '确认接口联调计划',
    scope: 'todo',
    person: '周宁',
    due: '2026-12-08 18:00',
    overdue: true,
  },
  { id: 'T3', title: '更新协作规范文档', scope: 'todo', person: '陈禾', due: '2026-12-10 12:00' },
  {
    id: 'A1',
    title: '项目资源调整申请',
    scope: 'approval',
    person: '许川',
    due: '2026-12-09 17:00',
    status: '待审批',
  },
];

export default function Example() {
  const [items, setItems] = useState(initial);
  const [opened, setOpened] = useState<TodoItem>();
  return (
    <WorkbenchCard title="我的待办">
      <TodoList
        items={items}
        onChange={setItems}
        onOpen={setOpened}
        onMore={() => setItems(initial)}
      />
      <DetailDrawer
        visible={!!opened}
        onClose={() => setOpened(undefined)}
        record={
          opened && {
            id: opened.id,
            title: opened.title,
            fields: [
              { label: '发起人', value: <Person name={opened.person} /> },
              { label: '截止时间', value: opened.due },
            ],
          }
        }
      />
    </WorkbenchCard>
  );
}
`,i=t=>({id:"T1",title:"整理项目评审材料",scope:"todo",person:"林一",due:"2026-12-09 18:00",...t});function s({initial:t}){const[n,o]=d.useState(t),[r,u]=d.useState(0),f=()=>{o(t),u(l=>l+1)};return e.jsx(a,{title:"我的待办",extra:n.length<t.length&&e.jsx(x,{type:"text",size:"small",onClick:f,children:"恢复示例"}),children:e.jsx(c,{items:n,onChange:o,onOpen:l=>p.info(`打开「${l.title}」的详情`),onMore:()=>p.info("打开全部待办")},r)})}function g(){const[t,n]=d.useState("error");return t==="ready"?e.jsx(s,{initial:[i({})]}):e.jsx(a,{title:"我的待办",state:t,onRetry:()=>{n("loading"),setTimeout(()=>n("ready"),1200)}})}const v={title:"待办 TodoList",parts:["TodoList"],scenes:[{name:"个人工作台",note:"放在主区第一张卡片，占 8 列。打开工作台先看到要处理的事，日程和常用入口在右侧辅助。",id:"业务组件-工作台--personal-page",find:".ds-wb-card:has(.ds-wb-todos)",link:"/pattern/personal-workbench",width:1360},{name:"手机",note:"宽度小于 768 时占满一行，「去处理」换到事项下方，标题和截止时间保持完整。",id:"业务组件-工作台--personal-page",find:".ds-wb-card:has(.ds-wb-todos)",link:"/pattern/personal-workbench",width:390}],hero:e.jsx(j,{}),code:w,anatomy:[{find:".arco-tabs",name:"分类切换",need:"必有",note:"待办、待我审批、我发起的，各带数量，不点开也知道还剩多少。",side:"right"},{find:".ds-wb-todo .arco-checkbox",name:"完成",need:"必有",note:"不用进详情就能勾掉。已完成的事项不能再勾。",side:"left"},{find:".ds-wb-todo .ds-list-title",name:"事项名称",need:"必有",note:"点名称和点「去处理」效果一样。"},{find:".ds-wb-todo .arco-tag",name:"状态",need:"必有",note:"不传时显示「待处理」。",side:"right"},{find:".ds-wb-todo .ds-list-meta > :last-child",name:"人员和截止时间",need:"必有",note:"逾期时截止时间变红，并写明「已逾期」。",side:"bottom"},{find:".ds-wb-todo > .arco-btn",name:"去处理",need:"必有",note:"打开 560 宽的详情抽屉，处理完回到原位置。"},{find:".ds-wb-todos > .arco-btn",name:"查看全部",need:"必有",note:"进入完整的待办页，写明总数。",side:"right"}],states:[{title:"勾选完成",note:"点复选框试一下：先划线，2 秒后移出，之后 6 秒内可以撤销。2 秒内取消勾选就不移出。",children:e.jsx(s,{initial:[i({}),i({id:"T2",title:"更新协作规范文档",person:"陈禾"})]})},{title:"已逾期",note:"只把截止时间标红并加文字，不把整行标红。",children:e.jsx(s,{initial:[i({title:"确认接口联调计划",person:"周宁",due:"2026-12-08 18:00",overdue:!0}),i({id:"T2"})]})},{title:"名称很长",note:"名称最多占一行，放不下时省略，指上去看全文；状态换到下一行，「去处理」始终可见。",children:e.jsx(s,{initial:[i({title:"整理第四季度跨部门协作平台建设项目的评审材料并同步给全部参与成员确认"}),i({id:"T2"})]})},{title:"全部处理完",note:"保留分类切换，用户还能去看待审批和自己发起的。",children:e.jsx(s,{initial:[]})},{title:"加载中",note:"卡片标题先出现，内容用骨架占位。",children:e.jsx(a,{title:"我的待办",state:"loading"})},{title:"加载失败",note:"只影响这一张卡片，其他卡片照常使用，点「重试」只重新加载待办。",children:e.jsx(g,{})}],fit:["工作台首屏，汇总一个人今天要处理的事项","事项来自多个模块，需要在一处看到并直接处理","每条事项都有明确的负责人和截止时间"],unfit:["要按条件筛选或批量处理时，用查询列表","只需要阅读、不需要处理的内容，用公告","按状态推进团队任务时，用任务看板"],rules:[["勾选后先划线，2 秒后移出","让人看清勾的是哪一条，勾错了能马上取消"],["移出后 6 秒内可以撤销，提示里写明事项名称","知道处理的是哪一条，误操作能恢复"],["「去处理」打开单栏 560 详情抽屉","不离开工作台，处理完接着看下一条"],["逾期用红色加「已逾期」文字","不能只靠颜色传达"],["加载失败只替换这张卡片的内容，并提供「重试」","其他区块仍然可以继续使用"]]};function J(){return e.jsx(T,{guide:v})}export{J as Page};
