import{r as s,j as t}from"./Story-DSuaXLQp.js";import{ScenePage as o}from"./ScenePage-Bv4fkPV4.js";import{a as n,D as r}from"./SettingsExamples-BPZ_qCQL.js";import{c as m,b as a,S as p}from"./SystemSettingsPage-BdImhBHW.js";import{S as c}from"./index-BzMdeeaQ.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./ModalForm-DBIJSU6U.js";import"./scrollFormError-DKvwp6M_.js";import"./EditableTable-D_M3JU5U.js";import"./SettingsLayout-Dnln54CB.js";import"./AppShell-CQ91NGQa.js";import"./ShellBadge-CTV9F0oF.js";import"./OverflowTip-BU2K9Anq.js";import"./nav-DaFkw2Zu.js";import"./index-DzmlCXiB.js";import"./TopBar-DIiYcJQl.js";import"./GlobalSearch-ElVfnGdT.js";import"./index-BiG0EVB5.js";import"./ResultPage-B8Dl6fXK.js";import"./index-8F8VavKg.js";import"./index-s34Q39AQ.js";import"./index-jc3K81CO.js";import"./index-DhTcYSqC.js";import"./useFormActions-ByrNpEER.js";import"./upload-CzAQwF0T.js";import"./index-z4O74vO7.js";import"./index-DTvi_It3.js";import"./index-BzzjlyvS.js";import"./index-BIIIwKqz.js";import"./index-Dw7uWXRp.js";import"./image-preview-group-DgwZ02HC.js";import"./index-CfiXYlpc.js";import"./StickyFooter-B6lwKsvF.js";function d(){const[e,i]=s.useState(!1);return t.jsx(m,{name:"订阅通知",description:e?"项目状态变化时提醒我":"已关闭项目变更提醒",children:t.jsx(c,{"aria-label":"订阅通知",checked:e,onChange:i})})}const l=`import { SettingItem } from '@ds/business';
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
`;function g(){const[e,i]=s.useState();return t.jsx(a,{value:e,onChange:i})}const u={title:"设置项 SettingItem",parts:["SettingItem","SettingSection","EditableSettingSection","DangerZone","SettingsImageUpload"],scenes:[{name:"个人设置",note:"同一行解释设置含义和当前值，阅读说明后就能操作右侧控件。",id:"业务组件-设置--personal-page",find:".ds-setting-item",link:"/pattern/personal-settings",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(d,{})}),code:l,anatomy:[{find:".ds-setting-label",name:"设置名称",need:"必有",note:"说明选项含义"},{find:".ds-setting-control",name:"控件",need:"必有",note:"展示或修改当前值"}],states:[{title:"立即生效和区块编辑",note:"对照即时开关和区块编辑。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(n,{})})},{title:"整页保存",note:"多个关联字段放在同一保存范围。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(p,{syncHash:!1})})},{title:"危险操作",note:"删除团队要先输入团队名称，名称一致才能确认。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(r,{})})},{title:"图片上传",note:"选择图片后展示本地预览。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(g,{})})}],fit:["单一偏好立即生效","独立区块需要单独保存"],unfit:["大量关联字段，用分组表单","多角色授权，用权限矩阵"],rules:[["开关立即生效","避免重复保存"],["关联字段统一提交","避免部分更新"],["危险区独立排列并核对对象名","降低误操作风险"]]};function it(){return t.jsx(o,{guide:u})}export{it as Page};
