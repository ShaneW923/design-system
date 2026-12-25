import{r as o,j as t}from"./Story-BExv71Oe.js";import{ScenePage as s}from"./ScenePage-WO_16eDY.js";import{a as n,D as r}from"./SettingsExamples-fmycuHQR.js";import{c as m,b as a,S as p}from"./SystemSettingsPage-CVemYZ3f.js";import{S as c}from"./index-BjWgG6yg.js";import"./props-DeTBMa4e.js";import"./Article-JelCrgqs.js";import"./document-lwFbIF42.js";import"./button-Cq1_jFoO.js";import"./Probe-DMr1nGbp.js";import"./DocPage-Bewg8pOg.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-gl2AR4Kr.js";import"./ModalForm-DJNvZTLz.js";import"./scrollFormError-DKvwp6M_.js";import"./EditableTable-C8vY18HK.js";import"./SettingsLayout-QKPX57Yc.js";import"./confirm-DFr4QxH6.js";import"./AppShell-CA6xXI1t.js";import"./ShellBadge-C1GCSRZj.js";import"./OverflowTip-GNXh_4p5.js";import"./nav-DaFkw2Zu.js";import"./index-BTDW_HMa.js";import"./TopBar-D2BQT6xM.js";import"./GlobalSearch-sdaaf3ED.js";import"./index-D9XNCniY.js";import"./ResultPage-CszJ2qtY.js";import"./index-CkFQyNnq.js";import"./index-tw96ehRc.js";import"./index-CCR2lYij.js";import"./index-BY5__r84.js";import"./useFormActions-DL602QHG.js";import"./upload-LIVeR_f0.js";import"./index-DQNcKsXQ.js";import"./index-BecTV03w.js";import"./index-CUmw-3yV.js";import"./index-BubWKDFx.js";import"./index-CV3heboA.js";import"./image-preview-group-DqwgRMRi.js";import"./index-C2Uprp_t.js";import"./StickyFooter-B4DeTKlo.js";function d(){const[e,i]=o.useState(!1);return t.jsx(m,{name:"订阅通知",description:e?"项目状态变化时提醒我":"已关闭项目变更提醒",children:t.jsx(c,{"aria-label":"订阅通知",checked:e,onChange:i})})}const l=`import { SettingItem } from '@ds/business';
import { useState } from 'react';
import { Switch } from '@ds/react-arco';

export default function Example() {
  const [on, setOn] = useState(false);
  return (
    <SettingItem
      name="订阅通知"
      description={
        on
          ? '项目状态变化时提醒我'
          : '已关闭项目变更提醒'
      }
    >
      <Switch
        aria-label="订阅通知"
        checked={on}
        onChange={setOn}
      />
    </SettingItem>
  );
}
`;function g(){const[e,i]=o.useState();return t.jsx(a,{value:e,onChange:i})}const u={title:"设置项 SettingItem",parts:["SettingItem","SettingSection","EditableSettingSection","DangerZone","SettingsImageUpload"],scenes:[{name:"个人设置",note:"同一行解释设置含义和当前值，阅读说明后就能操作右侧控件。",id:"业务组件-设置--personal-page",find:".ds-setting-item",link:"/pattern/personal-settings",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(d,{})}),code:l,anatomy:[{find:".ds-setting-label",name:"设置名称",need:"必有",note:"说明选项含义"},{find:".ds-setting-control",name:"控件",need:"必有",note:"展示或修改当前值"}],states:[{title:"立即生效和区块编辑",note:"对照即时开关和区块编辑。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(n,{})})},{title:"整页保存",note:"多个关联字段放在同一保存范围。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(p,{syncHash:!1})})},{title:"危险操作",note:"删除团队要先输入团队名称，名称一致才能确认。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(r,{})})},{title:"图片上传",note:"选择图片后展示本地预览。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(g,{})})}],fit:["单一偏好立即生效","独立区块需要单独保存"],unfit:["大量关联字段，用分组表单","多角色授权，用权限矩阵"],rules:[["开关立即生效","避免重复保存"],["关联字段统一提交","避免部分更新"],["危险区独立排列并核对对象名","降低误操作风险"]]};function ot(){return t.jsx(s,{guide:u})}export{ot as Page};
