import{j as e,ay as t}from"./Story-qSltfjsK.js";import{ScenePage as o}from"./ScenePage-DhLaKE0P.js";import{I as s,D as l}from"./DetailExamples-DHVjBTb-.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./CommentList-C9rvB7M5.js";import"./PersonGroup-kNHIA_MO.js";function n({border:i=!1}){return e.jsx(t,{columns:2,bordered:i,labelPosition:i?"left":"top",items:[{label:"负责人",value:"林一"},{label:"截止日期"},{label:"项目",value:"客户管理"},{label:"阶段",value:"设计评审"},{label:"交付方式",value:"线上评审"}]})}const r=`import { InfoGrid } from '@ds/business';

export default function Example({
  border = false,
}) {
  return (
    <InfoGrid
      columns={2}
      bordered={border}
      labelPosition={border ? 'left' : 'top'}
      items={[
        { label: '负责人', value: '林一' },
        { label: '截止日期' },
        { label: '项目', value: '客户管理' },
        { label: '阶段', value: '设计评审' },
        { label: '交付方式', value: '线上评审' },
      ]}
    />
  );
}
`,a={title:"信息网格 InfoGrid",parts:["InfoGrid","InfoSection"],scenes:[{name:"详情页",note:"放在基本信息分组内，字段对齐后更容易找到缺失的日期或负责人。",id:"业务组件-详情查看--page",find:".ds-info-grid",link:"/pattern/details",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{})}),code:r,anatomy:[{find:".arco-descriptions-item-label",name:"字段名",need:"必有",note:"说明数值含义"},{find:".arco-descriptions-item-value",name:"字段值",need:"必有",note:"缺失时显示短横线"}],states:[{title:"分组和标签位置",note:"对照不同分组和标签方向。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{})})},{title:"加载、空和错误",note:"点上方按钮切换三种状态。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(l,{})})},{title:"带边框",note:"边框分开相邻字段，标签放在值左侧。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{border:!0})})}],fit:["只读属性按组陈列","详情中对照多个短字段"],unfit:["可编辑内容，用表单分组","追踪多次变更，用动态记录"],rules:[["长值单独占行","避免挤压相邻字段"],["缺失值显示短横线","避免误认加载中"],["窄容器减少列数","保留可读的字段宽度"]]};function N(){return e.jsx(o,{guide:a})}export{N as Page};
