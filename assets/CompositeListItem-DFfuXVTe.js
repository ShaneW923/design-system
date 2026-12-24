import{j as e}from"./Story-DSuaXLQp.js";import{ScenePage as i}from"./ScenePage-Bv4fkPV4.js";import{C as t,B as n}from"./ListItemExamples-DO3wOPlY.js";import{C as o}from"./ArticleListItem-D3CIhbTB.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./CardGrid-Bea0l5iX.js";import"./OverflowTip-BU2K9Anq.js";import"./ViewSwitch-DWOS6-mY.js";import"./index-FlHa3eOE.js";import"./index-DzmlCXiB.js";import"./ListView-RheSpmqW.js";import"./index-5q0QLq78.js";import"./index.es-BS8qIsF-.js";import"./index-Dq5QBmbp.js";import"./index-DEIxruv6.js";import"./index-CsQ0V_01.js";import"./index-Dw7uWXRp.js";import"./index-Bm9aYQJ8.js";import"./index-CQPbH4yF.js";import"./index-DEjYn6ld.js";import"./index-OqEbAYc-.js";import"./index-DMzfvk5R.js";function s(){return e.jsx(o,{columnTitles:!0,columns:[{key:"name",title:"合同",render:"技术服务"},{key:"state",title:"状态",render:"审核中"},{key:"person",title:"负责人",render:"林宁"},{key:"date",title:"到期时间",render:"12月28日"}]})}const r=`import { CompositeListItem } from '@ds/business';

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
