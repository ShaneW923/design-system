import{r as n,j as t,B as a}from"./Story-BymA7jlQ.js";import{ScenePage as p}from"./ScenePage-DuDLJHcD.js";import{P as l}from"./SettingsExamples-D4KiLHfj.js";import{n as i}from"./ModalForm-2xcu2mHR.js";import{P as r}from"./SystemSettingsPage-C4mT4x_i.js";import"./props-DeTBMa4e.js";import"./Article-CwMEcFAh.js";import"./document-xXZT4U1X.js";import"./button-BITHnOEL.js";import"./Probe-_bh6GtAM.js";import"./DocPage-_tAZtUkF.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-Bn2ZVd09.js";import"./SettingsLayout-SzI_sfFo.js";import"./confirm-VQ7HDEvE.js";import"./AppShell-CqFUV4AM.js";import"./ShellBadge-qWZvfirI.js";import"./OverflowTip-CNHx2Lmb.js";import"./nav-DaFkw2Zu.js";import"./index-C5FwdY8w.js";import"./TopBar-BDaC-Dpf.js";import"./GlobalSearch-BRYomm44.js";import"./index-DG9nREz_.js";import"./index-R_FFdCyD.js";import"./scrollFormError-DKvwp6M_.js";import"./EditableTable-B81dGRix.js";import"./ResultPage-vfjkhwn0.js";import"./index-DE4WP9kt.js";import"./index-DRLCjbyz.js";import"./index-DW8UXbbT.js";import"./index-o7qwInP8.js";import"./useFormActions-C8sVVubW.js";import"./upload-CduUBEj_.js";import"./index-CULfPC37.js";import"./index-CjqOWHf5.js";import"./index-hhTQRXlR.js";import"./index-b7AlAV5_.js";import"./index-seh2CWrK.js";import"./image-preview-group-D-p0eyYh.js";import"./index-BsllwzAj.js";import"./StickyFooter-BF5jVMe6.js";function o({empty:e=!1}){const[m,s]=n.useState(e?{}:i());return t.jsxs(t.Fragment,{children:[t.jsx(r,{value:m,onChange:s}),t.jsx(a,{size:"small",onClick:()=>s(e?{}:i()),children:"还原权限"})]})}const d=`import {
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
`,u={title:"权限矩阵 PermissionMatrix",parts:["PermissionMatrix"],scenes:[{name:"系统设置",note:"进入角色与权限后按模块授权，同时核对当前角色能查看和修改的范围。",id:"业务组件-设置--system-page",find:".ds-settings-permissions",link:"/pattern/system-settings",width:1360,open:"text:角色与权限"}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{})}),code:d,anatomy:[{find:"thead th:nth-child(2)",name:"操作列",need:"必有",note:"分开列出不同权限"},{find:".ds-settings-permission-name",name:"模块名",need:"必有",note:"标明授权对象"},{find:"tbody .arco-checkbox",name:"勾选项",need:"必有",note:"显示当前授权状态"}],states:[{title:"全选和半选",note:"部分选择时上级显示半选，继续勾选可全选。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(l,{})})},{title:"只读",note:"不可编辑时保留各项原值。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(r,{disabled:!0,value:i(),onChange:()=>{}})})},{title:"新角色",note:"从没有勾选的角色开始逐项授权。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{empty:!0})})}],fit:["同一角色跨模块授权","需要比较查看与编辑范围"],unfit:["给成员分配角色，用成员管理","单一偏好，用设置项"],rules:[["查看是其他权限的前提","避免无法访问已授权功能"],["全选排除禁用项","保留不可更改的限制"],["所有者只读","防止误收回管理权限"]]};function it(){return t.jsx(p,{guide:u})}export{it as Page};
