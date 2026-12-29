import{r as o,j as t}from"./Story-DT2heVNY.js";import{ScenePage as s}from"./ScenePage-D8Dro72y.js";import{a as n,D as r}from"./SettingsExamples-V7mg9uHu.js";import{c as m,b as a,S as p}from"./SystemSettingsPage-BVzPYKlY.js";import{S as c}from"./index-2IOVpVba.js";import"./props-DeTBMa4e.js";import"./Article-B1eM-J3y.js";import"./document-BTUGcspV.js";import"./button-MdeLGieb.js";import"./Probe-DAjOaphx.js";import"./DocPage-jXiPm0Qr.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-BsdaB4do.js";import"./ModalForm-RYDo_0aI.js";import"./scrollFormError-DKvwp6M_.js";import"./EditableTable-KNOPa-ms.js";import"./SettingsLayout-DprzZvbX.js";import"./confirm-DdFkXzNi.js";import"./AppShell-PP_oPwUU.js";import"./ShellBadge-BB7pfIX-.js";import"./OverflowTip-CpV5wixZ.js";import"./nav-DaFkw2Zu.js";import"./index-D1Hnd-LT.js";import"./TopBar-B0m2iJSx.js";import"./GlobalSearch-BpHaSrxu.js";import"./index-Dy23nZfg.js";import"./ResultPage-B4F9UYZy.js";import"./index-PX_Uzvr7.js";import"./index-CvA2qKdR.js";import"./index-CjrT9_ef.js";import"./index-BPNSTU9t.js";import"./useFormActions-D2yek3tp.js";import"./upload-ixrx7Ewu.js";import"./index-Ci0EQJwh.js";import"./index-CAzYtkJ_.js";import"./index-BdXDLWjj.js";import"./index-DfWswfSE.js";import"./index-D52dlB2h.js";import"./image-preview-group-BwUys8HE.js";import"./index-D3ee3OsU.js";import"./StickyFooter-B1D8EwE4.js";function d(){const[e,i]=o.useState(!1);return t.jsx(m,{name:"订阅通知",description:e?"项目状态变化时提醒我":"已关闭项目变更提醒",children:t.jsx(c,{"aria-label":"订阅通知",checked:e,onChange:i})})}const l=`import { SettingItem } from '@ds/business';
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
