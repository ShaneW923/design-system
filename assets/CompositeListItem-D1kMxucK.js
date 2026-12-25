import{j as e}from"./Story-BymA7jlQ.js";import{ScenePage as i}from"./ScenePage-DuDLJHcD.js";import{C as t,B as n}from"./ListItemExamples-D8nCsItv.js";import{C as o}from"./ArticleListItem-DxGThviP.js";import"./props-DeTBMa4e.js";import"./Article-CwMEcFAh.js";import"./document-xXZT4U1X.js";import"./button-BITHnOEL.js";import"./Probe-_bh6GtAM.js";import"./DocPage-_tAZtUkF.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-Bn2ZVd09.js";import"./CardGrid-BQl2QAul.js";import"./OverflowTip-CNHx2Lmb.js";import"./ViewSwitch-UzSt7bdX.js";import"./index-C9U1B3y4.js";import"./index-C5FwdY8w.js";import"./ListView-CpDtFOHo.js";import"./index-BUVKOyEB.js";import"./index.es-BS8qIsF-.js";import"./index-C0qK5ob3.js";import"./index-B7Mut7OZ.js";import"./index-Ba2a3Vmy.js";import"./index-seh2CWrK.js";import"./index-tOPzimAi.js";import"./index-DfnE3de2.js";import"./index-roaLu-fl.js";import"./index-D94QeOau.js";import"./index-W2bWa8KS.js";function s(){return e.jsx(o,{columnTitles:!0,columns:[{key:"name",title:"合同",render:"技术服务"},{key:"state",title:"状态",render:"审核中"},{key:"person",title:"负责人",render:"林宁"},{key:"date",title:"到期时间",render:"12月28日"}]})}const r=`import { CompositeListItem } from '@ds/business';

export default function Example() {
  return (
    <CompositeListItem
      columnTitles
      columns={[
        {
          key: 'name',
          title: '合同',
          render: '技术服务',
        },
        {
          key: 'state',
          title: '状态',
          render: '审核中',
        },
        {
          key: 'person',
          title: '负责人',
          render: '林宁',
        },
        {
          key: 'date',
          title: '到期时间',
          render: '12月28日',
        },
      ]}
    />
  );
}
`,m={title:"组合列表项 CompositeListItem",parts:["CompositeListItem","ListItemBar","ListActions"],scenes:[{name:"组合列表",note:"合同编号、明细和尾部汇总属于同一笔合同，放进一个条目便于对照。",id:"业务组件-列表--contract-page",find:".ds-composite-item",link:"/pattern/contracts",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{})}),code:r,anatomy:[{find:".ds-composite-heading, .ds-composite-mobile-label",name:"列标题",need:"可选",note:"解释下面每个值"},{find:".ds-composite-columns",name:"明细列",need:"必有",note:"按相同列宽对齐内容"}],states:[{title:"带列标题",note:"每列上方显示字段名。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})})},{title:"不带列标题",note:"信息含义清楚时省去列头。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{titles:!1})})},{title:"首行、尾行和阶段",note:"对照普通首行、阶段进度和尾部汇总。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{})})}],fit:["记录内有多列明细","需要共用的单号行和汇总行"],unfit:["纯标题摘要，用列表项","大量同行数据，用基础表格"],rules:[["共用单号放首行","多列不必重复"],["列含义不明显时保留标题","便于对齐阅读"],["合计放尾行","读完明细再核对结果"]]};function F(){return e.jsx(i,{guide:m})}export{F as Page};
