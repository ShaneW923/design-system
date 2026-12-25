import{r as n,j as t,B as a}from"./Story-BExv71Oe.js";import{ScenePage as p}from"./ScenePage-WO_16eDY.js";import{P as l}from"./SettingsExamples-fmycuHQR.js";import{n as i}from"./ModalForm-DJNvZTLz.js";import{P as r}from"./SystemSettingsPage-CVemYZ3f.js";import"./props-DeTBMa4e.js";import"./Article-JelCrgqs.js";import"./document-lwFbIF42.js";import"./button-Cq1_jFoO.js";import"./Probe-DMr1nGbp.js";import"./DocPage-Bewg8pOg.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-gl2AR4Kr.js";import"./SettingsLayout-QKPX57Yc.js";import"./confirm-DFr4QxH6.js";import"./AppShell-CA6xXI1t.js";import"./ShellBadge-C1GCSRZj.js";import"./OverflowTip-GNXh_4p5.js";import"./nav-DaFkw2Zu.js";import"./index-BTDW_HMa.js";import"./TopBar-D2BQT6xM.js";import"./GlobalSearch-sdaaf3ED.js";import"./index-D9XNCniY.js";import"./index-BjWgG6yg.js";import"./scrollFormError-DKvwp6M_.js";import"./EditableTable-C8vY18HK.js";import"./ResultPage-CszJ2qtY.js";import"./index-CkFQyNnq.js";import"./index-tw96ehRc.js";import"./index-CCR2lYij.js";import"./index-BY5__r84.js";import"./useFormActions-DL602QHG.js";import"./upload-LIVeR_f0.js";import"./index-DQNcKsXQ.js";import"./index-BecTV03w.js";import"./index-CUmw-3yV.js";import"./index-BubWKDFx.js";import"./index-CV3heboA.js";import"./image-preview-group-DqwgRMRi.js";import"./index-C2Uprp_t.js";import"./StickyFooter-B4DeTKlo.js";function o({empty:e=!1}){const[m,s]=n.useState(e?{}:i());return t.jsxs(t.Fragment,{children:[t.jsx(r,{value:m,onChange:s}),t.jsx(a,{size:"small",onClick:()=>s(e?{}:i()),children:"还原权限"})]})}const d=`import {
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
