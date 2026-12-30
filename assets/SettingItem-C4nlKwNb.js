import{r as o,j as t}from"./Story-0KeztqQK.js";import{ScenePage as r}from"./ScenePage-OSU9KGrB.js";import{a as m,D as p}from"./SettingsExamples-BzDq61WL.js";import"./shell-CdoqLhqD.js";/* empty css               */import{c as s,b as n,S as a}from"./SystemSettingsPage-rPypcvsl.js";import{S as c}from"./index-4umOfnVz.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./SettingsLayout-CK_gDFPW.js";import"./confirm-BBOQE3fL.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./AppShell-n4OcFrrP.js";import"./ShellBadge-DXzdDPhD.js";import"./index-CCsKSGAq.js";import"./OverflowTip-E1boOJAE.js";import"./nav-DaFkw2Zu.js";import"./index-NBUwBGqp.js";import"./TopBar-Rkkrg7tx.js";import"./GlobalSearch-CZSMuQWD.js";import"./index-jb_vTbXB.js";import"./index-DAg5fBB5.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-Br80g08Q.js";import"./ModalForm-D2tg2wKJ.js";import"./index-CC0Nj8Ey.js";import"./isEqualWith-Do_JQrVS.js";import"./index-harkFgqA.js";import"./row-zexRycOa.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./index-CJ2pMJS1.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./Person-CdNs1e9P.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./index-BigMI-x9.js";import"./index-CK35PzkS.js";import"./index-C_DzScwV.js";import"./ListTemplate-BK2bPbmm.js";import"./PageContainer-DVdW0D3i.js";import"./index-D70stGDM.js";import"./time-picker-DF3V4kIp.js";import"./pad-Ce9AuOHC.js";import"./index-CPlSl-UA.js";import"./index-DazcWdWK.js";import"./index-CkL-HP5y.js";import"./index-DeQGuVZJ.js";import"./index-6EioWVG1.js";import"./index-edF17HQ5.js";import"./index-DMRlLcfl.js";import"./QuickFilterBar-CAB6R3_v.js";import"./TableCard-C7HWHODC.js";import"./index-CzhI0Dw3.js";import"./StatusDot-CJ-mmpLF.js";import"./ResultPage-CpeY8fYZ.js";import"./index-BvmbQrdF.js";import"./index-DZ1eyC1d.js";import"./index-CqKo2f5b.js";import"./index-DyrQ0oAT.js";import"./upload-CFUI_w2r.js";import"./index-BO_aXZLz.js";import"./index-CwZfDL_t.js";import"./index-DeuNfvtc.js";import"./index-DYuVZQo_.js";import"./image-preview-group-CIYMYcQ0.js";import"./index-BmIP9qj2.js";import"./useFormActions-CXkCtENI.js";import"./StickyFooter-D8T8IJ82.js";function d(){const[i,e]=o.useState(!1);return t.jsx(s,{name:"订阅通知",description:i?"项目状态变化时提醒我":"已关闭项目变更提醒",children:t.jsx(c,{"aria-label":"订阅通知",checked:i,onChange:e})})}const l=`import { SettingItem } from '@ds/business';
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
`;function g(){const[i,e]=o.useState();return t.jsx(n,{name:"林一",value:i,onChange:e})}const u={title:"设置项 SettingItem",parts:["SettingItem","SettingSection","EditableSettingSection","DangerZone","SettingsImageUpload"],scenes:[{name:"个人设置",note:"同一行解释设置含义和当前值，阅读说明后就能操作右侧控件。",id:"业务组件-设置--personal-page",find:".ds-setting-item",link:"/pattern/personal-settings",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(d,{})}),code:l,anatomy:[{find:".ds-setting-label",name:"设置名称",need:"必有",note:"说明选项含义"},{find:".ds-setting-control",name:"控件",need:"必有",note:"展示或修改当前值"}],states:[{title:"立即生效和区块编辑",note:"对照即时开关和区块编辑。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(m,{})})},{title:"整页保存",note:"多个关联字段放在同一保存范围。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(a,{syncHash:!1})})},{title:"危险操作",note:"删除团队要先输入团队名称，名称一致才能确认。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(p,{})})},{title:"图片上传",note:"选择图片后展示本地预览。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(g,{})})}],fit:["单一偏好立即生效","独立区块需要单独保存"],unfit:["大量关联字段，用分组表单","多角色授权，用权限矩阵"],rules:[["开关立即生效","避免重复保存"],["关联字段统一提交","避免部分更新"],["危险区独立排列并核对对象名","降低误操作风险"]]};function Yt(){return t.jsx(r,{guide:u})}export{Yt as Page};
