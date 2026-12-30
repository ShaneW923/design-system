import{j as t}from"./Story-0KeztqQK.js";import{ScenePage as i}from"./ScenePage-OSU9KGrB.js";import{C as e,B as o}from"./ListItemExamples-B2ymWyoD.js";import{C as r}from"./ArticleListItem-CTc93xUt.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./Person-CdNs1e9P.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";import"./CardGrid-RJBl7StE.js";import"./OverflowTip-E1boOJAE.js";import"./ViewSwitch-CYqPU3XX.js";import"./index-DUmAxuMr.js";import"./index-NBUwBGqp.js";import"./ListView-DZNAqwNB.js";import"./EmptyValue-B5uukTwd.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-C4wOwn1d.js";import"./index.es-BS8qIsF-.js";import"./index-Cdwk910x.js";import"./index-DLWFLj4q.js";import"./index-CK35PzkS.js";import"./InfoGrid-BNagkzy9.js";import"./index-CuMZxxsQ.js";import"./index-3hECcU6e.js";import"./index-DYuVZQo_.js";import"./index-CPlSl-UA.js";import"./index-DsT7okwU.js";import"./IconAction-DaeDoSEz.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./index-Czb5chkv.js";import"./index-F4mCCk4B.js";import"./index-CvKS7FgT.js";import"./index-DgzBzuNo.js";function m(){return t.jsx(r,{columnTitles:!0,columns:[{key:"name",title:"合同",render:"技术服务"},{key:"state",title:"状态",render:"审核中"},{key:"person",title:"负责人",render:"林宁"},{key:"date",title:"到期时间",render:"12月28日"}]})}const n=`import { CompositeListItem } from '@ds/business';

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
`,s={title:"组合列表项 CompositeListItem",parts:["CompositeListItem","ListItemBar","ListActions"],scenes:[{name:"组合列表",note:"合同编号、明细和尾部汇总属于同一笔合同，放进一个条目便于对照。",id:"业务组件-列表--contract-page",find:".ds-composite-item",link:"/pattern/contracts",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(m,{})}),code:n,anatomy:[{find:".ds-composite-heading, .ds-composite-mobile-label",name:"列标题",need:"可选",note:"解释下面每个值"},{find:".ds-composite-columns",name:"明细列",need:"必有",note:"按相同列宽对齐内容"}],states:[{title:"带列标题",note:"每列上方显示字段名。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{})})},{title:"不带列标题",note:"信息含义清楚时省去列头。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{titles:!1})})},{title:"首行、尾行和阶段",note:"对照普通首行、阶段进度和尾部汇总。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{})})}],fit:["记录内有多列明细","需要共用的单号行和汇总行"],unfit:["纯标题摘要，用列表项","大量同行数据，用基础表格"],rules:[["共用单号放首行","多列不必重复"],["列含义不明显时保留标题","便于对齐阅读"],["合计放尾行","读完明细再核对结果"]]};function ot(){return t.jsx(i,{guide:s})}export{ot as Page};
