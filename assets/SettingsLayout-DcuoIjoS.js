import{j as t}from"./Story-DT2heVNY.js";import{O as e}from"./OpenExample-DYSAy4Et.js";import{ScenePage as i}from"./ScenePage-D8Dro72y.js";import{S as o}from"./SettingsExamples-V7mg9uHu.js";import n from"./SettingsLayout-R1SEMcCA.js";import"./Stage-ihiO_qQg.js";import"./props-DeTBMa4e.js";import"./Article-B1eM-J3y.js";import"./document-BTUGcspV.js";import"./button-MdeLGieb.js";import"./Probe-DAjOaphx.js";import"./DocPage-jXiPm0Qr.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-BsdaB4do.js";import"./ModalForm-RYDo_0aI.js";import"./scrollFormError-DKvwp6M_.js";import"./EditableTable-KNOPa-ms.js";import"./SettingsLayout-DprzZvbX.js";import"./confirm-DdFkXzNi.js";import"./AppShell-PP_oPwUU.js";import"./ShellBadge-BB7pfIX-.js";import"./OverflowTip-CpV5wixZ.js";import"./nav-DaFkw2Zu.js";import"./index-D1Hnd-LT.js";import"./TopBar-B0m2iJSx.js";import"./GlobalSearch-BpHaSrxu.js";import"./index-Dy23nZfg.js";import"./SystemSettingsPage-BVzPYKlY.js";import"./ResultPage-B4F9UYZy.js";import"./index-PX_Uzvr7.js";import"./index-CvA2qKdR.js";import"./index-CjrT9_ef.js";import"./index-BPNSTU9t.js";import"./useFormActions-D2yek3tp.js";import"./upload-ixrx7Ewu.js";import"./index-Ci0EQJwh.js";import"./index-CAzYtkJ_.js";import"./index-BdXDLWjj.js";import"./index-DfWswfSE.js";import"./index-D52dlB2h.js";import"./image-preview-group-BwUys8HE.js";import"./index-D3ee3OsU.js";import"./StickyFooter-B1D8EwE4.js";import"./index-2IOVpVba.js";const r=`import { SettingsLayout } from '@ds/business';
import { useState } from 'react';

export default function Example({ appearance = false }) {
  const [key, setKey] = useState(
    appearance ? 'theme' : 'account',
  );
  return (
    <SettingsLayout
      items={[
        { key: 'account', label: '账号' },
        { key: 'theme', label: '外观' },
      ]}
      activeKey={key}
      onChange={setKey}
    >
      {key === 'account' ? '账号资料' : '显示偏好'}
    </SettingsLayout>
  );
}
`,m={title:"设置布局 SettingsLayout",parts:["SettingsLayout"],scenes:[{name:"个人设置",note:"左侧选择设置分类，右侧只展示当前内容，减少在长页面里查找。",id:"业务组件-设置--personal-page",find:".ds-settings-layout",link:"/pattern/personal-settings",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{name:"SettingsLayout"})}),code:r,anatomy:[{find:".ds-settings-nav",name:"分类导航",need:"自动",note:"宽屏显示在左侧"},{find:".ds-settings-content",name:"内容区",need:"必有",note:"跟随当前分类切换"}],states:[{title:"导航分组",note:"比较导航分组与内容层级。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{})})},{title:"指定初始分类",note:"直接从外观分类开始设置。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(n,{appearance:!0})})}],fit:["个人偏好按主题组织","团队配置包含独立模块"],unfit:["单个选项，用设置项","跨产品导航，用整体外壳"],rules:[["宽屏导航宽 200 像素","保持分类可读"],["内容最宽 880 像素","避免表单过宽"],["屏幕宽度小于 768 像素时改用顶部选择","为输入区域留出宽度"]]};function _(){return t.jsx(i,{guide:m})}export{_ as Page};
