import{j as e}from"./Story-0KeztqQK.js";import{ScenePage as m}from"./ScenePage-OSU9KGrB.js";import{R as i}from"./RankList-Cy5vzUBe.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./Person-CdNs1e9P.js";import"./index-BO_aXZLz.js";import"./index-Bup1azeT.js";import"./index-DZ1eyC1d.js";function t({empty:s=!1,tie:n=!1}){const a=[{id:"1",name:"林一",value:28},{id:"2",name:"周颖",value:n?28:24},{id:"3",name:"陈宁",value:16},{id:"4",name:"周敏",value:9}];return e.jsx(i,{items:s?[]:a,unit:"次"})}const r=`import { RankList } from '@ds/business';

export default function Example({
  empty = false,
  tie = false,
}) {
  const items = [
    { id: '1', name: '林一', value: 28 },
    {
      id: '2',
      name: '周颖',
      value: tie ? 28 : 24,
    },
    { id: '3', name: '陈宁', value: 16 },
    { id: '4', name: '周敏', value: 9 },
  ];
  return (
    <RankList
      items={empty ? [] : items}
      unit="次"
    />
  );
}
`,o={title:"排行 RankList",parts:["RankList"],scenes:[{name:"团队工作台",note:"与团队统计放在一起，按名次找出贡献较高的成员。",id:"业务组件-工作台--team-page",find:".ds-wb-ranks",link:"/pattern/team-workbench",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})}),code:r,anatomy:[{find:".ds-wb-rank",name:"名次",need:"必有",note:"按列表顺序生成"},{find:".ds-wb-number",name:"数量",need:"必有",note:"数值后显示单位"},{find:".arco-avatar",name:"头像",need:"可选",note:"仅人员榜使用"}],states:[{title:"项目排行",note:"项目排行省去人员头像。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{avatar:!1,items:[{id:"1",name:"项目协作",value:23}]})})},{title:"暂无排行",note:"暂无数据时不显示虚构名次。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{empty:!0})})},{title:"相同数值",note:"同值时仍按列表顺序展示。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{tie:!0})})}],fit:["同一口径下比较成员","项目数量按大小排序"],unfit:["连续日期，用趋势图","多个指标综合比较，用明细表卡片"],rules:[["先排序再展示","名次按传入次序生成"],["非人员关闭头像","避免把部门误认为个人"],["各行使用相同单位","可直接比较"]]};function q(){return e.jsx(m,{guide:o})}export{q as Page};
