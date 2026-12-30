import{r as o,j as e,S as i}from"./Story-0KeztqQK.js";import{ScenePage as l}from"./ScenePage-OSU9KGrB.js";import{P as r}from"./Person-CdNs1e9P.js";import{I as a}from"./IconAction-DaeDoSEz.js";import{E as n}from"./EmptyValue-B5uukTwd.js";import{S as m}from"./StatusDot-CJ-mmpLF.js";import{P as p}from"./PersonGroup-BoeC6_AG.js";import{I as c}from"./index-Cdwk910x.js";import{I as d}from"./index-DsT7okwU.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./index-CCsKSGAq.js";function u(){const[t,s]=o.useState(!1);return e.jsxs(i,{wrap:!0,size:16,children:[e.jsx(m,{text:"进行中"}),e.jsx(r,{name:"林宁"}),"截止日期 ",e.jsx(n,{}),e.jsx(a,{label:t?"取消星标":"星标","aria-pressed":t,icon:t?e.jsx(c,{}):e.jsx(d,{}),onClick:()=>s(!t)})]})}const x=`import {
  StatusDot,
  EmptyValue,
  Person,
  IconAction,
} from '@ds/business';
import { IconStar, IconStarFill } from '@ds/react-arco/icon';
import { Space } from '@ds/react-arco';
import { useState } from 'react';
export default function Example() {
  const [marked, set] = useState(false);
  return (
    <Space wrap size={16}>
      <StatusDot text="进行中" />
      <Person name="林宁" />
      截止日期 <EmptyValue />
      <IconAction
        label={marked ? '取消星标' : '星标'}
        aria-pressed={marked}
        icon={marked ? <IconStarFill /> : <IconStar />}
        onClick={() => set(!marked)}
      />
    </Space>
  );
}
`;function j(){return e.jsx(r,{name:"陈二"})}function f(){const[t,s]=o.useState(!1);return e.jsx(a,{label:t?"取消星标":"星标","aria-pressed":t,icon:t?e.jsx(c,{}):e.jsx(d,{}),onClick:()=>s(!t)})}const S={title:"单元格 Cells",parts:["StatusDot","EmptyValue","IconAction","Person","PersonAvatar","PersonGroup"],scenes:[{name:"基础表格",note:"在每一行固定位置呈现人员、状态和操作，便于跨行核对。",id:"业务组件-表格-基础表格--default",find:"tbody tr:has(.arco-avatar)",link:"/pattern/basic-table",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(u,{})}),code:x,anatomy:[{find:".arco-badge",name:"状态点",need:"可选",note:"颜色旁写出状态"},{find:".arco-avatar",name:"人员",need:"可选",note:"照片或名字辅助辨认"},{find:"button",name:"图标操作",need:"可选",note:"标记当前记录"}],states:[{title:"状态点",note:"绿色圆点配合完成文字。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(m,{status:"success",text:"已完成"})})},{title:"图标操作",note:"图标表达单行动作，指向时显示名称。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(f,{})})},{title:"空值",note:"缺失字段保留短横线。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(e.Fragment,{children:e.jsxs(i,{children:["截止时间",e.jsx(n,{})]})})})},{title:"人员",note:"用一个头像和姓名识别负责人。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(j,{})})},{title:"成员组",note:"多人头像叠放，超出显示剩余数量。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(p,{names:["林一","陈二","周三","王四","李五"]})})},{title:"长姓名",note:"长姓名占用更多横向空间。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{name:"亚历山大·伊万诺维奇·彼得罗夫"})})}],fit:["同一列重复显示状态","单行内要识别多位成员"],unfit:["展示完整对象，用记录卡片","批量处理，用表格工具栏"],rules:[["状态点旁保留文字","降低对颜色的依赖"],["空值显示短横线","与数值零区分"],["图标按钮提供动作名称","悬停能识别用途"]]};function J(){return e.jsx(l,{guide:S})}export{J as Page};
