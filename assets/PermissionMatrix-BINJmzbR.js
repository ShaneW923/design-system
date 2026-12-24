import{r as n,j as t,B as a}from"./Story-DSuaXLQp.js";import{ScenePage as p}from"./ScenePage-Bv4fkPV4.js";import{P as l}from"./SettingsExamples-BPZ_qCQL.js";import{n as i}from"./ModalForm-DBIJSU6U.js";import{P as r}from"./SystemSettingsPage-BdImhBHW.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./SettingsLayout-Dnln54CB.js";import"./AppShell-CQ91NGQa.js";import"./ShellBadge-CTV9F0oF.js";import"./OverflowTip-BU2K9Anq.js";import"./nav-DaFkw2Zu.js";import"./index-DzmlCXiB.js";import"./TopBar-DIiYcJQl.js";import"./GlobalSearch-ElVfnGdT.js";import"./index-BiG0EVB5.js";import"./index-BzMdeeaQ.js";import"./scrollFormError-DKvwp6M_.js";import"./EditableTable-D_M3JU5U.js";import"./ResultPage-B8Dl6fXK.js";import"./index-8F8VavKg.js";import"./index-s34Q39AQ.js";import"./index-jc3K81CO.js";import"./index-DhTcYSqC.js";import"./useFormActions-ByrNpEER.js";import"./upload-CzAQwF0T.js";import"./index-z4O74vO7.js";import"./index-DTvi_It3.js";import"./index-BzzjlyvS.js";import"./index-BIIIwKqz.js";import"./index-Dw7uWXRp.js";import"./image-preview-group-DgwZ02HC.js";import"./index-CfiXYlpc.js";import"./StickyFooter-B6lwKsvF.js";function o({empty:e=!1}){const[m,s]=n.useState(e?{}:i());return t.jsxs(t.Fragment,{children:[t.jsx(r,{value:m,onChange:s}),t.jsx(a,{size:"small",onClick:()=>s(e?{}:i()),children:"还原权限"})]})}const d=`import {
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
`,u={title:"权限矩阵 PermissionMatrix",parts:["PermissionMatrix"],scenes:[{name:"系统设置",note:"进入角色与权限后按模块授权，同时核对当前角色能查看和修改的范围。",id:"业务组件-设置--system-page",find:".ds-settings-permissions",link:"/pattern/system-settings",width:1360,open:"text:角色与权限"}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{})}),code:d,anatomy:[{find:"thead th:nth-child(2)",name:"操作列",need:"必有",note:"分开列出不同权限"},{find:".ds-settings-permission-name",name:"模块名",need:"必有",note:"标明授权对象"},{find:"tbody .arco-checkbox",name:"勾选项",need:"必有",note:"显示当前授权状态"}],states:[{title:"全选和半选",note:"部分选择时上级显示半选，继续勾选可全选。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(l,{})})},{title:"只读",note:"不可编辑时保留各项原值。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(r,{disabled:!0,value:i(),onChange:()=>{}})})},{title:"新角色",note:"从没有勾选的角色开始逐项授权。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{empty:!0})})}],fit:["同一角色跨模块授权","需要比较查看与编辑范围"],unfit:["给成员分配角色，用成员管理","单一偏好，用设置项"],rules:[["查看是其他权限的前提","避免无法访问已授权功能"],["全选排除禁用项","保留不可更改的限制"],["所有者只读","防止误收回管理权限"]]};function tt(){return t.jsx(p,{guide:u})}export{tt as Page};
