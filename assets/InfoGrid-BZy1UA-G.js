import{j as e,aB as t}from"./Story-DSuaXLQp.js";import{ScenePage as s}from"./ScenePage-Bv4fkPV4.js";import{I as o,D as l}from"./DetailExamples-C5gP-_Zh.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./CommentList-BxEcrK9K.js";import"./PersonGroup-BAaZuSbU.js";function i({border:n=!1}){return e.jsx(t,{columns:2,bordered:n,labelPosition:n?"left":"top",items:[{label:"负责人",value:"林一"},{label:"截止日期"},{label:"项目",value:"客户管理"},{label:"阶段",value:"设计评审"},{label:"交付方式",value:"线上评审"}]})}const r=`import { InfoGrid } from '@ds/business';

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
`,a={title:"信息网格 InfoGrid",parts:["InfoGrid","InfoSection"],scenes:[{name:"详情页",note:"放在基本信息分组内，字段对齐后更容易找到缺失的日期或负责人。",id:"业务组件-详情查看--page",find:".ds-info-grid",link:"/pattern/details",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{})}),code:r,anatomy:[{find:".arco-descriptions-item-label",name:"字段名",need:"必有",note:"说明数值含义"},{find:".arco-descriptions-item-value",name:"字段值",need:"必有",note:"缺失时显示短横线"}],states:[{title:"分组和标签位置",note:"对照不同分组和标签方向。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(o,{})})},{title:"加载、空和错误",note:"点上方按钮切换三种状态。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(l,{})})},{title:"带边框",note:"边框分开相邻字段，标签放在值左侧。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{border:!0})})}],fit:["只读属性按组陈列","详情中对照多个短字段"],unfit:["可编辑内容，用表单分组","追踪多次变更，用动态记录"],rules:[["长值单独占行","避免挤压相邻字段"],["缺失值显示短横线","避免误认加载中"],["窄容器减少列数","保留可读的字段宽度"]]};function G(){return e.jsx(s,{guide:a})}export{G as Page};
