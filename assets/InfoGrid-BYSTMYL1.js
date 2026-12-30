import{j as e}from"./Story-0KeztqQK.js";import{ScenePage as o}from"./ScenePage-OSU9KGrB.js";import{I as r,D as n}from"./DetailExamples-nfiim6UW.js";import{I as m}from"./InfoGrid-BNagkzy9.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./Person-CdNs1e9P.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./timeline-BsY5LpOX.js";import"./index-BigMI-x9.js";import"./index-CK35PzkS.js";import"./index-Br80g08Q.js";import"./projectData-BNfXOFtl.js";import"./PersonGroup-BoeC6_AG.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";/* empty css               */import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";function t({border:i=!1}){return e.jsx(m,{columns:2,bordered:i,labelPosition:i?"left":"top",items:[{label:"负责人",value:"林一"},{label:"截止日期"},{label:"项目",value:"客户管理"},{label:"阶段",value:"设计评审"},{label:"交付方式",value:"线上评审"}]})}const s=`import { InfoGrid } from '@ds/business';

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
`,l={title:"信息网格 InfoGrid",parts:["InfoGrid","InfoSection","InfoSections"],scenes:[{name:"详情页",note:"放在基本信息分组内，字段对齐后更容易找到缺失的日期或负责人。",id:"业务组件-详情查看--page",find:".ds-info-grid",link:"/pattern/details",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})}),code:s,anatomy:[{find:".arco-descriptions-item-label",name:"字段名",need:"必有",note:"说明数值含义"},{find:".arco-descriptions-item-value",name:"字段值",need:"必有",note:"缺失时显示短横线"}],states:[{title:"分组和标签位置",note:"对照不同分组和标签方向。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{})})},{title:"加载、空和错误",note:"点上方按钮切换三种状态。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{})})},{title:"带边框",note:"边框分开相邻字段，标签放在值左侧。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{border:!0})})}],fit:["只读属性按组陈列","详情中对照多个短字段"],unfit:["可编辑内容，用表单分组","追踪多次变更，用动态记录"],rules:[["长值单独占行","避免挤压相邻字段"],["缺失值显示短横线","避免误认加载中"],["窄容器减少列数","保留可读的字段宽度"]]};function ee(){return e.jsx(o,{guide:l})}export{ee as Page};
