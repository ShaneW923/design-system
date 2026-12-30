import{r as p,j as t,B as a}from"./Story-0KeztqQK.js";import{ScenePage as l}from"./ScenePage-OSU9KGrB.js";import{P as d}from"./SettingsExamples-BzDq61WL.js";import{P as r,f as u,i as c}from"./SystemSettingsPage-rPypcvsl.js";import"./shell-CdoqLhqD.js";/* empty css               */import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./SettingsLayout-CK_gDFPW.js";import"./confirm-BBOQE3fL.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./AppShell-n4OcFrrP.js";import"./ShellBadge-DXzdDPhD.js";import"./index-CCsKSGAq.js";import"./OverflowTip-E1boOJAE.js";import"./nav-DaFkw2Zu.js";import"./index-NBUwBGqp.js";import"./TopBar-Rkkrg7tx.js";import"./GlobalSearch-CZSMuQWD.js";import"./index-jb_vTbXB.js";import"./index-DAg5fBB5.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-Br80g08Q.js";import"./index-4umOfnVz.js";import"./PageContainer-DVdW0D3i.js";import"./index-CJ2pMJS1.js";import"./ResultPage-CpeY8fYZ.js";import"./index-BvmbQrdF.js";import"./index-Bup1azeT.js";import"./index-DZ1eyC1d.js";import"./index-CqKo2f5b.js";import"./index-DyrQ0oAT.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./index-BWSxdH3f.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./Person-CdNs1e9P.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./index-BigMI-x9.js";import"./index-CK35PzkS.js";import"./TableCard-C7HWHODC.js";import"./upload-CFUI_w2r.js";import"./index-BO_aXZLz.js";import"./index-CwZfDL_t.js";import"./index-DeuNfvtc.js";import"./index-DMRlLcfl.js";import"./index-DYuVZQo_.js";import"./image-preview-group-CIYMYcQ0.js";import"./index-BmIP9qj2.js";import"./useFormActions-CXkCtENI.js";import"./ModalForm-D2tg2wKJ.js";import"./index-CC0Nj8Ey.js";import"./index-harkFgqA.js";import"./row-zexRycOa.js";import"./StatusDot-CJ-mmpLF.js";import"./StickyFooter-D8T8IJ82.js";import"./index-C_DzScwV.js";import"./ListTemplate-BK2bPbmm.js";import"./index-D70stGDM.js";import"./time-picker-DF3V4kIp.js";import"./pad-Ce9AuOHC.js";import"./index-CPlSl-UA.js";import"./index-DazcWdWK.js";import"./index-CkL-HP5y.js";import"./index-DeQGuVZJ.js";import"./index-6EioWVG1.js";import"./index-edF17HQ5.js";import"./QuickFilterBar-CAB6R3_v.js";import"./index-CzhI0Dw3.js";const s=["项目","任务","审批"].map(i=>({name:i,items:[{id:`${i}-content`,name:`${i}内容`},{id:`${i}-record`,name:`${i}记录`}]})),o=Object.fromEntries(s.flatMap(i=>i.items).map(i=>[i.id,[!0,!1,!1,!1,!1]]));function m({empty:i=!1}){const[n,e]=p.useState(i?{}:o);return t.jsxs(t.Fragment,{children:[t.jsx(r,{modules:s,value:n,onChange:e}),t.jsx(a,{size:"small",onClick:()=>e(i?{}:o),children:"还原权限"})]})}const f=`import {
  PermissionMatrix,
  type PermissionModule,
  type PermissionValue,
} from '@ds/business';
import { Button } from '@ds/react-arco';
import { useState } from 'react';

const modules: PermissionModule[] = ['项目', '任务', '审批'].map((name) => ({
  name,
  items: [
    { id: \`\${name}-content\`, name: \`\${name}内容\` },
    { id: \`\${name}-record\`, name: \`\${name}记录\` },
  ],
}));
// 每个权限项按「查看、新建、编辑、删除、管理」的顺序记录
const viewOnly: PermissionValue = Object.fromEntries(
  modules
    .flatMap((module) => module.items)
    .map((item) => [item.id, [true, false, false, false, false]]),
);

export default function Example({ empty = false }) {
  const [value, setValue] = useState(empty ? {} : viewOnly);
  return (
    <>
      <PermissionMatrix modules={modules} value={value} onChange={setValue} />
      <Button size="small" onClick={() => setValue(empty ? {} : viewOnly)}>
        还原权限
      </Button>
    </>
  );
}
`,x={title:"权限矩阵 PermissionMatrix",parts:["PermissionMatrix"],scenes:[{name:"系统设置",note:"进入角色与权限后按模块授权，同时核对当前角色能查看和修改的范围。",id:"业务组件-设置--system-page",find:".ds-settings-permissions",link:"/pattern/system-settings",width:1360,open:"text:角色与权限"}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(m,{})}),code:f,anatomy:[{find:"thead th:nth-child(2)",name:"操作列",need:"必有",note:"分开列出不同权限"},{find:".ds-settings-permission-name",name:"模块名",need:"必有",note:"标明授权对象"},{find:"tbody .arco-checkbox",name:"勾选项",need:"必有",note:"显示当前授权状态"}],states:[{title:"全选和半选",note:"部分选择时上级显示半选，继续勾选可全选。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(d,{})})},{title:"只读",note:"不可编辑时保留各项原值。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(r,{disabled:!0,disabledReason:"所有者拥有全部权限",modules:u,value:c(),onChange:()=>{}})})},{title:"新角色",note:"从没有勾选的角色开始逐项授权。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(m,{empty:!0})})}],fit:["同一角色跨模块授权","需要比较查看与编辑范围"],unfit:["给成员分配角色，用成员管理","单一偏好，用设置项"],rules:[["查看是其他权限的前提","避免无法访问已授权功能"],["全选排除禁用项","保留不可更改的限制"],["所有者只读","防止误收回管理权限"]]};function _t(){return t.jsx(l,{guide:x})}export{_t as Page};
