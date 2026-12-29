import{r as m,cp as e,j as t,B as a}from"./Story-qSltfjsK.js";import{ScenePage as p}from"./ScenePage-DhLaKE0P.js";import{P as l}from"./SettingsExamples-BsU6iaVF.js";import{P as r}from"./SystemSettingsPage-D9IksqjT.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./SettingsLayout-BBe_rheK.js";import"./AppShell-TQkwlDXt.js";import"./ShellBadge-CIvcdjOJ.js";import"./OverflowTip-B4_zMOve.js";import"./nav-DaFkw2Zu.js";import"./index-CcLKug2y.js";import"./TopBar-CKhH0xAU.js";import"./GlobalSearch-DlurmUe9.js";import"./index-Cvr5yPbp.js";import"./index-ClEF2ZVl.js";import"./ResultPage-Bz3-8m8-.js";import"./index-C1d3HEz9.js";import"./index-Bnekka9O.js";import"./index-DGU3Yuik.js";import"./index-D0gvyCrF.js";import"./useFormActions-W0bL8G5G.js";import"./upload-0a5IYZlw.js";import"./index-BzB7Frsr.js";import"./index-CwKRJWbt.js";import"./index-BC7YAUZT.js";import"./index-DC5Py58K.js";import"./image-preview-group-BIirOcx7.js";import"./index-CPp0iz_L.js";import"./StickyFooter-BKvrss30.js";function o({empty:i=!1}){const[n,s]=m.useState(i?{}:e());return t.jsxs(t.Fragment,{children:[t.jsx(r,{value:n,onChange:s}),t.jsx(a,{size:"small",onClick:()=>s(i?{}:e()),children:"还原权限"})]})}const d=`import {
  PermissionMatrix,
  initialPermissions,
} from '@ds/business';
import { Button } from '@ds/react-arco';
import { useState } from 'react';

export default function Example({ empty = false }) {
  const [value, setValue] = useState(
    empty ? {} : initialPermissions(),
  );
  return (
    <>
      <PermissionMatrix value={value} onChange={setValue} />
      <Button
        size="small"
        onClick={() =>
          setValue(empty ? {} : initialPermissions())
        }
      >
        还原权限
      </Button>
    </>
  );
}
`,u={title:"权限矩阵 PermissionMatrix",parts:["PermissionMatrix"],scenes:[{name:"系统设置",note:"进入角色与权限后按模块授权，同时核对当前角色能查看和修改的范围。",id:"业务组件-设置--system-page",find:".ds-settings-permissions",link:"/pattern/system-settings",width:1360,open:"text:角色与权限"}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{})}),code:d,anatomy:[{find:"thead th:nth-child(2)",name:"操作列",need:"必有",note:"分开列出不同权限"},{find:".ds-settings-permission-name",name:"模块名",need:"必有",note:"标明授权对象"},{find:"tbody .arco-checkbox",name:"勾选项",need:"必有",note:"显示当前授权状态"}],states:[{title:"全选和半选",note:"部分选择时上级显示半选，继续勾选可全选。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(l,{})})},{title:"只读",note:"不可编辑时保留各项原值。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(r,{disabled:!0,value:e(),onChange:()=>{}})})},{title:"新角色",note:"从没有勾选的角色开始逐项授权。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{empty:!0})})}],fit:["同一角色跨模块授权","需要比较查看与编辑范围"],unfit:["给成员分配角色，用成员管理","单一偏好，用设置项"],rules:[["查看是其他权限的前提","避免无法访问已授权功能"],["全选排除禁用项","保留不可更改的限制"],["所有者只读","防止误收回管理权限"]]};function _(){return t.jsx(p,{guide:u})}export{_ as Page};
