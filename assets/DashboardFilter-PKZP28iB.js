import{r as e,j as t}from"./Story-0KeztqQK.js";import{ScenePage as s}from"./ScenePage-OSU9KGrB.js";import{F as n,L as d}from"./DashboardExamples-DBbr_qLR.js";import{a as l,D as u}from"./model-C6MYQh0W.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./index-BigMI-x9.js";import"./MetricCard-CofDqIHL.js";import"./index-3hECcU6e.js";import"./Sparkline-CO7mOFJ8.js";import"./ChartCard-B3qRbK6S.js";import"./index-BO_aXZLz.js";import"./index-Bup1azeT.js";import"./index-DZ1eyC1d.js";import"./index-DAg5fBB5.js";import"./BarChart-BxGdfeDd.js";import"./ChartLegend-4IQT8zz1.js";import"./useSeriesOrder-feT6Bkov.js";import"./DonutChart-CoohOCN5.js";import"./FunnelChart-Bib2rByu.js";import"./HeatmapChart-Bf-HDNXR.js";import"./GaugeChart-CmeD9q2a.js";import"./shell-CdoqLhqD.js";import"./ModalForm-D2tg2wKJ.js";import"./confirm-BBOQE3fL.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-CC0Nj8Ey.js";import"./isEqualWith-Do_JQrVS.js";import"./index-harkFgqA.js";import"./row-zexRycOa.js";import"./index-Br80g08Q.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./Person-CdNs1e9P.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./index-CK35PzkS.js";import"./index-C_DzScwV.js";import"./ListTemplate-BK2bPbmm.js";import"./PageContainer-DVdW0D3i.js";import"./index-D70stGDM.js";import"./time-picker-DF3V4kIp.js";import"./pad-Ce9AuOHC.js";import"./index-CPlSl-UA.js";import"./index-DazcWdWK.js";import"./index-CkL-HP5y.js";import"./index-DeQGuVZJ.js";import"./index-6EioWVG1.js";import"./index-edF17HQ5.js";import"./index-DMRlLcfl.js";import"./QuickFilterBar-CAB6R3_v.js";import"./index-CzhI0Dw3.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";/* empty css               */const c=[{key:"department",label:"部门",options:["研发","设计","产品","运营"]},{key:"project",label:"项目",options:["协作流程","资料中心"]}];function o({yearly:r=!1}){const[i,m]=e.useState({...l,compare:r?"year":"previous"}),[p,a]=e.useState("10:30");return t.jsx(u,{dimensions:c,value:i,onChange:m,updatedAt:p,onRefresh:()=>a(new Date().toLocaleTimeString())})}const h=`import {
  DashboardFilter,
  defaultDashboard,
  type DashboardValue,
} from '@ds/business';
import { useState } from 'react';

const dimensions = [
  { key: 'department', label: '部门', options: ['研发', '设计', '产品', '运营'] },
  { key: 'project', label: '项目', options: ['协作流程', '资料中心'] },
];

export default function Example({ yearly = false }) {
  const [value, setValue] = useState<DashboardValue>({
    ...defaultDashboard,
    compare: yearly ? 'year' : 'previous',
  });
  const [updated, setUpdated] = useState('10:30');
  return (
    <DashboardFilter
      dimensions={dimensions}
      value={value}
      onChange={setValue}
      updatedAt={updated}
      onRefresh={() => setUpdated(new Date().toLocaleTimeString())}
    />
  );
}
`,f={title:"筛选栏 DashboardFilter",parts:["DashboardFilter","StatisticsHelp"],scenes:[{name:"数据概览",note:"在整页图表前统一时间和部门，避免各张图使用不同范围。",id:"业务组件-数据概览--overview-page",find:".ds-dashboard-filter",link:"/pattern/dashboard",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{})}),code:h,anatomy:[{find:".arco-tabs",name:"时间范围",need:"必有",note:"在常用区间之间切换"},{find:".ds-dashboard-filter-tools",name:"条件区",need:"必有",note:"包含比较口径和更新时间"},{find:".arco-select",name:"选择器",need:"必有",note:"限定统计范围"}],states:[{title:"限定部门和项目",note:"选择部门后核对已用条件。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(n,{})})},{title:"点图表添加条件",note:"选中图表分类后出现可移除的条件。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(d,{})})},{title:"和去年同期比较",note:"默认与去年同期比较，仍能切换比较口径。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{yearly:!0})})}],fit:["多个图表共用日期","图表选中项需要统一清除"],unfit:["单表检索，用快捷筛选","复杂查询，用查询列表"],rules:[["筛选结果同步到地址","便于分享相同范围"],["清空维度保留时间与对比","避免重复配置"],["标明更新时间","帮助判断数据时效"]]};function Jt(){return t.jsx(s,{guide:f})}export{Jt as Page};
