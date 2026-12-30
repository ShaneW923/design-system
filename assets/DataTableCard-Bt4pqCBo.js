import{r as m,j as e,F as s}from"./Story-0KeztqQK.js";import{ScenePage as p}from"./ScenePage-OSU9KGrB.js";import{D as d,C as n}from"./DashboardExamples-DBbr_qLR.js";import{f as o}from"./model-C6MYQh0W.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./index-BigMI-x9.js";import"./MetricCard-CofDqIHL.js";import"./index-3hECcU6e.js";import"./Sparkline-CO7mOFJ8.js";import"./ChartCard-B3qRbK6S.js";import"./index-BO_aXZLz.js";import"./index-Bup1azeT.js";import"./index-DZ1eyC1d.js";import"./index-DAg5fBB5.js";import"./BarChart-BxGdfeDd.js";import"./ChartLegend-4IQT8zz1.js";import"./useSeriesOrder-feT6Bkov.js";import"./DonutChart-CoohOCN5.js";import"./FunnelChart-Bib2rByu.js";import"./HeatmapChart-Bf-HDNXR.js";import"./GaugeChart-CmeD9q2a.js";import"./shell-CdoqLhqD.js";import"./ModalForm-D2tg2wKJ.js";import"./confirm-BBOQE3fL.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-CC0Nj8Ey.js";import"./isEqualWith-Do_JQrVS.js";import"./index-harkFgqA.js";import"./row-zexRycOa.js";import"./index-Br80g08Q.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./Person-CdNs1e9P.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./index-CK35PzkS.js";import"./index-C_DzScwV.js";import"./ListTemplate-BK2bPbmm.js";import"./PageContainer-DVdW0D3i.js";import"./index-D70stGDM.js";import"./time-picker-DF3V4kIp.js";import"./pad-Ce9AuOHC.js";import"./index-CPlSl-UA.js";import"./index-DazcWdWK.js";import"./index-CkL-HP5y.js";import"./index-DeQGuVZJ.js";import"./index-6EioWVG1.js";import"./index-edF17HQ5.js";import"./index-DMRlLcfl.js";import"./QuickFilterBar-CAB6R3_v.js";import"./index-CzhI0Dw3.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";/* empty css               */const r=[{id:"d1",name:"研发",value:742,trend:6.5,values:[96,104,99,112,108,110,113]},{id:"d2",name:"产品",value:518,trend:-2.1,values:[78,74,76,71,73,75,71]},{id:"d3",name:"设计",value:436,trend:3.4,values:[58,60,61,63,62,65,67]}],i=[{id:"m1",name:"林一",value:132,trend:8.2,values:[16,17,18,19,20,20,22]},{id:"m2",name:"陈二",value:118,trend:-1.5,values:[18,17,17,16,17,17,16]}];function l(){const[t,a]=m.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(s,{checked:t,onChange:a,children:"只看产品部门"}),e.jsx(o,{title:"完成任务明细",valueLabel:"完成任务",unit:"项",views:[{key:"department",label:"部门",rows:t?r.slice(1,2):r},{key:"member",label:"成员",rows:t?i.slice(1):i,person:!0}]})]})}const u=`import { useState } from 'react';
import { Checkbox } from '@ds/react-arco';
import { DataTableCard, type DataTableRow } from '@ds/business';

const departments: DataTableRow[] = [
  { id: 'd1', name: '研发', value: 742, trend: 6.5, values: [96, 104, 99, 112, 108, 110, 113] },
  { id: 'd2', name: '产品', value: 518, trend: -2.1, values: [78, 74, 76, 71, 73, 75, 71] },
  { id: 'd3', name: '设计', value: 436, trend: 3.4, values: [58, 60, 61, 63, 62, 65, 67] },
];
const members: DataTableRow[] = [
  { id: 'm1', name: '林一', value: 132, trend: 8.2, values: [16, 17, 18, 19, 20, 20, 22] },
  { id: 'm2', name: '陈二', value: 118, trend: -1.5, values: [18, 17, 17, 16, 17, 17, 16] },
];

export default function Example() {
  const [filtered, setFiltered] = useState(false);
  return (
    <>
      <Checkbox checked={filtered} onChange={setFiltered}>
        只看产品部门
      </Checkbox>
      <DataTableCard
        title="完成任务明细"
        valueLabel="完成任务"
        unit="项"
        views={[
          {
            key: 'department',
            label: '部门',
            rows: filtered ? departments.slice(1, 2) : departments,
          },
          {
            key: 'member',
            label: '成员',
            rows: filtered ? members.slice(1) : members,
            person: true,
          },
        ]}
      />
    </>
  );
}
`,c={title:"明细表卡片 DataTableCard",parts:["DataTableCard","DashboardCardState"],scenes:[{name:"数据概览",note:"放在图形下方，先发现异常再逐行核对数值和走势。",id:"业务组件-数据概览--overview-page",find:".ds-dashboard-table",link:"/pattern/dashboard",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(l,{})}),code:u,anatomy:[{find:".ds-dashboard-table-head",name:"标题区",need:"必有",note:"标明明细范围"},{find:".ds-dashboard-table-scroll",name:"表格",need:"必有",note:"对齐每一行数据"},{find:".ds-dashboard-share",name:"占比",need:"自动",note:"对照条形与数值"}],states:[{title:"切换统计维度",note:"点「项目」或「成员」，明细和合计一起重新统计。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(d,{})})},{title:"加载、空和失败",note:"对比三种数据反馈。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{})})},{title:"暂无记录",note:"筛选结果为空时保留表格结构。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(o,{title:"任务明细",valueLabel:"完成任务",views:[{key:"department",label:"部门",rows:[]}]})})}],fit:["图表下方核对来源","需要同时查看占比和趋势"],unfit:["只看名次，用排行","批量维护记录，用基础表格"],rules:[["合计覆盖全部筛选结果","避免误当本页小计"],["占比旁保留数字","方便核对相近的比例"],["走势放在同一行","不用跳到另一张图找对象"]]};function Je(){return e.jsx(p,{guide:c})}export{Je as Page};
