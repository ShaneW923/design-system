import{j as e,T as o}from"./Story-0KeztqQK.js";import{ScenePage as m}from"./ScenePage-OSU9KGrB.js";import{H as a}from"./DetailExamples-nfiim6UW.js";import{b as i}from"./DetailDrawer-B7iWr0zi.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./Person-CdNs1e9P.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./ActionBar-B7vWSet1.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./projectData-BNfXOFtl.js";import"./PersonGroup-BoeC6_AG.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";/* empty css               */import"./IconAction-DaeDoSEz.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./timeline-BsY5LpOX.js";import"./index-BigMI-x9.js";import"./index-CK35PzkS.js";import"./index-Br80g08Q.js";function t({compact:r=!1}){return e.jsx(i,{title:"项目交付",number:"PRJ-024",size:r?"drawer":"page",meta:[{label:"负责人",value:"林宁"},{label:"交付日期",value:"2026-12-28"}],status:e.jsx(o,{color:"arcoblue",children:"执行中"})})}const s=`import { DetailHeader } from '@ds/business';
import { Tag } from '@ds/react-arco';

export default function Example({
  compact = false,
}) {
  return (
    <DetailHeader
      title="项目交付"
      number="PRJ-024"
      size={compact ? 'drawer' : 'page'}
      meta={[
        { label: '负责人', value: '林宁' },
        {
          label: '交付日期',
          value: '2026-12-28',
        },
      ]}
      status={<Tag color="arcoblue">执行中</Tag>}
    />
  );
}
`,p={title:"详情头部 DetailHeader",parts:["DetailHeader"],scenes:[{name:"详情页",note:"放在项目详情最上方，阅读字段之前先确认项目编号和进展。",id:"业务组件-详情查看--page",find:".ds-detail-header",link:"/pattern/details",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})}),code:s,anatomy:[{find:".ds-detail-title",name:"标题",need:"必有",note:"提示当前项目"},{find:".ds-detail-muted",name:"编号",need:"可选",note:"区分同名项目"},{find:".ds-detail-meta",name:"概要",need:"可选",note:"展示负责人等关键属性"}],states:[{title:"带阶段条",note:"阶段条展示当前进度和后续节点。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{})})},{title:"长标题",note:"长名称与其他信息共同排布。",wide:!0,children:e.jsxs("div",{className:"site-business-demo",children:[e.jsx(i,{title:"跨区域客户支持与售后服务协同平台建设项目第三阶段评审材料"})," "]})},{title:"紧凑标题",note:"抽屉内用紧凑标题，给内容留出更多空间。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{compact:!0})})}],fit:["需要识别同名记录","详情包含阶段进度和操作"],unfit:["列表页标题，用页面容器","只列多个静态字段，用信息网格"],rules:[["标题旁保留编号","区分同名对象"],["阶段条放在摘要之后","先了解对象再判断进度"],["操作统一放右侧","减少反复查找"]]};function ee(){return e.jsx(m,{guide:p})}export{ee as Page};
