import{j as e,ao as a,T as s}from"./Story-qSltfjsK.js";import{ScenePage as r}from"./ScenePage-DhLaKE0P.js";import{H as o}from"./DetailExamples-DHVjBTb-.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./CommentList-C9rvB7M5.js";import"./PersonGroup-kNHIA_MO.js";function t({compact:i=!1}){return e.jsx(a,{title:"项目交付",number:"PRJ-024",size:i?"drawer":"page",meta:[{label:"负责人",value:"林宁"},{label:"交付日期",value:"2026-12-28"}],status:e.jsx(s,{color:"arcoblue",children:"执行中"})})}const l=`import { DetailHeader } from '@ds/business';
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
`,n={title:"详情头部 DetailHeader",parts:["DetailHeader"],scenes:[{name:"详情页",note:"放在项目详情最上方，阅读字段之前先确认项目编号和进展。",id:"业务组件-详情查看--page",find:".ds-detail-header",link:"/pattern/details",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})}),code:l,anatomy:[{find:".ds-detail-title",name:"标题",need:"必有",note:"提示当前项目"},{find:".ds-detail-muted",name:"编号",need:"可选",note:"区分同名项目"},{find:".ds-detail-meta",name:"概要",need:"可选",note:"展示负责人等关键属性"}],states:[{title:"带阶段条",note:"阶段条展示当前进度和后续节点。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(o,{})})},{title:"长标题",note:"长名称与其他信息共同排布。",wide:!0,children:e.jsxs("div",{className:"site-business-demo",children:[e.jsx(a,{title:"跨区域客户支持与售后服务协同平台建设项目第三阶段评审材料"})," "]})},{title:"紧凑标题",note:"抽屉内用紧凑标题，给内容留出更多空间。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{compact:!0})})}],fit:["需要识别同名记录","详情包含阶段进度和操作"],unfit:["列表页标题，用页面容器","只列多个静态字段，用信息网格"],rules:[["标题旁保留编号","区分同名对象"],["阶段条放在摘要之后","先了解对象再判断进度"],["操作统一放右侧","减少反复查找"]]};function E(){return e.jsx(r,{guide:n})}export{E as Page};
